import { handlePaymentSuccess } from "@calcom/app-store/_utils/payments/handlePaymentSuccess";
import { IS_PRODUCTION } from "@calcom/lib/constants";
import { HttpError as HttpCode } from "@calcom/lib/http-error";
import logger from "@calcom/lib/logger";
import { safeStringify } from "@calcom/lib/safeStringify";
import { getServerErrorFromUnknown } from "@calcom/lib/server/getServerErrorFromUnknown";
import { distributedTracing } from "@calcom/lib/tracing/factory";
import prisma from "@calcom/prisma";
import type { NextApiRequest, NextApiResponse } from "next";
import getRawBody from "raw-body";
import { z } from "zod";
import appConfig from "../config.json";
import { getRevolutOrder } from "../lib/revolutClient";
import { checkRevolutSignature } from "../lib/signature";
import { appKeysSchema } from "../zod";

export const config = {
  api: {
    bodyParser: false,
  },
};

const log = logger.getSubLogger({ prefix: ["revolutpayment-webhook"] });

const webhookEventSchema = z.object({
  event: z.string(),
  order_id: z.string().min(1),
  merchant_order_ext_ref: z.string().optional(),
});

const orderSchema = z.object({
  id: z.string(),
  state: z.string(),
  amount: z.number(),
  currency: z.string(),
});

export async function processRevolutWebhook(
  rawPayload: string,
  headers: NextApiRequest["headers"]
): Promise<void> {
  const payloadParsing = webhookEventSchema.safeParse(safeJsonParse(rawPayload));
  if (!payloadParsing.success) {
    log.error("Revolut webhook payload is not a valid order event", safeStringify(payloadParsing.error));
    throw new HttpCode({ statusCode: 400, message: "Invalid webhook payload" });
  }
  const eventPayload = payloadParsing.data;

  const payment = await prisma.payment.findFirst({
    where: { externalId: eventPayload.order_id },
    select: {
      id: true,
      bookingId: true,
      amount: true,
      currency: true,
      success: true,
      booking: {
        select: {
          userId: true,
          eventType: { select: { teamId: true } },
        },
      },
    },
  });
  if (!payment) {
    log.error(`Revolut webhook referenced unknown order ${eventPayload.order_id}`);
    throw new HttpCode({ statusCode: 404, message: "Unknown Revolut order" });
  }

  const credential = await prisma.credential.findFirst({
    where: {
      type: appConfig.type,
      ...(payment.booking?.eventType?.teamId
        ? { teamId: payment.booking.eventType.teamId }
        : { userId: payment.booking?.userId }),
    },
    select: { key: true },
  });
  const keyParsing = appKeysSchema.safeParse(credential?.key);
  if (!keyParsing.success || !keyParsing.data.webhookSecret) {
    log.error(`Revolut webhook signing secret is not configured for payment ${payment.id}`);
    throw new HttpCode({ statusCode: 500, message: "Revolut webhook signing secret is not configured" });
  }

  const signatureCheck = checkRevolutSignature({
    rawPayload,
    timestamp: headers["revolut-request-timestamp"],
    signature: headers["revolut-signature"],
    secret: keyParsing.data.webhookSecret,
  });
  if (!signatureCheck.valid) {
    log.error(`Revolut webhook signature rejected (${signatureCheck.reason}) for payment ${payment.id}`);
    throw new HttpCode({ statusCode: 400, message: `Webhook signature rejected: ${signatureCheck.reason}` });
  }

  if (payment.success) {
    log.debug(`Ignoring redelivered webhook for already-paid payment ${payment.id}`);
    return;
  }

  const orderParsing = orderSchema.safeParse(await getRevolutOrder(keyParsing.data, eventPayload.order_id));
  if (!orderParsing.success) {
    log.error(`Revolut order ${eventPayload.order_id} has an unparseable response`);
    throw new HttpCode({ statusCode: 502, message: "Revolut order response could not be parsed" });
  }
  const order = orderParsing.data;

  if (order.state !== "completed") {
    log.debug(`Revolut order ${eventPayload.order_id} is ${order.state}, nothing to confirm yet`);
    return;
  }

  if (order.amount !== payment.amount || order.currency.toUpperCase() !== payment.currency.toUpperCase()) {
    log.error(
      `Revolut order ${eventPayload.order_id} amount mismatch: order ${order.amount} ${order.currency} vs payment ${payment.amount} ${payment.currency}`
    );
    throw new HttpCode({ statusCode: 400, message: "Revolut order amount does not match the payment" });
  }

  const traceContext = distributedTracing.createTrace("revolut_webhook", {
    meta: { paymentId: payment.id, bookingId: payment.bookingId },
  });
  await handlePaymentSuccess({
    paymentId: payment.id,
    bookingId: payment.bookingId,
    appSlug: appConfig.slug,
    traceContext,
  });
}

function safeJsonParse(rawPayload: string): unknown {
  try {
    return JSON.parse(rawPayload);
  } catch {
    return null;
  }
}

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") {
    res.status(405).end();
    return;
  }

  try {
    const rawPayload = (await getRawBody(req)).toString("utf8");
    await processRevolutWebhook(rawPayload, req.headers);
    res.status(200).end();
  } catch (error) {
    if (error instanceof HttpCode && error.statusCode === 200) {
      res.status(200).end();
      return;
    }
    const err = getServerErrorFromUnknown(error);
    const statusCode = error instanceof HttpCode ? error.statusCode : 500;
    log.error(`Revolut webhook failed with ${statusCode}: ${err.message}`);
    res.status(statusCode).json({
      message: err.message,
      ...(IS_PRODUCTION ? {} : { stack: err.cause?.stack }),
    });
  }
}
