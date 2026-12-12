import process from "node:process";
import { handlePaymentSuccess } from "@calcom/app-store/_utils/payments/handlePaymentSuccess";
import { HttpError as HttpCode } from "@calcom/lib/http-error";
import prisma from "@calcom/prisma";
import type { NextApiRequest, NextApiResponse } from "next";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import reconcileHandler, { reconcileRevolutPayments } from "../api/reconcile";
import { getRevolutOrder } from "../lib/revolutClient";

vi.mock("@calcom/app-store/_utils/payments/handlePaymentSuccess", () => ({
  handlePaymentSuccess: vi.fn(),
}));

vi.mock("@calcom/prisma", () => ({
  default: {
    payment: {
      findMany: vi.fn(),
    },
    credential: {
      findFirst: vi.fn(),
    },
  },
}));

vi.mock("../lib/revolutClient", () => ({
  getRevolutOrder: vi.fn(),
}));

const mockedPrisma = prisma as unknown as {
  payment: { findMany: ReturnType<typeof vi.fn> };
  credential: { findFirst: ReturnType<typeof vi.fn> };
};
const mockedHandlePaymentSuccess = vi.mocked(handlePaymentSuccess);
const mockedGetRevolutOrder = vi.mocked(getRevolutOrder);

const credentials = {
  secretKey: "secret_abc",
  publicKey: "public_xyz",
  environment: "sandbox",
  webhookSecret: "wsk_test_secret",
};

const now = new Date("2026-12-07T12:00:00.000Z");

function candidatePayment(ageMinutes = 20) {
  return {
    id: 7,
    bookingId: 11,
    amount: 4900,
    currency: "EUR",
    externalId: "ord-1",
    booking: {
      createdAt: new Date(now.getTime() - ageMinutes * 60 * 1000),
      userId: 3,
      eventType: { teamId: null },
    },
  };
}

const revolutOrder = {
  id: "ord-1",
  state: "completed",
  amount: 4900,
  currency: "EUR",
};

describe("revolutpayment reconciler", () => {
  const fetchMock = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
    vi.stubGlobal("fetch", fetchMock);
    fetchMock.mockResolvedValue({ ok: true, status: 200 });
    mockedPrisma.payment.findMany.mockResolvedValue([candidatePayment()]);
    mockedPrisma.credential.findFirst.mockResolvedValue({ key: credentials });
    mockedGetRevolutOrder.mockResolvedValue(revolutOrder);
    mockedHandlePaymentSuccess.mockResolvedValue(undefined);
    process.env.REVOLUT_RECONCILE_SECRET = "cron_secret_value";
    delete process.env.REVOLUT_ALERT_BOT_TOKEN;
    delete process.env.REVOLUT_ALERT_CHAT_ID;
  });

  afterEach(() => {
    delete process.env.REVOLUT_RECONCILE_SECRET;
    delete process.env.REVOLUT_ALERT_BOT_TOKEN;
    delete process.env.REVOLUT_ALERT_CHAT_ID;
    vi.unstubAllGlobals();
  });

  describe("reconcileRevolutPayments", () => {
    it("queries only unpaid revolutpayment bookings that are still PENDING", async () => {
      await reconcileRevolutPayments(now);

      expect(mockedPrisma.payment.findMany).toHaveBeenCalledWith(
        expect.objectContaining({
          where: expect.objectContaining({
            success: false,
            refunded: false,
            appId: "revolutpayment",
            booking: { status: "PENDING" },
          }),
        })
      );
    });

    it("self-heals a stale payment whose Revolut order is completed", async () => {
      const summary = await reconcileRevolutPayments(now);

      expect(mockedGetRevolutOrder).toHaveBeenCalledWith(credentials, "ord-1");
      expect(mockedHandlePaymentSuccess).toHaveBeenCalledTimes(1);
      expect(mockedHandlePaymentSuccess).toHaveBeenCalledWith({
        paymentId: 7,
        bookingId: 11,
        appSlug: "revolutpayment",
        traceContext: expect.anything(),
      });
      expect(summary).toMatchObject({ scanned: 1, healed: [7], alerted: 0 });
    });

    it("treats handlePaymentSuccess's 200 HttpCode as a successful heal", async () => {
      mockedHandlePaymentSuccess.mockRejectedValue(
        new HttpCode({ statusCode: 200, message: "Booking was paid and confirmed." })
      );

      const summary = await reconcileRevolutPayments(now);

      expect(summary).toMatchObject({ healed: [7], errors: 0, alerted: 0 });
    });

    it("leaves fresh payments alone — the webhook owns the path inside 15 minutes", async () => {
      mockedPrisma.payment.findMany.mockResolvedValue([candidatePayment(5)]);

      const summary = await reconcileRevolutPayments(now);

      expect(mockedGetRevolutOrder).not.toHaveBeenCalled();
      expect(mockedHandlePaymentSuccess).not.toHaveBeenCalled();
      expect(summary).toMatchObject({ scanned: 1, fresh: 1, healed: [] });
    });

    it("does not confirm while the order is not completed yet", async () => {
      mockedGetRevolutOrder.mockResolvedValue({ ...revolutOrder, state: "pending" });

      const summary = await reconcileRevolutPayments(now);

      expect(mockedHandlePaymentSuccess).not.toHaveBeenCalled();
      expect(summary).toMatchObject({ awaiting: 1, healed: [], alerted: 0 });
    });

    it("refuses to confirm when the order amount does not match the payment", async () => {
      mockedGetRevolutOrder.mockResolvedValue({ ...revolutOrder, amount: 100 });

      const summary = await reconcileRevolutPayments(now);

      expect(mockedHandlePaymentSuccess).not.toHaveBeenCalled();
      expect(summary).toMatchObject({ errors: 1, healed: [], alerted: 0 });
    });

    it("fails closed when the Revolut API keys are not configured", async () => {
      mockedPrisma.credential.findFirst.mockResolvedValue(null);

      const summary = await reconcileRevolutPayments(now);

      expect(mockedGetRevolutOrder).not.toHaveBeenCalled();
      expect(mockedHandlePaymentSuccess).not.toHaveBeenCalled();
      expect(summary).toMatchObject({ errors: 1, healed: [] });
    });

    it("counts a Revolut API failure as an error without healing", async () => {
      mockedGetRevolutOrder.mockRejectedValue(new Error("Revolut API GET failed: HTTP 500"));

      const summary = await reconcileRevolutPayments(now);

      expect(mockedHandlePaymentSuccess).not.toHaveBeenCalled();
      expect(summary).toMatchObject({ errors: 1, healed: [] });
    });

    it("alerts (log only, no Telegram configured) when a payment is stuck past 60 minutes", async () => {
      mockedGetRevolutOrder.mockResolvedValue({ ...revolutOrder, state: "expired" });
      mockedPrisma.payment.findMany.mockResolvedValue([candidatePayment(70)]);

      const summary = await reconcileRevolutPayments(now);

      expect(summary).toMatchObject({ awaiting: 1, alerted: 1, healed: [] });
      expect(fetchMock).not.toHaveBeenCalled();
    });

    it("sends the stuck list to Telegram when alert credentials are configured", async () => {
      process.env.REVOLUT_ALERT_BOT_TOKEN = "bot_token";
      process.env.REVOLUT_ALERT_CHAT_ID = "42";
      mockedGetRevolutOrder.mockResolvedValue({ ...revolutOrder, state: "expired" });
      mockedPrisma.payment.findMany.mockResolvedValue([candidatePayment(90)]);

      const summary = await reconcileRevolutPayments(now);

      expect(summary.alerted).toBe(1);
      expect(fetchMock).toHaveBeenCalledWith(
        "https://api.telegram.org/botbot_token/sendMessage",
        expect.objectContaining({
          method: "POST",
          body: expect.stringContaining("payment #7 booking #11"),
        })
      );
    });

    it("does not alert for a payment that was healed inside the alert window", async () => {
      const summary = await reconcileRevolutPayments(now);

      expect(summary).toMatchObject({ healed: [7], alerted: 0 });
      expect(fetchMock).not.toHaveBeenCalled();
    });
  });

  describe("handler", () => {
    function req(method: string, authorization?: string): NextApiRequest {
      return { method, headers: authorization ? { authorization } : {} } as unknown as NextApiRequest;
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

    it("answers 405 for methods other than GET/POST", async () => {
      const res = createRes();

      await reconcileHandler(req("PUT"), res as unknown as NextApiResponse);

      expect(res.status).toHaveBeenCalledWith(405);
      expect(mockedHandlePaymentSuccess).not.toHaveBeenCalled();
    });

    it("fails closed with 503 when no cron secret is configured", async () => {
      delete process.env.REVOLUT_RECONCILE_SECRET;
      const res = createRes();

      await reconcileHandler(req("GET", "Bearer cron_secret_value"), res as unknown as NextApiResponse);

      expect(res.status).toHaveBeenCalledWith(503);
      expect(mockedPrisma.payment.findMany).not.toHaveBeenCalled();
    });

    it("rejects a wrong bearer token with 401", async () => {
      const res = createRes();

      await reconcileHandler(req("GET", "Bearer nope"), res as unknown as NextApiResponse);

      expect(res.status).toHaveBeenCalledWith(401);
      expect(mockedPrisma.payment.findMany).not.toHaveBeenCalled();
    });

    it("rejects a missing authorization header with 401", async () => {
      const res = createRes();

      await reconcileHandler(req("GET"), res as unknown as NextApiResponse);

      expect(res.status).toHaveBeenCalledWith(401);
      expect(mockedPrisma.payment.findMany).not.toHaveBeenCalled();
    });

    it("runs the reconcile and answers 200 with the summary", async () => {
      const res = createRes();

      await reconcileHandler(req("POST", "Bearer cron_secret_value"), res as unknown as NextApiResponse);

      expect(mockedPrisma.payment.findMany).toHaveBeenCalledTimes(1);
      expect(res.status).toHaveBeenCalledWith(200);
      expect(res.json).toHaveBeenCalledWith(expect.objectContaining({ scanned: 1, healed: [7], alerted: 0 }));
    });

    it("answers 500 when the reconcile run blows up", async () => {
      mockedPrisma.payment.findMany.mockRejectedValue(new Error("db down"));
      const res = createRes();

      await reconcileHandler(req("GET", "Bearer cron_secret_value"), res as unknown as NextApiResponse);

      expect(res.status).toHaveBeenCalledWith(500);
      expect(mockedHandlePaymentSuccess).not.toHaveBeenCalled();
    });
  });
});
