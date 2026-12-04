import { WEBAPP_URL } from "@calcom/lib/constants";
import { ErrorCode } from "@calcom/lib/errorCodes";
import logger from "@calcom/lib/logger";
import { safeStringify } from "@calcom/lib/safeStringify";
import prisma from "@calcom/prisma";
import type { Booking, Payment, PaymentOption, Prisma } from "@calcom/prisma/client";
import type { CalendarEvent } from "@calcom/types/Calendar";
import type { IAbstractPaymentService } from "@calcom/types/PaymentService";
import { v4 as uuidv4 } from "uuid";
import { appKeysSchema } from "../zod";
import { PENDING_ORDER_EXPIRY } from "./constants";
import type { RevolutCredentials } from "./revolutClient";
import { cancelRevolutOrder, createRevolutOrder, refundRevolutOrder } from "./revolutClient";

const log = logger.getSubLogger({ prefix: ["payment-service:revolutpayment"] });

class RevolutPaymentService implements IAbstractPaymentService {
  private credentials: RevolutCredentials | null;

  constructor(credentials: { key: Prisma.JsonValue }) {
    const keyParsing = appKeysSchema.safeParse(credentials.key);
    this.credentials = keyParsing.success ? keyParsing.data : null;
  }

  async create(
    payment: Pick<Prisma.PaymentUncheckedCreateInput, "amount" | "currency">,
    bookingId: Booking["id"],
    _userId: Booking["userId"],
    _username: string | null,
    _bookerName: string,
    _paymentOption: PaymentOption,
    bookerEmail: string
  ): Promise<Payment> {
    try {
      const booking = await prisma.booking.findUnique({
        select: {
          uid: true,
          title: true,
        },
        where: {
          id: bookingId,
        },
      });
      if (!booking) {
        throw new Error(`Booking ${bookingId} not found while creating Revolut order`);
      }
      if (!this.credentials) {
        throw new Error("Revolut API keys are not configured for the revolutpayment app");
      }

      const order = await createRevolutOrder(this.credentials, {
        amount: payment.amount,
        currency: payment.currency.toUpperCase(),
        description: booking.title,
        customer: { email: bookerEmail },
        redirect_url: `${WEBAPP_URL}/booking/${booking.uid}`,
        merchant_order_data: { reference: booking.uid },
        expire_pending_after: PENDING_ORDER_EXPIRY,
      });

      if (!order.id || !order.checkout_url) {
        throw new Error(`Revolut order response is missing id or checkout_url: ${safeStringify(order)}`);
      }

      const paymentData = await prisma.payment.create({
        data: {
          uid: uuidv4(),
          app: {
            connect: {
              slug: "revolutpayment",
            },
          },
          booking: {
            connect: {
              id: bookingId,
            },
          },
          amount: payment.amount,
          currency: payment.currency,
          externalId: order.id,
          data: {
            checkout_url: order.checkout_url,
            orderId: order.id,
            state: order.state,
            reference: booking.uid,
          } as Prisma.InputJsonValue,
          fee: 0,
          refunded: false,
          success: false,
        },
      });

      if (!paymentData) {
        throw new Error(`Payment row was not created for booking ${bookingId}`);
      }
      return paymentData;
    } catch (error) {
      log.error("Revolut order could not be created for bookingId", bookingId, safeStringify(error));
      throw new Error(ErrorCode.PaymentCreationFailure);
    }
  }

  async update(paymentId: Payment["id"], data: Partial<Prisma.PaymentUncheckedCreateInput>) {
    return prisma.payment.update({
      where: { id: paymentId },
      data,
    });
  }

  async refund(paymentId: Payment["id"]): Promise<Payment | null> {
    const payment = await prisma.payment.findFirst({
      where: { id: paymentId },
    });
    if (!payment) {
      return null;
    }
    if (!payment.success) {
      throw new Error("Unable to refund failed payment");
    }
    if (payment.refunded) {
      return payment;
    }
    if (!this.credentials) {
      throw new Error("Revolut API keys are not configured for the revolutpayment app");
    }
    if (!payment.externalId) {
      throw new Error(`Payment ${paymentId} has no Revolut order id to refund`);
    }

    try {
      const storedReference = (payment.data as Prisma.JsonObject | null)?.reference;
      await refundRevolutOrder(this.credentials, payment.externalId, {
        amount: payment.amount,
        currency: payment.currency.toUpperCase(),
        ...(typeof storedReference === "string"
          ? { merchant_order_data: { reference: storedReference } }
          : {}),
      });
    } catch (error) {
      log.error("Revolut refund failed for paymentId", paymentId, safeStringify(error));
      throw new Error(`Revolut refund failed for payment ${paymentId}: ${safeStringify(error)}`);
    }

    return prisma.payment.update({
      where: { id: paymentId },
      data: { refunded: true },
    });
  }

  async collectCard(
    _payment: Pick<Prisma.PaymentUncheckedCreateInput, "amount" | "currency">,
    _bookingId: Booking["id"],
    _paymentOption: PaymentOption,
    _bookerEmail?: string | null
  ): Promise<Payment> {
    throw new Error("The Revolut payment app does not support HOLD payments");
  }

  async chargeCard(): Promise<Payment> {
    throw new Error("The Revolut payment app does not support charging cards");
  }

  async getPaymentPaidStatus(): Promise<string> {
    throw new Error("Method not implemented.");
  }

  async getPaymentDetails(): Promise<Payment> {
    throw new Error("Method not implemented.");
  }

  async afterPayment(
    _event: CalendarEvent,
    _booking: {
      user: { email: string | null; name: string | null; timeZone: string } | null;
      id: number;
      startTime: { toISOString: () => string };
      uid: string;
    },
    _paymentData: Payment,
    _eventTypeMetadata?: unknown
  ): Promise<void> {
    return Promise.resolve();
  }

  async deletePayment(paymentId: Payment["id"]): Promise<boolean> {
    try {
      const payment = await prisma.payment.findFirst({
        where: { id: paymentId },
      });
      if (!payment?.externalId || !this.credentials) {
        return false;
      }
      await cancelRevolutOrder(this.credentials, payment.externalId);
      return true;
    } catch (error) {
      log.error("Revolut order could not be cancelled for paymentId", paymentId, safeStringify(error));
      return false;
    }
  }

  isSetupAlready(): boolean {
    return !!this.credentials;
  }
}

export function BuildPaymentService(credentials: { key: Prisma.JsonValue }): IAbstractPaymentService {
  return new RevolutPaymentService(credentials);
}
