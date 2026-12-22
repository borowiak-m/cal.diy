---
name: gortex-bookings-lib-25-dirs
description: "Work in the bookings/lib +25 dirs area — 341 symbols across 32 files (61% cohesion)"
---

# bookings/lib +25 dirs

341 symbols | 32 files | 61% cohesion

## When to Use

Use this skill when working on files in:
- `apps/api/v2/src/lib/repositories/prisma-booking-attendee.repository.ts`
- `apps/docs/content/apps/daily.mdx`
- `apps/web/app/api/cron/revolut-reconcile/route.ts`
- `apps/web/components/apps/exchangecalendar/Setup.tsx`
- `apps/web/modules/onboarding/hooks/useSubmitPersonalOnboarding.ts`
- `apps/web/modules/videos/views/videos-single-view.tsx`
- `external-call::stdlib:@daily-co/daily-js`
- `packages/app-store/exchange2016calendar/lib/CalendarService.ts`
- `packages/app-store/exchangecalendar/enums.ts`
- `packages/app-store/feishucalendar/lib/CalendarService.ts`
- `packages/app-store/paypal/api/webhook.ts`
- `packages/app-store/revolutpayment/__tests__/signature.test.ts`
- `packages/app-store/revolutpayment/api/reconcile.ts`
- `packages/app-store/revolutpayment/lib/PaymentService.ts`
- `packages/app-store/revolutpayment/lib/revolutClient.ts`
- `packages/app-store/zohocrm/lib/CrmService.ts`
- `packages/features/booking-audit/di/BookingAuditTaskConsumer.container.ts`
- `packages/features/bookingReference/repositories/BookingReferenceRepository.ts`
- `packages/features/bookingReference/repositories/IBookingReferenceRepository.ts`
- `packages/features/bookings/lib/cancellationReason.ts`
- `packages/features/bookings/lib/dto/BookingCancel.d.ts`
- `packages/features/bookings/lib/dto/IBookingAttendeeRepository.ts`
- `packages/features/bookings/lib/getBookingToDelete.ts`
- `packages/features/bookings/lib/handleCancelBooking.ts`
- `packages/features/bookings/lib/handleCancelBooking/types.ts`
- `packages/features/bookings/lib/handleNewBooking/ensureAvailableUsers.ts`
- `packages/features/bookings/lib/interfaces/IBookingCancelService.ts`
- `packages/features/tasker/tasks/bookingAudit.ts`
- `packages/features/webhooks/lib/tasker/trigger/deliver-webhook.ts`
- `packages/lib/domainManager/deploymentServices/vercel.ts`
- `packages/lib/piiFreeData.ts`
- `packages/lib/triggerDevLogger.ts`

## Key Files

| File | Symbols |
|------|---------|
| `apps/api/v2/src/lib/repositories/prisma-booking-attendee.repository.ts` | constructor, dbWrite, PrismaBookingAttendeeRepository |
| `apps/docs/content/apps/daily.mdx` | Daily |
| `apps/web/app/api/cron/revolut-reconcile/route.ts` | status, handler, request, body |
| `apps/web/components/apps/exchangecalendar/Setup.tsx` | IFormData |
| `apps/web/modules/onboarding/hooks/useSubmitPersonalOnboarding.ts` | mutation.onError, error |
| `apps/web/modules/videos/views/videos-single-view.tsx` | showRecordingButton, hideLoginModal, enableAutomaticTranscription, daily, hasTeamPlan, ... |
| `external-call::stdlib:@daily-co/daily-js` | @daily-co/daily-js |
| `packages/app-store/exchange2016calendar/lib/CalendarService.ts` | reason, ExchangeCalendarService, getExchangeService, getAvailability, exch1, ... |
| `packages/app-store/exchangecalendar/enums.ts` | STANDARD, Exchange2016, Exchange2010, Exchange2015, ExchangeAuthentication, ... |
| `packages/app-store/feishucalendar/lib/CalendarService.ts` | updateEvent, mainHostDestinationCalendar, uid, eventId, error, ... |
| `packages/app-store/paypal/api/webhook.ts` | parsedPayload, handler, bodyRaw, bodyAsString, headers, ... |
| `packages/app-store/revolutpayment/__tests__/signature.test.ts` | timestamp, key, payload, sign |
| `packages/app-store/revolutpayment/api/reconcile.ts` | userId, reconcileRevolutPayments, eligibleFromWhere, page, ageFloor, ... |
| `packages/app-store/revolutpayment/lib/PaymentService.ts` | paymentId, data, update |
| `packages/app-store/revolutpayment/lib/revolutClient.ts` | getRevolutOrder, credentials, orderId |
| `packages/app-store/zohocrm/lib/CrmService.ts` | zohoCrmTokenInfo, formData, ZohoToken, credentialKey, refreshAccessToken, ... |
| `packages/features/booking-audit/di/BookingAuditTaskConsumer.container.ts` | getBookingAuditTaskConsumer |
| `packages/features/bookingReference/repositories/BookingReferenceRepository.ts` | bookingId, prismaClient, constructor, deps, updateManyByBookingId, ... |
| `packages/features/bookingReference/repositories/IBookingReferenceRepository.ts` | updateManyByBookingId, IBookingReferenceRepository |
| `packages/features/bookings/lib/cancellationReason.ts` | setting, requirement, isHost, isCancellationReasonRequired |
| `packages/features/bookings/lib/dto/BookingCancel.d.ts` | CancelRegularBookingData, HandleCancelBookingResponse, CancelBookingMeta |
| `packages/features/bookings/lib/dto/IBookingAttendeeRepository.ts` | deleteManyByBookingId |
| `packages/features/bookings/lib/getBookingToDelete.ts` | id, getBookingToDelete, BookingToDelete, uid |
| `packages/features/bookings/lib/handleCancelBooking.ts` | isCancellationUserHost, bookingToDelete, webhooks, userId, userRepository, ... |
| `packages/features/bookings/lib/handleCancelBooking/types.ts` | CustomRequest, AppRouterRequest |
| `packages/features/bookings/lib/handleNewBooking/ensureAvailableUsers.ts` | dateRangeForBooking, restrictionAvailability, availableUsers, restrictionRanges, loggerWithEventDetails, ... |
| `packages/features/bookings/lib/interfaces/IBookingCancelService.ts` | cancelBooking, IBookingCancelService |
| `packages/features/tasker/tasks/bookingAudit.ts` | error, taskId, bookingAudit, parsedPayload, errorMsg, ... |
| `packages/features/webhooks/lib/tasker/trigger/deliver-webhook.ts` | taskId, payload, getWebhookTaskConsumer, error, deliverWebhook.run, ... |
| `packages/lib/domainManager/deploymentServices/vercel.ts` | errorMessage, handleDomainDeletionError, errorMessage, error |
| `packages/lib/piiFreeData.ts` | user, getPiiFreeUser |
| `packages/lib/triggerDevLogger.ts` | error, args |

## Connected Communities

- **packages/lib +30 dirs · safeStringify** (18 cross-edges)
- **packages/lib +68 dirs** (15 cross-edges)
- **packages/lib +191 dirs** (13 cross-edges)
- **lib/handleNewBooking +47 dirs** (8 cross-edges)
- **packages/lib +137 dirs** (6 cross-edges)
- **bookings/components +28 dirs** (4 cross-edges)
- **components/locations +29 dirs** (4 cross-edges)
- **atoms/hooks +32 dirs** (4 cross-edges)
- **bookings/lib +14 dirs** (3 cross-edges)
- **lib/payment +12 dirs · GetAccountRecordsForRRSkip** (3 cross-edges)
- **_utils/oauth +18 dirs** (2 cross-edges)
- **lib/payment +12 dirs · Payment** (2 cross-edges)
- **giphy/api +30 dirs** (2 cross-edges)
- **lib/handleNewBooking +25 dirs** (2 cross-edges)
- **src/templates +18 dirs** (2 cross-edges)
- **packages/lib +5 dirs · warn** (2 cross-edges)
- **packages/lib +33 dirs** (2 cross-edges)
- **features/tasker +2 dirs · editHandler** (2 cross-edges)
- **signup/utils +26 dirs** (1 cross-edges)
- **embed-core/src +23 dirs** (1 cross-edges)
- **revolutpayment/api** (1 cross-edges)
- **lib/service +15 dirs** (1 cross-edges)
- **components/dialog +48 dirs** (1 cross-edges)
- **packages/lib +30 dirs · add** (1 cross-edges)
- **app-store +3 dirs · cancelAttendeeSeat** (1 cross-edges)
- **webhooks/lib +1 dirs** (1 cross-edges)
- **packages/lib +5 dirs · callbacks.signIn** (1 cross-edges)
- **bookings/repositories +3 dirs · update** (1 cross-edges)
- **hitpay/lib +3 dirs** (1 cross-edges)
- **sms/attendee +20 dirs** (1 cross-edges)
- **watchlist/operations +22 dirs** (1 cross-edges)
- **app-store +5 dirs** (1 cross-edges)
- **bookings/components +105 dirs** (1 cross-edges)
- **intervalLimits +3 dirs** (1 cross-edges)
- **packages/lib +1 dirs · Office365CalendarService** (1 cross-edges)
- **app-store/feishucalendar** (1 cross-edges)

## How to Explore

```
analyze(operation:"communities", id:"community-1704")
explore(operation:"context", task:"understand bookings/lib +25 dirs", format:"gcx")
```

_`format: "gcx"` returns the [GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27% fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or the Go `github.com/gortexhq/gcx-go` package decode either._
