import process from "node:process";
import { handlePaymentSuccess } from "@calcom/app-store/_utils/payments/handlePaymentSuccess";
import { HttpError as HttpCode } from "@calcom/lib/http-error";
import prisma from "@calcom/prisma";
import { Prisma } from "@calcom/prisma/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  handleReconcileRequest,
  RECONCILE_PAGE_ROTATION_MS,
  reconcileRevolutPayments,
} from "../api/reconcile";
import { getRevolutOrder } from "../lib/revolutClient";

vi.mock("@calcom/app-store/_utils/payments/handlePaymentSuccess", () => ({
  handlePaymentSuccess: vi.fn(),
}));

vi.mock("@calcom/prisma", () => ({
  default: {
    $queryRaw: vi.fn(),
    payment: {
      findMany: vi.fn(),
      update: vi.fn(),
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
  $queryRaw: ReturnType<typeof vi.fn>;
  payment: { findMany: ReturnType<typeof vi.fn>; update: ReturnType<typeof vi.fn> };
  credential: { findFirst: ReturnType<typeof vi.fn> };
};
const mockedHandlePaymentSuccess = vi.mocked(handlePaymentSuccess);
const mockedGetRevolutOrder = vi.mocked(getRevolutOrder);

type SqlFragmentLike = { sql: string; values: unknown[] };

// Both raw queries interpolate one shared Prisma.sql fragment (the FROM/WHERE),
// so a mocked $queryRaw call is [templateStrings, ...scalars | fragments].
function isSqlFragment(value: unknown): value is SqlFragmentLike {
  return (
    typeof value === "object" &&
    value !== null &&
    typeof (value as SqlFragmentLike).sql === "string" &&
    Array.isArray((value as SqlFragmentLike).values)
  );
}

/** Full SQL text of a mocked $queryRaw call: fragments inline their text, scalars render as `?`. */
function renderSql(call: unknown[]): string {
  const strings = call[0] as TemplateStringsArray;
  const args = call.slice(1);
  let sql = strings[0] ?? "";
  args.forEach((arg, index) => {
    sql += isSqlFragment(arg) ? arg.sql : "?";
    sql += strings[index + 1] ?? "";
  });
  return sql;
}

/** Bound values in execution order — shared fragments contribute their own values. */
function boundValues(call: unknown[]): unknown[] {
  return call.slice(1).flatMap((arg) => (isSqlFragment(arg) ? arg.values : [arg]));
}

function countCalls(): unknown[][] {
  return mockedPrisma.$queryRaw.mock.calls.filter((call) => renderSql(call).includes("COUNT(*)"));
}

function idCalls(): unknown[][] {
  return mockedPrisma.$queryRaw.mock.calls.filter((call) => !renderSql(call).includes("COUNT(*)"));
}

/** Routes the count query to `count` and the id query to `ids`. */
function mockCountAndIds(count: number, ids: Array<{ id: number }> = [{ id: 7 }]): void {
  mockedPrisma.$queryRaw.mockImplementation((...call: unknown[]) =>
    Promise.resolve(renderSql(call).includes("COUNT(*)") ? [{ count }] : ids)
  );
}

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
    data: null,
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
    mockCountAndIds(1);
    mockedPrisma.payment.findMany.mockResolvedValue([candidatePayment()]);
    mockedPrisma.payment.update.mockResolvedValue(undefined);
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
    it("selects candidate ids with raw SQL that excludes dead-marked payments NULL-safely", async () => {
      await reconcileRevolutPayments(now);

      // The id query is preceded by the count query — same shared WHERE.
      expect(mockedPrisma.$queryRaw).toHaveBeenCalledTimes(2);
      expect(idCalls()).toHaveLength(1);
      const sql = renderSql(idCalls()[0]);
      expect(sql).toContain("IS DISTINCT FROM 'dead'");
      // The status literal is inline (BookingStatus.PENDING is @map("pending")),
      // while appId, the age floor, the limit and the page offset are the only
      // bound values.
      expect(sql).toContain("b.status = 'pending'");
      expect(sql).toContain("LIMIT");
      expect(sql).toContain("OFFSET");
      expect(sql).toContain('ORDER BY b."createdAt" ASC');
      expect(sql).toContain('b."createdAt" <=');
      expect(sql).toContain("::timestamp(3)");
      const bound = boundValues(idCalls()[0]);
      expect(bound).toHaveLength(4);
      expect(bound[0]).toBe("revolutpayment");
      expect(bound[1]).toBe(new Date(now.getTime() - 15 * 60 * 1000).toISOString());
      expect(bound[2]).toBe(50);
      // Default count is 1 ⇒ a single page ⇒ offset 0.
      expect(bound[3]).toBe(0);
    });

    it("counts the eligible backlog with COUNT(*)::int before selecting ids", async () => {
      await reconcileRevolutPayments(now);

      expect(countCalls()).toHaveLength(1);
      const sql = renderSql(countCalls()[0]);
      expect(sql).toContain("COUNT(*)::int");
      expect(sql).toContain("IS DISTINCT FROM 'dead'");
    });

    it("keeps the count and id queries on the same WHERE — no drift between the two", async () => {
      await reconcileRevolutPayments(now);

      const countSql = renderSql(countCalls()[0]);
      const idSql = renderSql(idCalls()[0]);
      for (const predicate of [
        "IS DISTINCT FROM 'dead'",
        "b.status = 'pending'",
        'b."createdAt" <=',
        "::timestamp(3)",
      ]) {
        expect(countSql).toContain(predicate);
        expect(idSql).toContain(predicate);
      }
    });

    it("uses offset 0 on every run while the backlog fits in one page", async () => {
      mockCountAndIds(30); // ≤ 50 eligible rows ⇒ one page

      await reconcileRevolutPayments(now);
      await reconcileRevolutPayments(new Date(now.getTime() + RECONCILE_PAGE_ROTATION_MS));

      const offsets = idCalls().map((call) => boundValues(call)[3]);
      expect(offsets).toEqual([0, 0]);
    });

    it("rotates the window page across 5-minute buckets when the backlog spans pages", async () => {
      mockCountAndIds(120); // 120 eligible rows ⇒ 3 pages of 50
      const pages = Math.ceil(120 / 50);
      const nowA = now;
      const nowB = new Date(now.getTime() + RECONCILE_PAGE_ROTATION_MS);

      await reconcileRevolutPayments(nowA);
      await reconcileRevolutPayments(nowB);

      const expectedOffset = (at: Date) =>
        (Math.floor(at.getTime() / RECONCILE_PAGE_ROTATION_MS) % pages) * 50;
      const [offsetA, offsetB] = idCalls().map((call) => boundValues(call)[3] as number);
      expect(offsetA).toBe(expectedOffset(nowA));
      expect(offsetB).toBe(expectedOffset(nowB));
      expect(offsetA).not.toBe(offsetB);
      for (const offset of [offsetA, offsetB]) {
        expect(offset).toBeLessThan(120);
        expect(offset % 50).toBe(0);
      }
    });

    it("derives pages from the backlog size — large offsets beyond any fixed cap are reached", async () => {
      // 1000 eligible rows ⇒ 20 pages. A fixed 8-page cap (the R5 HIGH) would
      // compute 10 % 8 = 2 ⇒ offset 100 here, so this pin fails if it returns.
      mockCountAndIds(1000);
      const pages = Math.ceil(1000 / 50);
      const nowA = new Date(10 * RECONCILE_PAGE_ROTATION_MS); // bucket 10 ⇒ page 10
      const nowB = new Date(11 * RECONCILE_PAGE_ROTATION_MS); // bucket 11 ⇒ page 11

      await reconcileRevolutPayments(nowA);
      await reconcileRevolutPayments(nowB);

      const [offsetA, offsetB] = idCalls().map((call) => boundValues(call)[3] as number);
      expect(offsetA).toBe((Math.floor(nowA.getTime() / RECONCILE_PAGE_ROTATION_MS) % pages) * 50);
      expect(offsetB).toBe((Math.floor(nowB.getTime() / RECONCILE_PAGE_ROTATION_MS) % pages) * 50);
      expect(offsetA).toBe(500);
      expect(offsetB).toBe(550);
      // The R5 blind spot: offsets at or past index 400 must be reachable.
      expect(Math.max(offsetA, offsetB)).toBeGreaterThanOrEqual(400);
    });

    it("returns an all-zero summary without fetching candidates when no id matches", async () => {
      mockedPrisma.$queryRaw.mockResolvedValue([]);

      const summary = await reconcileRevolutPayments(now);

      expect(mockedPrisma.payment.findMany).not.toHaveBeenCalled();
      expect(mockedPrisma.credential.findFirst).not.toHaveBeenCalled();
      expect(mockedGetRevolutOrder).not.toHaveBeenCalled();
      expect(mockedHandlePaymentSuccess).not.toHaveBeenCalled();
      expect(fetchMock).not.toHaveBeenCalled();
      expect(summary).toEqual({
        scanned: 0,
        fresh: 0,
        healed: [],
        awaiting: 0,
        dead: 0,
        errors: 0,
        alerted: 0,
      });
    });

    it("queries only the pre-selected ids: unpaid revolutpayment bookings that are still PENDING", async () => {
      await reconcileRevolutPayments(now);

      expect(mockedPrisma.payment.findMany).toHaveBeenCalledWith(
        expect.objectContaining({
          where: expect.objectContaining({
            id: { in: [7] },
            success: false,
            refunded: false,
            appId: "revolutpayment",
            booking: { status: "PENDING" },
          }),
        })
      );
    });

    it("does not re-order or re-limit in findMany — the raw SQL already orders and limits", async () => {
      await reconcileRevolutPayments(now);

      const findManyArgs = mockedPrisma.payment.findMany.mock.calls[0][0];
      expect(findManyArgs.orderBy).toBeUndefined();
      expect(findManyArgs.take).toBeUndefined();
      expect(findManyArgs.select).toEqual(expect.objectContaining({ data: true }));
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

    it("treats a P2025 from the atomic release claim as a successful heal", async () => {
      mockedHandlePaymentSuccess.mockRejectedValue(
        new Prisma.PrismaClientKnownRequestError("Record to update not found.", {
          code: "P2025",
          clientVersion: "test",
        })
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

    // Belt-and-braces behind the SQL exclusion: a dead row surfaced here
    // models the race where the marker lands after the candidate id query.
    it("skips dead-marked candidates instantly — no Revolut call, no alert", async () => {
      mockedPrisma.payment.findMany.mockResolvedValue([
        { ...candidatePayment(90), data: { reconciler: "dead", checkout_url: "https://pay/ord-1" } },
      ]);

      const summary = await reconcileRevolutPayments(now);

      expect(mockedPrisma.credential.findFirst).not.toHaveBeenCalled();
      expect(mockedGetRevolutOrder).not.toHaveBeenCalled();
      expect(mockedHandlePaymentSuccess).not.toHaveBeenCalled();
      expect(mockedPrisma.payment.update).not.toHaveBeenCalled();
      expect(fetchMock).not.toHaveBeenCalled();
      expect(summary).toMatchObject({ scanned: 1, dead: 1, healed: [], errors: 0, alerted: 0 });
    });

    it("persists the dead marker merged with existing data when the order is terminal", async () => {
      mockedGetRevolutOrder.mockResolvedValue({ ...revolutOrder, state: "expired" });
      mockedPrisma.payment.findMany.mockResolvedValue([
        { ...candidatePayment(20), data: { checkout_url: "https://pay/ord-1" } },
      ]);

      const summary = await reconcileRevolutPayments(now);

      expect(mockedPrisma.payment.update).toHaveBeenCalledTimes(1);
      expect(mockedPrisma.payment.update).toHaveBeenCalledWith({
        where: { id: 7 },
        data: { data: { checkout_url: "https://pay/ord-1", reconciler: "dead" } },
      });
      expect(summary).toMatchObject({ awaiting: 1, healed: [], alerted: 0 });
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

    it("fails closed without a credential lookup when neither teamId nor userId is present", async () => {
      mockedPrisma.payment.findMany.mockResolvedValue([
        {
          ...candidatePayment(20),
          booking: {
            createdAt: new Date(now.getTime() - 20 * 60 * 1000),
            userId: null,
            eventType: { teamId: null },
          },
        },
      ]);

      const summary = await reconcileRevolutPayments(now);

      expect(mockedPrisma.credential.findFirst).not.toHaveBeenCalled();
      expect(mockedGetRevolutOrder).not.toHaveBeenCalled();
      expect(summary).toMatchObject({ errors: 1, healed: [] });
    });

    it("counts a Revolut API failure as an error without healing", async () => {
      mockedGetRevolutOrder.mockRejectedValue(new Error("Revolut API GET failed: HTTP 500"));

      const summary = await reconcileRevolutPayments(now);

      expect(mockedHandlePaymentSuccess).not.toHaveBeenCalled();
      expect(summary).toMatchObject({ errors: 1, healed: [] });
    });

    it("isolates per-payment errors — a failing candidate does not block the next one", async () => {
      mockedPrisma.payment.findMany.mockResolvedValue([
        { ...candidatePayment(20), id: 7, externalId: "ord-1" },
        { ...candidatePayment(20), id: 8, bookingId: 12, externalId: "ord-2" },
      ]);
      mockedGetRevolutOrder
        .mockRejectedValueOnce(new Error("Revolut API GET failed: HTTP 500"))
        .mockResolvedValueOnce({ ...revolutOrder, id: "ord-2" });

      const summary = await reconcileRevolutPayments(now);

      expect(summary.errors).toBe(1);
      expect(summary.healed).toEqual([8]);
      expect(mockedHandlePaymentSuccess).toHaveBeenCalledTimes(1);
      expect(mockedHandlePaymentSuccess).toHaveBeenCalledWith(expect.objectContaining({ paymentId: 8 }));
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

    it("alerts each stuck payment only once — already-alerted ones send nothing", async () => {
      process.env.REVOLUT_ALERT_BOT_TOKEN = "bot_token";
      process.env.REVOLUT_ALERT_CHAT_ID = "42";
      mockedGetRevolutOrder.mockResolvedValue({ ...revolutOrder, state: "pending" });
      mockedPrisma.payment.findMany.mockResolvedValue([
        { ...candidatePayment(90), id: 7, data: { reconciler_alerted_at: "2026-12-07T10:00:00.000Z" } },
        { ...candidatePayment(70), id: 8, bookingId: 12, externalId: "ord-2" },
      ]);

      const summary = await reconcileRevolutPayments(now);

      expect(summary).toMatchObject({ awaiting: 2, alerted: 1 });
      expect(fetchMock).toHaveBeenCalledTimes(1);
      const sent = JSON.parse(fetchMock.mock.calls[0][1].body);
      expect(sent.text).toContain("payment #8 booking #12");
      expect(sent.text).not.toContain("payment #7");
      // Only the freshly alerted payment is marked, merged with existing data.
      const alertWrites = mockedPrisma.payment.update.mock.calls.filter(
        ([args]) => args.data.data?.reconciler_alerted_at
      );
      expect(alertWrites).toHaveLength(1);
      expect(alertWrites[0][0]).toMatchObject({
        where: { id: 8 },
        data: { data: { reconciler_alerted_at: expect.any(String) } },
      });
    });

    it("keeps the Telegram alert within the 4096-char limit and reports omitted lines", async () => {
      process.env.REVOLUT_ALERT_BOT_TOKEN = "bot_token";
      process.env.REVOLUT_ALERT_CHAT_ID = "42";
      mockedGetRevolutOrder.mockResolvedValue({ ...revolutOrder, state: "pending" });
      mockedPrisma.payment.findMany.mockResolvedValue(
        Array.from({ length: 100 }, (_, index) => ({
          ...candidatePayment(90),
          id: index + 1,
          bookingId: 200 + index,
          externalId: `ord-${index}-${"x".repeat(120)}`,
        }))
      );

      const summary = await reconcileRevolutPayments(now);

      expect(summary.alerted).toBe(100);
      expect(fetchMock).toHaveBeenCalledTimes(1);
      const sent = JSON.parse(fetchMock.mock.calls[0][1].body);
      expect(sent.text.length).toBeLessThanOrEqual(4096);
      expect(sent.text).toMatch(/\(\+\d+ more\)/);
    });

    it("does not alert for a payment that was healed inside the alert window", async () => {
      const summary = await reconcileRevolutPayments(now);

      expect(summary).toMatchObject({ healed: [7], alerted: 0 });
      expect(fetchMock).not.toHaveBeenCalled();
    });
  });

  describe("handleReconcileRequest", () => {
    it("answers 405 for methods other than GET/POST", async () => {
      const result = await handleReconcileRequest("PUT", "Bearer cron_secret_value");

      expect(result).toEqual({ status: 405, body: null });
      expect(mockedHandlePaymentSuccess).not.toHaveBeenCalled();
    });

    it("fails closed with 503 when no cron secret is configured", async () => {
      delete process.env.REVOLUT_RECONCILE_SECRET;

      const result = await handleReconcileRequest("GET", "Bearer cron_secret_value");

      expect(result.status).toBe(503);
      expect(mockedPrisma.payment.findMany).not.toHaveBeenCalled();
    });

    it("rejects a wrong bearer token with 401", async () => {
      const result = await handleReconcileRequest("GET", "Bearer nope");

      expect(result.status).toBe(401);
      expect(mockedPrisma.payment.findMany).not.toHaveBeenCalled();
    });

    it("rejects a missing authorization header with 401", async () => {
      const result = await handleReconcileRequest("GET", undefined);

      expect(result.status).toBe(401);
      expect(mockedPrisma.payment.findMany).not.toHaveBeenCalled();
    });

    it("runs the reconcile and answers 200 with the summary", async () => {
      const result = await handleReconcileRequest("POST", "Bearer cron_secret_value");

      expect(mockedPrisma.payment.findMany).toHaveBeenCalledTimes(1);
      expect(result.status).toBe(200);
      expect(result.body).toMatchObject({ scanned: 1, healed: [7], alerted: 0 });
    });

    it("answers 500 when the reconcile run blows up", async () => {
      mockedPrisma.payment.findMany.mockRejectedValue(new Error("db down"));

      const result = await handleReconcileRequest("GET", "Bearer cron_secret_value");

      expect(result.status).toBe(500);
      expect(mockedHandlePaymentSuccess).not.toHaveBeenCalled();
    });
  });
});
