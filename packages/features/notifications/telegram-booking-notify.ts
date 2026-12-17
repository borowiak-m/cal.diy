import process from "node:process";
import type { EventPayloadType } from "@calcom/features/webhooks/lib/sendPayload";
import { WEBAPP_URL } from "@calcom/lib/constants";
import logger from "@calcom/lib/logger";

const log = logger.getSubLogger({ prefix: ["tg-booking-notify"] });

const TELEGRAM_MAX_MESSAGE_LENGTH = 4096;
const SEND_TIMEOUT_MS = 5000;

export type BookingNotifyEvent = "created" | "rescheduled" | "requested" | "confirmed";

const EVENT_HEADER: Record<BookingNotifyEvent, string> = {
  created: "📅 New booking",
  rescheduled: "🔁 Rescheduled",
  requested: "⚠️ Booking request",
  confirmed: "✅ Confirmed",
};

const dateTimeFormat = (timeZone: string) =>
  new Intl.DateTimeFormat("en-GB", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
    timeZone,
  });

const timeFormat = (timeZone: string) =>
  new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", hourCycle: "h23", timeZone });

function formatMoment(iso: string | undefined, timeZone: string, fallback: "date-time" | "time"): string {
  if (!iso) return "?";
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  try {
    return (fallback === "time" ? timeFormat(timeZone) : dateTimeFormat(timeZone)).format(date);
  } catch {
    // Invalid timezone in the payload — show the raw instant rather than throw.
    return iso;
  }
}

const dayKeyFormat = (timeZone: string) =>
  new Intl.DateTimeFormat("en-CA", { year: "numeric", month: "2-digit", day: "2-digit", timeZone });

function sameCalendarDay(a: Date, b: Date, timeZone: string): boolean {
  try {
    return dayKeyFormat(timeZone).format(a) === dayKeyFormat(timeZone).format(b);
  } catch {
    return false;
  }
}

function truncate(value: string, max: number): string {
  return value.length > max ? `${value.slice(0, max - 1)}…` : value;
}

export function buildBookingTelegramMessage(event: BookingNotifyEvent, evt: EventPayloadType): string {
  const organizerTz = evt.organizer?.timeZone || "UTC";
  const attendee = evt.attendees?.[0];
  const title = truncate(evt.eventTitle || evt.title || "Event", 200);

  const lines: string[] = [`${EVENT_HEADER[event]} — ${title}`];

  const name = truncate(attendee?.name?.trim() || "Unknown attendee", 120);
  const email = attendee?.email?.trim();
  lines.push(email ? `👤 ${name} · ${truncate(email, 200)}` : `👤 ${name}`);

  const start = new Date(evt.startTime);
  const end = new Date(evt.endTime);
  const startText = formatMoment(evt.startTime, organizerTz, "date-time");
  const endText =
    !Number.isNaN(start.getTime()) && !Number.isNaN(end.getTime()) && sameCalendarDay(start, end, organizerTz)
      ? formatMoment(evt.endTime, organizerTz, "time")
      : formatMoment(evt.endTime, organizerTz, "date-time");
  lines.push(`🕟 ${startText}–${endText} (${organizerTz})`);

  if (event === "rescheduled" && evt.rescheduleStartTime) {
    lines.push(`was: ${formatMoment(evt.rescheduleStartTime, organizerTz, "date-time")}`);
  }
  if (attendee?.timeZone) {
    lines.push(`invitee tz: ${attendee.timeZone}`);
  }
  if (evt.location) {
    lines.push(`📍 ${truncate(evt.location, 300)}`);
  }
  if (evt.uid) {
    lines.push(`🔗 ${WEBAPP_URL}/booking/${evt.uid}`);
  }

  const text = lines.join("\n");
  return text.length > TELEGRAM_MAX_MESSAGE_LENGTH
    ? `${text.slice(0, TELEGRAM_MAX_MESSAGE_LENGTH - 1)}…`
    : text;
}

/**
 * Fire-and-forget owner notification. Never throws and is never awaited by
 * callers, so booking latency and success are unaffected (spec: issue #15 §6).
 */
export function notifyOwnerOfBooking(event: BookingNotifyEvent, evt: EventPayloadType): void {
  const token = process.env.TG_BOT_TOKEN;
  const chatId = process.env.TG_OWNER_CHAT_ID;
  if (!token || !chatId) {
    log.debug("TG_BOT_TOKEN/TG_OWNER_CHAT_ID not set — skipping booking notification");
    return;
  }

  const send = async () => {
    const text = buildBookingTelegramMessage(event, evt);
    const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: chatId, text, disable_web_page_preview: true }),
      signal: AbortSignal.timeout(SEND_TIMEOUT_MS),
    });
    if (!response.ok) {
      log.error(`Telegram booking notify failed: HTTP ${response.status}`, { bookingUid: evt.uid ?? null });
    }
  };

  void send().catch((error: unknown) => {
    // Metadata only: error strings are untrusted (some fetch errors echo the
    // request URL, which embeds the bot token) and the message text has PII.
    log.error("Telegram booking notify failed", {
      bookingUid: evt.uid ?? null,
      errorName: error instanceof Error ? error.name : typeof error,
    });
  });
}
