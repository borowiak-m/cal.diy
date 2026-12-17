import process from "node:process";
import type { EventPayloadType } from "@calcom/features/webhooks/lib/sendPayload";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { buildBookingTelegramMessage, notifyOwnerOfBooking } from "./telegram-booking-notify";

const { logDebug, logError } = vi.hoisted(() => ({ logDebug: vi.fn(), logError: vi.fn() }));

vi.mock("@calcom/lib/logger", () => ({
  default: {
    getSubLogger: () => ({ debug: logDebug, error: logError }),
  },
}));

// Fixture fields (attendee language, optional metadata, ...) exceed what a
// hand-typed literal can reasonably carry; the repo's fixture convention for
// webhook payloads is a narrow `as unknown as` cast (see sendPayload.test.ts).
function makePayload(overrides: Record<string, unknown> = {}): EventPayloadType {
  return {
    type: "15min",
    title: "15 Min Meeting between Owner and Alice Example",
    description: "",
    startTime: "2026-12-19T13:30:00.000Z",
    endTime: "2026-12-19T14:00:00.000Z",
    organizer: {
      name: "Owner",
      email: "owner@example.com",
      timeZone: "Europe/Oslo",
      language: { locale: "en" },
    },
    attendees: [
      {
        name: "Alice Example",
        email: "alice@example.com",
        timeZone: "America/New_York",
        language: { locale: "en" },
      },
    ],
    uid: "uid-1",
    location: "https://meet.example.com/abc-def",
    eventTitle: "15 Min Meeting",
    eventDescription: "",
    requiresConfirmation: false,
    price: 0,
    currency: "usd",
    length: 15,
    ...overrides,
  } as unknown as EventPayloadType;
}
describe("buildBookingTelegramMessage", () => {
  it("renders a created booking with invitee, times, location and booking link", () => {
    const text = buildBookingTelegramMessage("created", makePayload());

    expect(text.split("\n")[0]).toBe("📅 New booking — 15 Min Meeting");
    expect(text).toContain("👤 Alice Example · alice@example.com");
    // 13:30Z is 14:30 in the organizer's Europe/Oslo — times follow the organizer tz.
    expect(text).toContain("19 Dec 2026, 14:30–15:00 (Europe/Oslo)");
    expect(text).toContain("invitee tz: America/New_York");
    expect(text).toContain("📍 https://meet.example.com/abc-def");
    expect(text).toContain("🔗 http://app.cal.local:3000/booking/uid-1");
  });

  it("renders times in the organizer's timezone, not UTC", () => {
    const oslo = buildBookingTelegramMessage("created", makePayload());
    const newYork = buildBookingTelegramMessage(
      "created",
      makePayload({
        organizer: {
          name: "Owner",
          email: "owner@example.com",
          timeZone: "America/New_York",
          language: { locale: "en" },
        },
      })
    );

    expect(oslo).toContain("14:30–15:00 (Europe/Oslo)");
    expect(newYork).toContain("08:30–09:00 (America/New_York)");
  });

  it("falls back to the full date-time for an end on a different calendar day", () => {
    // 22:30Z→23:30 (Sat 19th) and 23:45Z→00:45 (Sun 20th) in Europe/Oslo.
    const text = buildBookingTelegramMessage(
      "created",
      makePayload({ startTime: "2026-12-19T22:30:00.000Z", endTime: "2026-12-19T23:45:00.000Z" })
    );

    expect(text).toContain("19 Dec 2026, 23:30");
    expect(text).toContain("20 Dec 2026, 00:45 (Europe/Oslo)");
  });

  it("renders the rescheduled variant with the previous time", () => {
    const text = buildBookingTelegramMessage(
      "rescheduled",
      makePayload({ rescheduleStartTime: "2026-12-18T13:30:00.000Z" })
    );

    expect(text.split("\n")[0]).toBe("🔁 Rescheduled — 15 Min Meeting");
    expect(text).toContain("was: Fri, 18 Dec 2026, 14:30");
  });

  it("renders the requested variant header", () => {
    const text = buildBookingTelegramMessage("requested", makePayload());

    expect(text.split("\n")[0]).toBe("⚠️ Booking request — 15 Min Meeting");
  });

  it("renders the confirmed variant header with the shared body", () => {
    const confirmed = buildBookingTelegramMessage("confirmed", makePayload());
    const created = buildBookingTelegramMessage("created", makePayload());

    expect(confirmed.split("\n")[0]).toBe("✅ Confirmed — 15 Min Meeting");
    // Only the header differs from the created variant; the rest is shared.
    expect(confirmed.split("\n").slice(1)).toEqual(created.split("\n").slice(1));
    expect(confirmed).toContain("👤 Alice Example · alice@example.com");
    expect(confirmed).toContain("http://app.cal.local:3000/booking/uid-1");
  });

  it("truncates overlong attendee fields instead of overflowing lines", () => {
    const text = buildBookingTelegramMessage(
      "created",
      makePayload({
        attendees: [
          {
            name: "A".repeat(500),
            email: `${"b".repeat(500)}@example.com`,
            timeZone: "America/New_York",
            language: { locale: "en" },
          },
        ],
      })
    );

    const attendeeLine = text.split("\n")[1];
    expect(attendeeLine.length).toBeLessThan(350);
  });

  it("caps the message at Telegram's 4096-char limit", () => {
    // An invalid startTime is echoed raw and unbounded, so only the final
    // hard cap can keep the message under the Telegram limit.
    const text = buildBookingTelegramMessage("created", makePayload({ startTime: "x".repeat(6000) }));

    expect(text.length).toBe(4096);
    expect(text.endsWith("…")).toBe(true);
  });

  it("falls back gracefully when attendee, uid and location are missing", () => {
    const text = buildBookingTelegramMessage(
      "created",
      makePayload({ attendees: [], uid: null, location: null })
    );

    expect(text).toContain("👤 Unknown attendee");
    expect(text).not.toContain("·");
    expect(text).not.toContain("📍");
    expect(text).not.toContain("🔗");
    expect(text).toContain("📅 New booking — 15 Min Meeting");
  });
});

describe("notifyOwnerOfBooking", () => {
  const fetchMock = vi.fn();

  beforeEach(() => {
    vi.stubGlobal("fetch", fetchMock);
    fetchMock.mockResolvedValue({ ok: true, status: 200 });
    process.env.TG_BOT_TOKEN = "dummy-bot-token";
    process.env.TG_OWNER_CHAT_ID = "123456789";
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
    vi.resetAllMocks();
    delete process.env.TG_BOT_TOKEN;
    delete process.env.TG_OWNER_CHAT_ID;
  });

  it("posts the message to the Bot API with chat id, text and no link preview", async () => {
    const result = notifyOwnerOfBooking("created", makePayload());

    // Fire-and-forget: callers get void back and booking latency is untouched.
    expect(result).toBeUndefined();
    await vi.waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(1));

    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe("https://api.telegram.org/botdummy-bot-token/sendMessage");
    expect(init.method).toBe("POST");
    expect(init.headers).toEqual({ "Content-Type": "application/json" });
    expect(init.signal).toBeInstanceOf(AbortSignal);

    const body = JSON.parse(init.body);
    expect(body.chat_id).toBe("123456789");
    expect(body.disable_web_page_preview).toBe(true);
    expect(body.text).toContain("📅 New booking — 15 Min Meeting");
    expect(body.text).toContain("/booking/uid-1");
    expect(logError).not.toHaveBeenCalled();
  });

  it("bounds the send with a 5s abort timeout", async () => {
    const timeoutSpy = vi.spyOn(AbortSignal, "timeout");

    notifyOwnerOfBooking("created", makePayload());
    await vi.waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(1));

    expect(timeoutSpy).toHaveBeenCalledWith(5000);
  });

  it.each([
    ["both missing", undefined, undefined],
    ["token missing", undefined, "123456789"],
    ["chat id missing", "dummy-bot-token", undefined],
    ["chat id empty", "dummy-bot-token", ""],
  ])("silently skips when env is missing (%s) without touching the network", (_case, token, chatId) => {
    if (token === undefined) delete process.env.TG_BOT_TOKEN;
    else process.env.TG_BOT_TOKEN = token;
    if (chatId === undefined) delete process.env.TG_OWNER_CHAT_ID;
    else process.env.TG_OWNER_CHAT_ID = chatId;

    const result = notifyOwnerOfBooking("created", makePayload());

    expect(result).toBeUndefined();
    expect(fetchMock).not.toHaveBeenCalled();
    expect(logDebug).toHaveBeenCalled();
  });

  it("swallows and logs fetch rejections without throwing", async () => {
    fetchMock.mockRejectedValue(new Error("network down"));

    expect(() => notifyOwnerOfBooking("created", makePayload())).not.toThrow();
    await vi.waitFor(() => expect(logError).toHaveBeenCalledTimes(1));

    expect(logError).toHaveBeenCalledWith(
      "Telegram booking notify failed",
      expect.objectContaining({ bookingUid: "uid-1", errorName: "Error" })
    );
  });

  it("swallows and logs non-2xx Telegram responses without throwing", async () => {
    fetchMock.mockResolvedValue({ ok: false, status: 429 });

    expect(() => notifyOwnerOfBooking("created", makePayload())).not.toThrow();
    await vi.waitFor(() => expect(logError).toHaveBeenCalledTimes(1));

    expect(logError).toHaveBeenCalledWith("Telegram booking notify failed: HTTP 429", {
      bookingUid: "uid-1",
    });
  });

  it("never logs the bot token or invitee PII", async () => {
    fetchMock.mockRejectedValue(new Error("network down"));

    notifyOwnerOfBooking("created", makePayload());
    await vi.waitFor(() => expect(logError).toHaveBeenCalled());

    const logged = JSON.stringify(logError.mock.calls);
    expect(logged).not.toContain("dummy-bot-token");
    expect(logged).not.toContain("alice@example.com");
    expect(logged).not.toContain("Alice Example");
  });
});
