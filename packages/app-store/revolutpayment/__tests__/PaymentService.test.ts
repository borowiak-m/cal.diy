import { WEBAPP_URL } from "@calcom/lib/constants";
import { ErrorCode } from "@calcom/lib/errorCodes";
import prisma from "@calcom/prisma";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { PENDING_ORDER_EXPIRY, REVOLUT_API_VERSION } from "../lib/constants";
import { BuildPaymentService } from "../lib/PaymentService";

vi.mock("@calcom/prisma", () => ({
  default: {
    booking: {
      findUnique: vi.fn(),
    },
    payment: {
      create: vi.fn(),
      findFirst: vi.fn(),
      update: vi.fn(),
    },
  },
}));

const mockedPrisma = prisma as unknown as {
  booking: { findUnique: ReturnType<typeof vi.fn> };
  payment: {
    create: ReturnType<typeof vi.fn>;
    findFirst: ReturnType<typeof vi.fn>;
    update: ReturnType<typeof vi.fn>;
  };
};

const validKeys = {
  secretKey: "secret_abc",
  publicKey: "public_xyz",
  environment: "sandbox",
};

const orderResponse = {
  id: "ord-1",
  token: "tok-1",
  state: "pending",
  checkout_url: "https://checkout.revolut.com/payment-link/tok-1",
  amount: 4900,
  currency: "EUR",
};

function jsonResponse(body: unknown, ok = true, status = 200) {
  return {
    ok,
    status,
    json: async () => body,
    text: async () => JSON.stringify(body),
  };
}

describe("RevolutPaymentService", () => {
  const fetchMock = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
    vi.stubGlobal("fetch", fetchMock);
    fetchMock.mockResolvedValue(jsonResponse(orderResponse));
    mockedPrisma.booking.findUnique.mockResolvedValue({ uid: "booking-uid", title: "60 min meeting" });
    mockedPrisma.payment.create.mockImplementation(({ data }: { data: { uid: string } }) =>
      Promise.resolve({ id: 7, ...data })
    );
    mockedPrisma.payment.update.mockImplementation(
      ({ where, data }: { where: { id: number }; data: object }) => Promise.resolve({ id: where.id, ...data })
    );
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  describe("create", () => {
    it("creates a Revolut order and stores the checkout url against the booking", async () => {
      const service = BuildPaymentService({ key: validKeys });

      const payment = await service.create(
        { amount: 4900, currency: "eur" },
        11,
        3,
        "organizer",
        "Guest Name",
        "ON_BOOKING",
        "guest@example.com"
      );

      expect(fetchMock).toHaveBeenCalledTimes(1);
      const [url, init] = fetchMock.mock.calls[0] as [string, RequestInit];
      expect(url).toBe("https://sandbox-merchant.revolut.com/api/orders");
      expect((init.headers as Record<string, string>).Authorization).toBe("Bearer secret_abc");
      expect((init.headers as Record<string, string>)["Revolut-Api-Version"]).toBe(REVOLUT_API_VERSION);
      expect(JSON.parse(init.body as string)).toEqual({
        amount: 4900,
        currency: "EUR",
        description: "60 min meeting",
        customer: { email: "guest@example.com" },
        redirect_url: `${WEBAPP_URL}/booking/booking-uid`,
        merchant_order_data: { reference: "booking-uid" },
        expire_pending_after: PENDING_ORDER_EXPIRY,
      });

      expect(mockedPrisma.payment.create).toHaveBeenCalledTimes(1);
      const createArgs = mockedPrisma.payment.create.mock.calls[0][0];
      expect(createArgs.data.externalId).toBe("ord-1");
      expect(createArgs.data.success).toBe(false);
      expect(createArgs.data.refunded).toBe(false);
      expect(createArgs.data.app).toEqual({ connect: { slug: "revolutpayment" } });
      expect(createArgs.data.booking).toEqual({ connect: { id: 11 } });
      expect(createArgs.data.data).toEqual({
        checkout_url: "https://checkout.revolut.com/payment-link/tok-1",
        orderId: "ord-1",
        state: "pending",
        reference: "booking-uid",
      });
      expect(payment).toMatchObject({ id: 7, externalId: "ord-1", success: false });
    });

    it("fails without fetching or writing a payment row when keys are not configured", async () => {
      const service = BuildPaymentService({ key: {} });

      await expect(
        service.create({ amount: 4900, currency: "EUR" }, 11, 3, null, "Guest", "ON_BOOKING", "g@e.com")
      ).rejects.toThrow(ErrorCode.PaymentCreationFailure);
      expect(fetchMock).not.toHaveBeenCalled();
      expect(mockedPrisma.payment.create).not.toHaveBeenCalled();
    });

    it("fails without a half-created payment row when Revolut rejects the order", async () => {
      fetchMock.mockResolvedValue(jsonResponse({ error: "invalid amount" }, false, 400));
      const service = BuildPaymentService({ key: validKeys });

      await expect(
        service.create({ amount: 4900, currency: "EUR" }, 11, 3, null, "Guest", "ON_BOOKING", "g@e.com")
      ).rejects.toThrow(ErrorCode.PaymentCreationFailure);
      expect(mockedPrisma.payment.create).not.toHaveBeenCalled();
    });

    it("fails when the booking does not exist", async () => {
      mockedPrisma.booking.findUnique.mockResolvedValue(null);
      const service = BuildPaymentService({ key: validKeys });

      await expect(
        service.create({ amount: 4900, currency: "EUR" }, 11, 3, null, "Guest", "ON_BOOKING", "g@e.com")
      ).rejects.toThrow(ErrorCode.PaymentCreationFailure);
      expect(fetchMock).not.toHaveBeenCalled();
    });

    it("fails when the order response has no checkout_url", async () => {
      fetchMock.mockResolvedValue(jsonResponse({ id: "ord-1", state: "pending" }));
      const service = BuildPaymentService({ key: validKeys });

      await expect(
        service.create({ amount: 4900, currency: "EUR" }, 11, 3, null, "Guest", "ON_BOOKING", "g@e.com")
      ).rejects.toThrow(ErrorCode.PaymentCreationFailure);
      expect(mockedPrisma.payment.create).not.toHaveBeenCalled();
    });
  });

  describe("refund", () => {
    it("returns null when the payment does not exist", async () => {
      mockedPrisma.payment.findFirst.mockResolvedValue(null);
      const service = BuildPaymentService({ key: validKeys });

      await expect(service.refund(1)).resolves.toBeNull();
      expect(fetchMock).not.toHaveBeenCalled();
    });

    it("refuses to refund a payment that never succeeded", async () => {
      mockedPrisma.payment.findFirst.mockResolvedValue({ id: 1, success: false, refunded: false });
      const service = BuildPaymentService({ key: validKeys });

      await expect(service.refund(1)).rejects.toThrow("Unable to refund failed payment");
      expect(fetchMock).not.toHaveBeenCalled();
    });

    it("returns early when the payment is already refunded", async () => {
      const refundedPayment = { id: 1, success: true, refunded: true };
      mockedPrisma.payment.findFirst.mockResolvedValue(refundedPayment);
      const service = BuildPaymentService({ key: validKeys });

      await expect(service.refund(1)).resolves.toEqual(refundedPayment);
      expect(fetchMock).not.toHaveBeenCalled();
    });

    it("refunds the Revolut order and marks the payment refunded", async () => {
      mockedPrisma.payment.findFirst.mockResolvedValue({
        id: 1,
        success: true,
        refunded: false,
        externalId: "ord-1",
        amount: 4900,
        currency: "EUR",
        data: { reference: "booking-uid" },
      });
      const service = BuildPaymentService({ key: validKeys });

      const updated = await service.refund(1);

      const [url, init] = fetchMock.mock.calls[0] as [string, RequestInit];
      expect(url).toBe("https://sandbox-merchant.revolut.com/api/orders/ord-1/refund");
      expect(JSON.parse(init.body as string)).toEqual({
        amount: 4900,
        currency: "EUR",
        merchant_order_data: { reference: "booking-uid" },
      });
      expect(mockedPrisma.payment.update).toHaveBeenCalledWith({
        where: { id: 1 },
        data: { refunded: true },
      });
      expect(updated).toMatchObject({ id: 1, refunded: true });
    });

    it("does not mark the payment refunded when the Revolut refund call fails", async () => {
      mockedPrisma.payment.findFirst.mockResolvedValue({
        id: 1,
        success: true,
        refunded: false,
        externalId: "ord-1",
        amount: 4900,
        currency: "EUR",
        data: {},
      });
      fetchMock.mockResolvedValue(jsonResponse({ error: "not completed" }, false, 400));
      const service = BuildPaymentService({ key: validKeys });

      await expect(service.refund(1)).rejects.toThrow(/Revolut refund failed/);
      expect(mockedPrisma.payment.update).not.toHaveBeenCalled();
    });
  });

  describe("unsupported and unimplemented methods", () => {
    const service = BuildPaymentService({ key: validKeys });

    it("rejects HOLD payments explicitly", async () => {
      await expect(service.collectCard({ amount: 4900, currency: "EUR" }, 11, "ON_BOOKING")).rejects.toThrow(
        "does not support HOLD payments"
      );
      await expect(service.chargeCard()).rejects.toThrow("does not support charging cards");
    });

    it("keeps the reconciler seams unimplemented until the reconciler wave", async () => {
      await expect(service.getPaymentPaidStatus()).rejects.toThrow("Method not implemented.");
      await expect(service.getPaymentDetails()).rejects.toThrow("Method not implemented.");
    });
  });

  describe("deletePayment", () => {
    it("cancels a pending Revolut order", async () => {
      mockedPrisma.payment.findFirst.mockResolvedValue({ id: 1, externalId: "ord-1" });
      const service = BuildPaymentService({ key: validKeys });

      await expect(service.deletePayment(1)).resolves.toBe(true);
      const [url, init] = fetchMock.mock.calls[0] as [string, RequestInit];
      expect(url).toBe("https://sandbox-merchant.revolut.com/api/orders/ord-1/cancel");
      expect(init.method).toBe("POST");
    });

    it("returns false when there is nothing to cancel", async () => {
      mockedPrisma.payment.findFirst.mockResolvedValue({ id: 1, externalId: null });
      const service = BuildPaymentService({ key: validKeys });

      await expect(service.deletePayment(1)).resolves.toBe(false);
      expect(fetchMock).not.toHaveBeenCalled();
    });

    it("returns false when Revolut refuses the cancellation", async () => {
      mockedPrisma.payment.findFirst.mockResolvedValue({ id: 1, externalId: "ord-1" });
      fetchMock.mockResolvedValue(jsonResponse({ error: "order not cancellable" }, false, 409));
      const service = BuildPaymentService({ key: validKeys });

      await expect(service.deletePayment(1)).resolves.toBe(false);
    });
  });

  describe("isSetupAlready", () => {
    it("is true only with parseable keys", () => {
      expect(BuildPaymentService({ key: validKeys }).isSetupAlready()).toBe(true);
      expect(BuildPaymentService({ key: {} }).isSetupAlready()).toBe(false);
      expect(
        BuildPaymentService({
          key: { secretKey: "", publicKey: "", environment: "staging" },
        }).isSetupAlready()
      ).toBe(false);
    });
  });
});
