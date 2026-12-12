import { timingSafeEqual } from "node:crypto";
import process from "node:process";
import { handlePaymentSuccess } from "@calcom/app-store/_utils/payments/handlePaymentSuccess";
import { HttpError as HttpCode } from "@calcom/lib/http-error";
import logger from "@calcom/lib/logger";
import { safeStringify } from "@calcom/lib/safeStringify";
import { getServerErrorFromUnknown } from "@calcom/lib/server/getServerErrorFromUnknown";
import { distributedTracing } from "@calcom/lib/tracing/factory";
import prisma from "@calcom/prisma";
import { Prisma } from "@calcom/prisma/client";
import { BookingStatus } from "@calcom/prisma/enums";
import appConfig from "../config.json";
import { getRevolutOrder } from "../lib/revolutClient";
import { appKeysSchema } from "../zod";

const log = logger.getSubLogger({ prefix: ["revolutpayment-reconcile"] });

/** Payments younger than this are left alone — the webhook owns the fresh path (spec §4.5). */
export const RECONCILE_MIN_AGE_MS = 15 * 60 * 1000;
/** A payment still unconfirmed after this gets one owner alert, ever (spec §4.5). */
export const RECONCILE_ALERT_AGE_MS = 60 * 60 * 1000;
/** Page rotation matches the host's every-5-minutes cron: one page per run, cycling. */
export const RECONCILE_PAGE_ROTATION_MS = 5 * 60 * 1000;
/** Rows fetched per run — also the page size of the rotating window. */
const MAX_CANDIDATES = 50;
/** Order states that can never complete — the payment is abandoned and gets the "dead" marker. */
const TERMINAL_DEAD_STATES = new Set(["expired", "cancelled", "failed"]);
/** Telegram rejects messages longer than this. */
const TELEGRAM_MAX_MESSAGE_LENGTH = 4096;

type Outcome = "healed" | "awaiting" | "error";

export type ReconcileSummary = {
  scanned: number;
  fresh: number;
  healed: number[];
  awaiting: number;
  dead: number;
  errors: number;
  alerted: number;
};

type CandidatePayment = {
  id: number;
  bookingId: number;
  amount: number;
  currency: string;
  externalId: string;
  data: unknown;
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
 *
 * Dead-marked payments (`data.reconciler = "dead"`) are excluded in SQL, and a
 * 15-minute age floor keeps fresh checkouts out (the webhook owns them).
 * Candidates are oldest-first and the window page rotates every 5 minutes
 * across a page count derived from the current eligible backlog — so a
 * permanently-stuck head cannot starve the tail, small backlogs are processed
 * in full every run. Rows ahead healing only move a row earlier in the order;
 * a new payment inserted ahead shifts the window by one run, which the
 * rotation recovers.
 */
export async function reconcileRevolutPayments(now: Date = new Date()): Promise<ReconcileSummary> {
  const summary: ReconcileSummary = {
    scanned: 0,
    fresh: 0,
    healed: [],
    awaiting: 0,
    dead: 0,
    errors: 0,
    alerted: 0,
  };

  // Candidate selection: one shared FROM/WHERE feeds both the count and the id
  // query below so the two cannot drift. It excludes dead-marked payments in
  // SQL (NULL-safe, so unmarked rows stay in) and floors out fresh checkouts
  // under 15 minutes — the webhook owns them.
  // The ::timestamp(3) cast keeps the <= comparison valid whatever parameter
  // type Prisma sends (text/unknown/timestamp); PostgreSQL ignores the Z
  // designator when parsing into timestamp(3) — the column stores UTC
  // wall-clock (Prisma writes UTC), so the comparison is session-TZ independent.
  const ageFloor = new Date(now.getTime() - RECONCILE_MIN_AGE_MS);
  const eligibleFromWhere = Prisma.sql`
    FROM "Payment" p
    JOIN "Booking" b ON b.id = p."bookingId"
    WHERE p.success = false
      AND p.refunded = false
      AND p."appId" = ${appConfig.slug}
      AND b.status = 'pending' -- lowercase on purpose: BookingStatus.PENDING is @map("pending") in schema.prisma
      AND (p.data #>> '{reconciler}') IS DISTINCT FROM 'dead'
      AND b."createdAt" <= ${ageFloor.toISOString()}::timestamp(3)
  `;
  // Page count derived from the current eligible backlog, not a fixed cap:
  // eligible ≤ MAX_CANDIDATES ⇒ a single page ⇒ offset 0, so a small backlog
  // is processed in full on every run, and for any backlog size the pages
  // cover the whole eligible set at count time. The window page still rotates
  // one page per 5-minute run (clock-derived, no stored state), capping per-run
  // work at MAX_CANDIDATES rows while a permanently-stuck head cannot starve
  // the rows behind it — rows ahead healing only move a row earlier in the
  // order; a new payment inserted ahead shifts the window by one run, which
  // the rotation recovers.
  const countRows = await prisma.$queryRaw<Array<{ count: number }>>`
    SELECT COUNT(*)::int AS count
    ${eligibleFromWhere}
  `;
  const eligible = countRows[0]?.count ?? 0;
  const pages = Math.max(1, Math.ceil(eligible / MAX_CANDIDATES));
  const page = Math.floor(now.getTime() / RECONCILE_PAGE_ROTATION_MS) % pages;
  const pageOffset = page * MAX_CANDIDATES;
  // Candidates oldest-first within the rotating window — same WHERE as the count.
  const candidateIds = await prisma.$queryRaw<Array<{ id: number }>>`
    SELECT p.id
    ${eligibleFromWhere}
    ORDER BY b."createdAt" ASC, p.id ASC
    LIMIT ${MAX_CANDIDATES}
    OFFSET ${pageOffset}
  `;
  if (candidateIds.length === 0) return summary;

  const candidates = await prisma.payment.findMany({
    where: {
      id: { in: candidateIds.map((row) => row.id) },
      success: false,
      refunded: false,
      appId: appConfig.slug,
      booking: { status: BookingStatus.PENDING },
    },
    select: {
      id: true,
      bookingId: true,
      amount: true,
      currency: true,
      externalId: true,
      data: true,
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
  const alertedPayments: { id: number; data: Record<string, Prisma.JsonValue> }[] = [];

  for (const payment of candidates) {
    const currentData = asJsonObject(payment.data);
    // Terminal-dead payments can never heal — skip before any API call.
    // Belt-and-braces behind the SQL exclusion (a race or mock can still surface one).
    if (currentData.reconciler === "dead") {
      summary.dead += 1;
      continue;
    }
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
      outcome = await healPayment(payment, currentData);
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

    if (ageMs > RECONCILE_ALERT_AGE_MS && !currentData.reconciler_alerted_at) {
      stuck.push(
        `payment #${payment.id} booking #${payment.bookingId} ${payment.amount} ${payment.currency} age ${ageMinutes}min order ${payment.externalId} (${outcome})`
      );
      alertedPayments.push({ id: payment.id, data: currentData });
    }
  }

  if (alertedPayments.length > 0) {
    summary.alerted = alertedPayments.length;
    await sendOwnerAlert(stuck, now);
    for (const { id, data } of alertedPayments) {
      try {
        await prisma.payment.update({
          where: { id },
          data: { data: { ...data, reconciler_alerted_at: now.toISOString() } },
        });
      } catch (error) {
        log.error(`Failed to persist alert marker for payment ${id}`, safeStringify(error));
      }
    }
  }

  return summary;
}

/** One payment's heal attempt. Throws on unexpected failures (caught by the caller). */
async function healPayment(
  payment: CandidatePayment,
  currentData: Record<string, Prisma.JsonValue>
): Promise<Outcome> {
  if (!payment.externalId) return "error";

  const teamId = payment.booking?.eventType?.teamId ?? null;
  const userId = payment.booking?.userId ?? null;
  if (teamId === null && userId === null) {
    log.error(`Cannot look up Revolut credentials for payment ${payment.id}: no teamId or userId`);
    return "error";
  }
  const credential = await prisma.credential.findFirst({
    where: {
      type: appConfig.type,
      ...(teamId !== null ? { teamId } : { userId }),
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
    if (TERMINAL_DEAD_STATES.has(order.state)) {
      // The order can never complete — remember that so future runs skip this
      // payment without an API call. Merge so keys like checkout_url survive.
      await prisma.payment.update({
        where: { id: payment.id },
        data: { data: { ...currentData, reconciler: "dead" } },
      });
      currentData.reconciler = "dead";
    }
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
    // A P2025 from the atomic release claim means the webhook won the race —
    // the payment is released either way.
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2025") {
      return "healed";
    }
    throw error;
  }
  return "healed";
}

/**
 * Spec §4.5: >60 min still unconfirmed ⇒ one alert per stuck payment, ever
 * (deduped via payment.data.reconciler_alerted_at), not per-run noise.
 */
export async function sendOwnerAlert(lines: string[], now: Date): Promise<void> {
  const text = buildOwnerAlertText(lines, now);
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

/** Fits the alert into Telegram's 4096-char message limit, reporting dropped lines. */
function buildOwnerAlertText(lines: string[], now: Date): string {
  const header = `⚠️ caldiy: ${lines.length} unpaid booking(s) stuck >60min (reconciler ${now.toISOString()}):\n`;
  const omittedMarker = (count: number) => `… (+${count} more)`;
  // Reserve room for the worst-case marker plus its preceding newline so
  // truncation can never overflow (4096 - marker - \n is the hard ceiling).
  const limit = TELEGRAM_MAX_MESSAGE_LENGTH - omittedMarker(lines.length).length - 1;
  const included: string[] = [];
  let length = header.length;
  for (const line of lines) {
    const bullet = `• ${line}`;
    const needed = (included.length > 0 ? 1 : 0) + bullet.length;
    if (length + needed > limit) break;
    included.push(bullet);
    length += needed;
  }
  const omitted = lines.length - included.length;
  return header + included.join("\n") + (omitted > 0 ? `\n${omittedMarker(omitted)}` : "");
}

function asJsonObject(value: unknown): Record<string, Prisma.JsonValue> {
  if (typeof value !== "object" || value === null || Array.isArray(value)) return {};
  return { ...(value as Record<string, Prisma.JsonValue>) };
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

export type ReconcileRequestResult = {
  status: number;
  body: ReconcileSummary | { message: string } | null;
};

/** Entry point for the /api/cron/revolut-reconcile route (App Router). */
export async function handleReconcileRequest(
  method: string | undefined,
  authorization: string | undefined
): Promise<ReconcileRequestResult> {
  if (method !== "GET" && method !== "POST") {
    return { status: 405, body: null };
  }

  const secret = process.env.REVOLUT_RECONCILE_SECRET;
  if (!secret) {
    return { status: 503, body: { message: "REVOLUT_RECONCILE_SECRET is not configured" } };
  }
  const provided = bearerToken(authorization);
  if (!provided || !secretMatches(provided, secret)) {
    return { status: 401, body: { message: "Unauthorized" } };
  }

  try {
    const summary = await reconcileRevolutPayments();
    log.info(`Reconcile run: ${safeStringify(summary)}`);
    return { status: 200, body: summary };
  } catch (error) {
    const err = getServerErrorFromUnknown(error);
    log.error(`Reconcile run failed: ${err.message}`);
    return { status: 500, body: { message: err.message } };
  }
}
