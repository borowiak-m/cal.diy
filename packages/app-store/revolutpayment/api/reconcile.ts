import { timingSafeEqual } from "node:crypto";
import process from "node:process";
import { handlePaymentSuccess } from "@calcom/app-store/_utils/payments/handlePaymentSuccess";
import { HttpError as HttpCode } from "@calcom/lib/http-error";
import logger from "@calcom/lib/logger";
import { safeStringify } from "@calcom/lib/safeStringify";
import { getServerErrorFromUnknown } from "@calcom/lib/server/getServerErrorFromUnknown";
import { distributedTracing } from "@calcom/lib/tracing/factory";
import prisma from "@calcom/prisma";
import { BookingStatus } from "@calcom/prisma/enums";
import type { NextApiRequest, NextApiResponse } from "next";
import appConfig from "../config.json";
import { getRevolutOrder } from "../lib/revolutClient";
import { appKeysSchema } from "../zod";

const log = logger.getSubLogger({ prefix: ["revolutpayment-reconcile"] });

/** Payments younger than this are left alone — the webhook owns the fresh path (spec §4.5). */
export const RECONCILE_MIN_AGE_MS = 15 * 60 * 1000;
/** A payment still unconfirmed after this gets an owner alert (spec §4.5). */
export const RECONCILE_ALERT_AGE_MS = 60 * 60 * 1000;
const MAX_CANDIDATES = 50;

type Outcome = "healed" | "awaiting" | "error";

export type ReconcileSummary = {
  scanned: number;
  fresh: number;
  healed: number[];
  awaiting: number;
  errors: number;
  alerted: number;
};

type CandidatePayment = {
  id: number;
  bookingId: number;
  amount: number;
  currency: string;
  externalId: string;
  booking: {
    createdAt: Date;
    userId: number | null;
    eventType: { teamId: number | null } | null;
  } | null;
};

/**
 * Safety net for "guest paid but the webhook never arrived" (spec §4.5).
 * Polls the Revolut Merchant API for stale, unpaid payments whose booking is
 * still PENDING and calls `handlePaymentSuccess` when the order is completed —
 * the same release routine the webhook uses, so calendars/emails/webhooks fire
 * exactly as they would have.
 */
export async function reconcileRevolutPayments(now: Date = new Date()): Promise<ReconcileSummary> {
  const summary: ReconcileSummary = { scanned: 0, fresh: 0, healed: [], awaiting: 0, errors: 0, alerted: 0 };

  const candidates = await prisma.payment.findMany({
    where: {
      success: false,
      refunded: false,
      appId: appConfig.slug,
      booking: { status: BookingStatus.PENDING },
    },
    orderBy: { id: "asc" },
    take: MAX_CANDIDATES,
    select: {
      id: true,
      bookingId: true,
      amount: true,
      currency: true,
      externalId: true,
      booking: {
        select: {
          createdAt: true,
          userId: true,
          eventType: { select: { teamId: true } },
        },
      },
    },
  });

  summary.scanned = candidates.length;
  const stuck: string[] = [];

  for (const payment of candidates) {
    // Payment has no timestamp column; the booking row carries the age.
    const bookedAt = payment.booking?.createdAt;
    const ageMs = bookedAt ? now.getTime() - bookedAt.getTime() : 0;
    // Re-check the 15-minute gate here so a payment racing its own webhook is
    // never released from this path — the webhook owns the fresh path.
    if (ageMs < RECONCILE_MIN_AGE_MS) {
      summary.fresh += 1;
      continue;
    }
    const ageMinutes = Math.round(ageMs / 60000);
    let outcome: Outcome;
    try {
      outcome = await healPayment(payment);
    } catch (error) {
      outcome = "error";
      log.error(
        `Reconcile failed for payment ${payment.id} (order ${payment.externalId})`,
        safeStringify(error)
      );
    }

    if (outcome === "healed") {
      summary.healed.push(payment.id);
      log.warn(
        `Self-healed payment ${payment.id} for booking ${payment.bookingId} after ${ageMinutes} min — the webhook did not land`
      );
      continue;
    }
    if (outcome === "awaiting") {
      summary.awaiting += 1;
    } else {
      summary.errors += 1;
    }

    if (ageMs > RECONCILE_ALERT_AGE_MS) {
      stuck.push(
        `payment #${payment.id} booking #${payment.bookingId} ${payment.amount} ${payment.currency} age ${ageMinutes}min order ${payment.externalId} (${outcome})`
      );
    }
  }

  if (stuck.length > 0) {
    summary.alerted = stuck.length;
    await sendOwnerAlert(stuck, now);
  }

  return summary;
}

/** One payment's heal attempt. Throws on unexpected failures (caught by the caller). */
async function healPayment(payment: CandidatePayment): Promise<Outcome> {
  if (!payment.externalId) return "error";

  const teamId = payment.booking?.eventType?.teamId ?? null;
  const credential = await prisma.credential.findFirst({
    where: {
      type: appConfig.type,
      ...(teamId ? { teamId } : { userId: payment.booking?.userId }),
    },
    select: { key: true },
  });
  const keyParsing = appKeysSchema.safeParse(credential?.key);
  if (!keyParsing.success) {
    log.error(`Revolut API keys are not configured for payment ${payment.id}`);
    return "error";
  }

  const order = await getRevolutOrder(keyParsing.data, payment.externalId);
  if (order.state !== "completed") {
    log.debug(
      `Order ${payment.externalId} for payment ${payment.id} is ${order.state}, nothing to confirm yet`
    );
    return "awaiting";
  }

  if (order.amount !== payment.amount || order.currency.toUpperCase() !== payment.currency.toUpperCase()) {
    log.error(
      `Order ${payment.externalId} amount mismatch: order ${order.amount} ${order.currency} vs payment ${payment.amount} ${payment.currency}`
    );
    return "error";
  }

  const traceContext = distributedTracing.createTrace("revolut_reconcile", {
    meta: { paymentId: payment.id, bookingId: payment.bookingId },
  });
  try {
    await handlePaymentSuccess({
      paymentId: payment.id,
      bookingId: payment.bookingId,
      appSlug: appConfig.slug,
      traceContext,
    });
  } catch (error) {
    // handlePaymentSuccess signals success by throwing a 200 HttpCode (same as the webhook path).
    if (error instanceof HttpCode && error.statusCode === 200) {
      return "healed";
    }
    throw error;
  }
  return "healed";
}

/** Spec §4.5: >60 min still unconfirmed ⇒ one alert line, not per-booking noise. */
export async function sendOwnerAlert(lines: string[], now: Date): Promise<void> {
  const text = `⚠️ caldiy: ${lines.length} unpaid booking(s) stuck >60min (reconciler ${now.toISOString()}):\n${lines
    .map((line) => `• ${line}`)
    .join("\n")}`;
  log.error(text);

  const token = process.env.REVOLUT_ALERT_BOT_TOKEN;
  const chatId = process.env.REVOLUT_ALERT_CHAT_ID;
  if (!token || !chatId) return;
  try {
    const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: chatId, text }),
    });
    if (!response.ok) {
      log.error(`Owner alert Telegram send failed: HTTP ${response.status}`);
    }
  } catch (error) {
    log.error(`Owner alert Telegram send failed`, safeStringify(error));
  }
}

function bearerToken(authorization: string | undefined): string | null {
  if (!authorization) return null;
  const [scheme, token] = authorization.split(" ");
  if (scheme !== "Bearer" || !token) return null;
  return token;
}

function secretMatches(provided: string, expected: string): boolean {
  const a = Buffer.from(provided);
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "GET" && req.method !== "POST") {
    res.status(405).end();
    return;
  }

  const secret = process.env.REVOLUT_RECONCILE_SECRET;
  if (!secret) {
    res.status(503).json({ message: "REVOLUT_RECONCILE_SECRET is not configured" });
    return;
  }
  const provided = bearerToken(req.headers.authorization);
  if (!provided || !secretMatches(provided, secret)) {
    res.status(401).json({ message: "Unauthorized" });
    return;
  }

  try {
    const summary = await reconcileRevolutPayments();
    log.info(`Reconcile run: ${safeStringify(summary)}`);
    res.status(200).json(summary);
  } catch (error) {
    const err = getServerErrorFromUnknown(error);
    log.error(`Reconcile run failed: ${err.message}`);
    res.status(500).json({ message: err.message });
  }
}
