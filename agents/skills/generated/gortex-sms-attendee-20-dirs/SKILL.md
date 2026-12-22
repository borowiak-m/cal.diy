---
name: gortex-sms-attendee-20-dirs
description: "Work in the sms/attendee +20 dirs area — 351 symbols across 33 files (74% cohesion)"
---

# sms/attendee +20 dirs

351 symbols | 33 files | 74% cohesion

## When to Use

Use this skill when working on files in:
- `apps/api/v2/src/platform/bookings/2024-08-13/services/booking-location-calendar-sync.service.ts`
- `apps/web/components/schemas/EventReservationSchema.tsx`
- `apps/web/modules/calendars/weeklyview/components/event/Event.tsx`
- `packages/app-store/hubspot/lib/CrmService.test.ts`
- `packages/emails/email-manager.test.ts`
- `packages/emails/email-manager.ts`
- `packages/emails/email-types.ts`
- `packages/emails/lib/generateIcsString.ts`
- `packages/emails/templates/attendee-daily-video-download-recording-email.ts`
- `packages/emails/templates/attendee-daily-video-download-transcript-email.ts`
- `packages/emails/templates/attendee-scheduled-email.ts`
- `packages/features/CalendarEventBuilder.test.ts`
- `packages/features/bookings/lib/BookingEmailSmsHandler.ts`
- `packages/features/calendars/weeklyview/types/events.ts`
- `packages/features/webhooks/lib/dto/types.ts`
- `packages/features/webhooks/lib/service/__tests__/fixtures.ts`
- `packages/lib/formatCalendarEvent.ts`
- `packages/lib/server/service/__tests__/BookingWebhookFactory.test.ts`
- `packages/prisma/zod-utils.ts`
- `packages/sms/attendee/awaiting-payment-sms.ts`
- `packages/sms/attendee/cancelled-seat-sms.ts`
- `packages/sms/attendee/event-cancelled-sms.ts`
- `packages/sms/attendee/event-declined-sms.ts`
- `packages/sms/attendee/event-location-changed-sms.ts`
- `packages/sms/attendee/event-request-sms.ts`
- `packages/sms/attendee/event-request-to-reschedule-sms.ts`
- `packages/sms/attendee/event-rescheduled-sms.ts`
- `packages/sms/attendee/event-scheduled-sms.ts`
- `packages/sms/sms-manager.ts`
- `packages/sms/test/sms-manager.test.ts`
- `packages/testing/src/lib/bookingScenario/MockPaymentService.ts`
- `packages/testing/src/setupVitest.ts`
- `packages/types/Calendar.d.ts`

## Key Files

| File | Symbols |
|------|---------|
| `apps/api/v2/src/platform/bookings/2024-08-13/services/booking-location-calendar-sync.service.ts` | newLocation, evt, bookingUid, error, sendLocationChangeNotifications, ... |
| `apps/web/components/schemas/EventReservationSchema.tsx` | EventReservationSchema, reservationStatus |
| `apps/web/modules/calendars/weeklyview/components/event/Event.tsx` | EventProps |
| `packages/app-store/hubspot/lib/CrmService.test.ts` | overrides, createMockEvent |
| `packages/emails/email-manager.test.ts` | createMockCalendarEvent, createMockPerson, email, attendees, options, ... |
| `packages/emails/email-manager.ts` | isAttendee, teamMember, eventTypeMetadata, attendee, isTeamMember, ... |
| `packages/emails/email-types.ts` | EmailType, AWAITING_PAYMENT, NEW_EVENT, RESCHEDULE_REQUEST, RESCHEDULED, ... |
| `packages/emails/lib/generateIcsString.ts` | ICSCalendarEvent |
| `packages/emails/templates/attendee-daily-video-download-recording-email.ts` | attendee, calEvent, downloadLink, constructor |
| `packages/emails/templates/attendee-daily-video-download-transcript-email.ts` | attendee, transcriptDownloadLinks, constructor, calEvent |
| `packages/emails/templates/attendee-scheduled-email.ts` | attendee, constructor, showAttendees, calEvent, shouldShowAttendees |
| `packages/features/CalendarEventBuilder.test.ts` | createBuilder, overrides |
| `packages/features/bookings/lib/BookingEmailSmsHandler.ts` | RequestedEmailAndSmsPayload, EmailAndSmsPayload |
| `packages/features/calendars/weeklyview/types/events.ts` | CalendarEvent |
| `packages/features/webhooks/lib/dto/types.ts` | UTCOffset, WithUTCOffsetType |
| `packages/features/webhooks/lib/service/__tests__/fixtures.ts` | createTestCalendarEvent |
| `packages/lib/formatCalendarEvent.ts` | calEvent, formatCalEvent, clonedEvent, attendees, organizer |
| `packages/lib/server/service/__tests__/BookingWebhookFactory.test.ts` | overrides, createTestOrganizer, overrides, createTestAttendee |
| `packages/prisma/zod-utils.ts` | EventTypeMetadata |
| `packages/sms/attendee/awaiting-payment-sms.ts` | constructor, t, AwaitingPaymentSMS, messageText, urlText, ... |
| `packages/sms/attendee/cancelled-seat-sms.ts` | calEvent, getMessage, attendee, CancelledSeatSMS, constructor, ... |
| `packages/sms/attendee/event-cancelled-sms.ts` | t, constructor, EventCancelledSMS, bookingUrl, getMessage, ... |
| `packages/sms/attendee/event-declined-sms.ts` | constructor, attendee, EventDeclinedSMS, getMessage, t, ... |
| `packages/sms/attendee/event-location-changed-sms.ts` | calEvent, bookingUrl, urlText, attendee, constructor, ... |
| `packages/sms/attendee/event-request-sms.ts` | constructor, calEvent, EventRequestSMS, messageText, urlText, ... |
| `packages/sms/attendee/event-request-to-reschedule-sms.ts` | requestRescheduleSubtitle, messageText, attendee, bookingUrl, calEvent, ... |
| `packages/sms/attendee/event-rescheduled-sms.ts` | messageText, getMessage, eventTypeHasBeenRescheduledOnTimeDateText, bookerUrlText, attendee, ... |
| `packages/sms/attendee/event-scheduled-sms.ts` | calEvent, t, confirmationText, constructor, urlText, ... |
| `packages/sms/sms-manager.ts` | getFormattedDate, smsToSend, constructor, isPhoneOnlyBooking, organizerUserId, ... |
| `packages/sms/test/sms-manager.test.ts` | TestSMSManager, TestAttendee, getMessage, TestCalEvent, attendee |
| `packages/testing/src/lib/bookingScenario/MockPaymentService.ts` | afterPayment, createPaymentLink, paymentData, _booking, event |
| `packages/testing/src/setupVitest.ts` | sendAwaitingPaymentEmailAndSMS, afterPayment, _booking, event, paymentData |
| `packages/types/Calendar.d.ts` | Person |

## Connected Communities

- **packages/lib +68 dirs** (46 cross-edges)
- **packages/lib +191 dirs** (28 cross-edges)
- **src/templates +18 dirs** (2 cross-edges)
- **users/validators +43 dirs** (2 cross-edges)
- **. +5 dirs · getEventName** (2 cross-edges)
- **. +13 dirs** (1 cross-edges)
- **bookings/lib +25 dirs** (1 cross-edges)
- **packages/lib +35 dirs** (1 cross-edges)
- **emails/templates +21 dirs** (1 cross-edges)
- **blocklist/components +22 dirs** (1 cross-edges)
- **packages/lib +30 dirs · safeStringify** (1 cross-edges)
- **_utils/oauth +18 dirs** (1 cross-edges)
- **. +39 dirs** (1 cross-edges)
- **packages/lib +5 dirs · callbacks.signIn** (1 cross-edges)

## How to Explore

```
analyze(operation:"communities", id:"community-1031")
explore(operation:"context", task:"understand sms/attendee +20 dirs", format:"gcx")
```

_`format: "gcx"` returns the [GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27% fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or the Go `github.com/gortexhq/gcx-go` package decode either._
