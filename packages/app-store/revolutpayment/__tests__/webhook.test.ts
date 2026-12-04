import { createHmac } from "node:crypto";
import { handlePaymentSuccess } from "@calcom/app-store/_utils/payments/handlePaymentSuccess";
import { HttpError as HttpCode } from "@calcom/lib/http-error";
import prisma from "@calcom/prisma";
import type { NextApiRequest, NextApiResponse } from "next";
import getRawBody from "raw-body";
import { beforeEach, describe, expect, it, vi } from "vitest";
import webhookHandler, { processRevolutWebhook } from "../api/webhook";

vi.mock("@calcom/app-store/_utils/payments/handlePaymentSuccess", () => ({
  handlePaymentSuccess: vi.fn(),
}));

vi.mock("@calcom/prisma", () => ({
  default: {
    payment: {
      findFirst: vi.fn(),
    },
    credential: {
      findFirst: vi.fn(),
    },
  },
}));

vi.mock("raw-body", () => ({
  default: vi.fn(),
}));

const mockedPrisma = prisma as unknown as {
  payment: { findFirst: ReturnType<typeof vi.fn> };
  credential: { findFirst: ReturnType<typeof vi.fn> };
};
const mockedHandlePaymentSuccess = vi.mocked(handlePaymentSuccess);
const mockedGetRawBody = vi.mocked(getRawBody);

const webhookSecret = "wsk_test_secret";
const credentials = {
  secretKey: "secret_abc",
  publicKey: "public_xyz",
  environment: "sandbox",
  webhookSecret,
};

const eventPayload = {
  event: "ORDER_COMPLETED",
  order_id: "ord-1",
  merchant_order_ext_ref: "booking-uid",
};
const rawPayload = JSON.stringify(eventPayload);

const revolutOrder = {
  id: "ord-1",
  state: "completed",
  amount: 4900,
  currency: "EUR",
};

const storedPayment = {
  id: 7,
  bookingId: 11,
  amount: 4900,
  currency: "EUR",
  success: false,
  booking: {
    userId: 3,
    eventType: { teamId: null },
  },
};

function sign(payload: string, timestamp: number): string {
  return `v1=${createHmac("sha256", webhookSecret)
    .update(`v1.${timestamp}.${payload}`, "utf8")
    .digest("hex")}`;
}

function validHeaders(timestamp = Date.now()): NextApiRequest["headers"] {
  return {
    "revolut-request-timestamp": String(timestamp),
    "revolut-signature": sign(rawPayload, timestamp),
  };
}

function jsonResponse(body: unknown, ok = true, status = 200) {
  return {
    ok,
    status,
    json: async () => body,
    text: async () => JSON.stringify(body),
  };
}

function createRes() {
  const res = {
    status: vi.fn(),
    json: vi.fn(),
    end: vi.fn(),
  };
  res.status.mockReturnValue(res);
  res.json.mockReturnValue(res);
  res.end.mockReturnValue(res);
  return res;
}

describe("revolutpayment webhook", () => {
  const fetchMock = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
    vi.stubGlobal("fetch", fetchMock);
    fetchMock.mockResolvedValue(jsonResponse(revolutOrder));
    mockedPrisma.payment.findFirst.mockResolvedValue(storedPayment);
    mockedPrisma.credential.findFirst.mockResolvedValue({ key: credentials });
    mockedHandlePaymentSuccess.mockResolvedValue(undefined);
  });

  describe("processRevolutWebhook", () => {
    it("confirms the payment once the signature, order state and amount all check out", async () => {
      await processRevolutWebhook(rawPayload, validHeaders());

      expect(mockedHandlePaymentSuccess).toHaveBeenCalledTimes(1);
      expect(mockedHandlePaymentSuccess).toHaveBeenCalledWith({
        paymentId: 7,
        bookingId: 11,
        appSlug: "revolutpayment",
        traceContext: expect.anything(),
      });
      expect(fetchMock).toHaveBeenCalledWith(
        "https://sandbox-merchant.revolut.com/api/orders/ord-1",
        expect.objectContaining({
          headers: expect.objectContaining({
            Authorization: "Bearer secret_abc",
          }),
        })
      );
    });

    it("rejects a bad signature without confirming anything", async () => {
      const timestamp = Date.now();
      const headers = {
        "revolut-request-timestamp": String(timestamp),
        "revolut-signature": "v1=deadbeefdeadbeefdeadbeefdeadbeefdeadbeefdeadbeefdeadbeefdeadbeef",
      };

      await expect(processRevolutWebhook(rawPayload, headers)).rejects.toMatchObject({ statusCode: 400 });
      expect(mockedHandlePaymentSuccess).not.toHaveBeenCalled();
      expect(fetchMock).not.toHaveBeenCalled();
    });

    it("rejects a stale timestamp even when the signature is valid", async () => {
      const timestamp = Date.now() - 6 * 60 * 1000;

      await expect(
        processRevolutWebhook(rawPayload, {
          "revolut-request-timestamp": String(timestamp),
          "revolut-signature": sign(rawPayload, timestamp),
        })
      ).rejects.toMatchObject({ statusCode: 400 });
      expect(mockedHandlePaymentSuccess).not.toHaveBeenCalled();
    });

    it("is a no-op for redelivered webhooks of an already-paid payment", async () => {
      mockedPrisma.payment.findFirst.mockResolvedValue({ ...storedPayment, success: true });

      await processRevolutWebhook(rawPayload, validHeaders());

      expect(mockedHandlePaymentSuccess).not.toHaveBeenCalled();
      expect(fetchMock).not.toHaveBeenCalled();
    });

    it("rejects when the Revolut order amount does not match the stored payment", async () => {
      fetchMock.mockResolvedValue(jsonResponse({ ...revolutOrder, amount: 100 }));

      await expect(processRevolutWebhook(rawPayload, validHeaders())).rejects.toMatchObject({
        statusCode: 400,
      });
      expect(mockedHandlePaymentSuccess).not.toHaveBeenCalled();
    });

    it("rejects when the Revolut order currency does not match the stored payment", async () => {
      fetchMock.mockResolvedValue(jsonResponse({ ...revolutOrder, currency: "GBP" }));

      await expect(processRevolutWebhook(rawPayload, validHeaders())).rejects.toMatchObject({
        statusCode: 400,
      });
      expect(mockedHandlePaymentSuccess).not.toHaveBeenCalled();
    });

    it("404s for an order id that has no payment row", async () => {
      mockedPrisma.payment.findFirst.mockResolvedValue(null);

      await expect(processRevolutWebhook(rawPayload, validHeaders())).rejects.toMatchObject({
        statusCode: 404,
      });
      expect(mockedHandlePaymentSuccess).not.toHaveBeenCalled();
    });

    it("rejects payloads that are not valid order events", async () => {
      await expect(processRevolutWebhook("not-json", validHeaders())).rejects.toMatchObject({
        statusCode: 400,
      });
      await expect(
        processRevolutWebhook(JSON.stringify({ event: "ORDER_COMPLETED" }), validHeaders())
      ).rejects.toMatchObject({ statusCode: 400 });
      expect(mockedHandlePaymentSuccess).not.toHaveBeenCalled();
    });

    it("fails closed when no webhook signing secret is configured", async () => {
      mockedPrisma.credential.findFirst.mockResolvedValue({
        key: { ...credentials, webhookSecret: undefined },
      });

      await expect(processRevolutWebhook(rawPayload, validHeaders())).rejects.toMatchObject({
        statusCode: 500,
      });
      expect(mockedHandlePaymentSuccess).not.toHaveBeenCalled();
    });

    it("does not confirm while the order is not completed yet", async () => {
      fetchMock.mockResolvedValue(jsonResponse({ ...revolutOrder, state: "processing" }));

      await processRevolutWebhook(rawPayload, validHeaders());

      expect(mockedHandlePaymentSuccess).not.toHaveBeenCalled();
    });

    it("surfaces Revolut API failures instead of confirming on partial data", async () => {
      fetchMock.mockResolvedValue(jsonResponse({ error: "boom" }, false, 500));

      await expect(processRevolutWebhook(rawPayload, validHeaders())).rejects.toThrow(/Revolut API/);
      expect(mockedHandlePaymentSuccess).not.toHaveBeenCalled();
    });
  });

  describe("handler", () => {
    function req(method: string, headers: NextApiRequest["headers"]): NextApiRequest {
      return { method, headers } as unknown as NextApiRequest;
    }

    it("answers 405 for non-POST requests", async () => {
      const res = createRes();

      await webhookHandler(req("GET", {}), res as unknown as NextApiResponse);

      expect(res.status).toHaveBeenCalledWith(405);
      expect(mockedHandlePaymentSuccess).not.toHaveBeenCalled();
    });

    it("acknowledges a confirmed payment with 200", async () => {
      mockedGetRawBody.mockResolvedValue(Buffer.from(rawPayload) as never);
      const res = createRes();

      await webhookHandler(req("POST", validHeaders()), res as unknown as NextApiResponse);

      expect(res.status).toHaveBeenCalledWith(200);
      expect(res.end).toHaveBeenCalled();
    });

    it("acknowledges the 200 HttpCode that handlePaymentSuccess throws on success", async () => {
      mockedGetRawBody.mockResolvedValue(Buffer.from(rawPayload) as never);
      mockedHandlePaymentSuccess.mockRejectedValue(
        new HttpCode({ statusCode: 200, message: "Booking was paid and confirmed." })
      );
      const res = createRes();

      await webhookHandler(req("POST", validHeaders()), res as unknown as NextApiResponse);

      expect(mockedHandlePaymentSuccess).toHaveBeenCalledTimes(1);
      expect(res.status).toHaveBeenCalledWith(200);
    });

    it("returns the rejecting status code when verification fails", async () => {
      mockedGetRawBody.mockResolvedValue(Buffer.from(rawPayload) as never);
      const res = createRes();
      const timestamp = Date.now();
      const badHeaders = {
        "revolut-request-timestamp": String(timestamp),
        "revolut-signature": "v1=" + "0".repeat(64),
      };

      await webhookHandler(req("POST", badHeaders), res as unknown as NextApiResponse);

      expect(res.status).toHaveBeenCalledWith(400);
      expect(mockedHandlePaymentSuccess).not.toHaveBeenCalled();
    });
  });
});
