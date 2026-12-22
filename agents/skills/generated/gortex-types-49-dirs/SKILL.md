---
name: gortex-types-49-dirs
description: "Work in the types +49 dirs area — 375 symbols across 54 files (73% cohesion)"
---

# types +49 dirs

375 symbols | 54 files | 73% cohesion

## When to Use

Use this skill when working on files in:
- ``
- `apps/api/v2/src/modules/auth/guards/or-guard/or.guard.ts`
- `apps/api/v2/src/platform/calendars/outputs/connected-calendars.output.ts`
- `apps/api/v2/src/vercel-webhook.controller.e2e-spec.ts`
- `apps/web/app/WithAppDirSsr.tsx`
- `apps/web/app/api/auth/oauth/token/__tests__/route.test.ts`
- `apps/web/app/api/verify-booking-token/__tests__/route.test.ts`
- `apps/web/components/booking/BookingListItem.tsx`
- `apps/web/proxy.test.ts`
- `packages/app-store/alby/lib/PaymentService.ts`
- `packages/app-store/basecamp3/lib/CalendarService.ts`
- `packages/app-store/btcpayserver/lib/PaymentService.ts`
- `packages/app-store/dailyvideo/lib/VideoApiAdapter.ts`
- `packages/app-store/exchange2013calendar/lib/CalendarService.ts`
- `packages/app-store/feishucalendar/common.ts`
- `packages/app-store/feishucalendar/lib/CalendarService.ts`
- `packages/app-store/hitpay/lib/PaymentService.ts`
- `packages/app-store/ics-feedcalendar/lib/CalendarService.ts`
- `packages/app-store/jelly/lib/VideoApiAdapter.ts`
- `packages/app-store/jitsivideo/lib/VideoApiAdapter.ts`
- `packages/app-store/larkcalendar/common.ts`
- `packages/app-store/larkcalendar/lib/CalendarService.ts`
- `packages/app-store/lyra/lib/VideoApiAdapter.ts`
- `packages/app-store/mock-payment-app/lib/PaymentService.ts`
- `packages/app-store/nextcloudtalk/lib/VideoApiAdapter.ts`
- `packages/app-store/office365calendar/lib/CalendarService.ts`
- `packages/app-store/office365video/lib/VideoApiAdapter.ts`
- `packages/app-store/paypal/lib/PaymentService.ts`
- `packages/app-store/pipedrive-crm/lib/CrmService.ts`
- `packages/app-store/sendgrid/lib/CalendarService.ts`
- `packages/app-store/shimmervideo/lib/VideoApiAdapter.ts`
- `packages/app-store/sylapsvideo/lib/VideoApiAdapter.ts`
- `packages/app-store/tandemvideo/lib/VideoApiAdapter.ts`
- `packages/app-store/zoho-bigin/lib/CrmService.ts`
- `packages/app-store/zohocalendar/lib/CalendarService.ts`
- `packages/features/auth/__mocks__/getServerSession.mocks.ts`
- `packages/features/auth/lib/next-auth-options.test.ts`
- `packages/features/auth/signup/handlers/__tests__/mocks/next.mocks.ts`
- `packages/features/calendar-subscription/lib/cache/CalendarCacheWrapper.ts`
- `packages/features/calendar-subscription/lib/cache/__tests__/CalendarCacheWrapper.test.ts`
- `packages/features/calendar-subscription/lib/telemetry/CalendarTelemetryWrapper.ts`
- `packages/features/calendar-subscription/lib/telemetry/__tests__/CalendarTelemetryWrapper.test.ts`
- `packages/features/calendars/components/DestinationCalendarSelector.tsx`
- `packages/features/tasker/tasks/crm/__tests__/createCRMEvent.test.ts`
- `packages/features/watchlist/lib/telemetry/no-op-span.ts`
- `packages/lib/CalendarService.test.ts`
- `packages/lib/CalendarService.ts`
- `packages/platform/libraries/app-store.ts`
- `packages/testing/src/lib/bookingScenario/bookingScenario.ts`
- `packages/testing/src/setupVitest.ts`
- `packages/types/Calendar.d.ts`
- `packages/types/EventManager.d.ts`
- `packages/types/VideoApiAdapter.d.ts`
- `packages/types/utils.d.ts`

## Key Files

| File | Symbols |
|------|---------|
| `` | resolve |
| `apps/api/v2/src/modules/auth/guards/or-guard/or.guard.ts` | lastError, Guard, guardInstance, canActivate, error, ... |
| `apps/api/v2/src/platform/calendars/outputs/connected-calendars.output.ts` | credentialId, email, externalId, primary, integration, ... |
| `apps/api/v2/src/vercel-webhook.controller.e2e-spec.ts` | text, text |
| `apps/web/app/WithAppDirSsr.tsx` | getServerSideProps, withAppDirSsr, T |
| `apps/web/app/api/auth/oauth/token/__tests__/route.test.ts` | handler, defaultResponderForAppDir |
| `apps/web/app/api/verify-booking-token/__tests__/route.test.ts` | urlObj, method, url, createMockRequest, headers, ... |
| `apps/web/components/booking/BookingListItem.tsx` | ParsedBooking, TeamEventBooking, TeamEvent |
| `apps/web/proxy.test.ts` | createEdgeConfigMock, config |
| `packages/app-store/alby/lib/PaymentService.ts` | deletePayment, _paymentId |
| `packages/app-store/basecamp3/lib/CalendarService.ts` | auth, configureToken, timeZone, event, BasecampCalendarService, ... |
| `packages/app-store/btcpayserver/lib/PaymentService.ts` | deletePayment, _paymentId |
| `packages/app-store/dailyvideo/lib/VideoApiAdapter.ts` | getAvailability |
| `packages/app-store/exchange2013calendar/lib/CalendarService.ts` | ExchangeCalendarService, deleteEvent, log, exch1, event, ... |
| `packages/app-store/feishucalendar/common.ts` | isExpired, expiryDate |
| `packages/app-store/feishucalendar/lib/CalendarService.ts` | getToken |
| `packages/app-store/hitpay/lib/PaymentService.ts` | deletePayment, _paymentId |
| `packages/app-store/ics-feedcalendar/lib/CalendarService.ts` | deleteEvent, _event, _uid, _externalCalendarId, ICSFeedCalendarService, ... |
| `packages/app-store/jelly/lib/VideoApiAdapter.ts` | bookingRef, event, updateMeeting |
| `packages/app-store/jitsivideo/lib/VideoApiAdapter.ts` | deleteMeeting, bookingRef, updateMeeting, getAvailability |
| `packages/app-store/larkcalendar/common.ts` | expiryDate, isExpired |
| `packages/app-store/larkcalendar/lib/CalendarService.ts` | getToken |
| `packages/app-store/lyra/lib/VideoApiAdapter.ts` | _event, bookingRef, updateMeeting |
| `packages/app-store/mock-payment-app/lib/PaymentService.ts` | deletePayment, afterPayment |
| `packages/app-store/nextcloudtalk/lib/VideoApiAdapter.ts` | getAvailability, bookingRef, updateMeeting |
| `packages/app-store/office365calendar/lib/CalendarService.ts` | updateTokenObject, tokenObject |
| `packages/app-store/office365video/lib/VideoApiAdapter.ts` | getAvailability, deleteMeeting |
| `packages/app-store/paypal/lib/PaymentService.ts` | afterPayment, deletePayment |
| `packages/app-store/pipedrive-crm/lib/CrmService.ts` | apiDomain, _dateTo, _dateFrom, listCalendars, deleteEvent, ... |
| `packages/app-store/sendgrid/lib/CalendarService.ts` | _event, event, log, updateEvent, _uid, ... |
| `packages/app-store/shimmervideo/lib/VideoApiAdapter.ts` | getAvailability |
| `packages/app-store/sylapsvideo/lib/VideoApiAdapter.ts` | createMeeting, bookingRef, getAvailability, updateMeeting, meetingID, ... |
| `packages/app-store/tandemvideo/lib/VideoApiAdapter.ts` | getAvailability |
| `packages/app-store/zoho-bigin/lib/CrmService.ts` | getAvailability, listCalendars, _event, _dateTo, _selectedCalendars, ... |
| `packages/app-store/zohocalendar/lib/CalendarService.ts` | isExpired, getToken, isExpired |
| `packages/features/auth/__mocks__/getServerSession.mocks.ts` | createUserRepositoryMock |
| `packages/features/auth/lib/next-auth-options.test.ts` | json, json, json, json |
| `packages/features/auth/signup/handlers/__tests__/mocks/next.mocks.ts` | json |
| `packages/features/calendar-subscription/lib/cache/CalendarCacheWrapper.ts` | testDelegationCredentialSetup, deps, uid, fetchAvailabilityAndSetCache, externalCalendarId, ... |
| `packages/features/calendar-subscription/lib/cache/__tests__/CalendarCacheWrapper.test.ts` | createMockCalendar |
| `packages/features/calendar-subscription/lib/telemetry/CalendarTelemetryWrapper.ts` | event, params, CalendarTelemetryWrapper, deps, dateTo, ... |
| `packages/features/calendar-subscription/lib/telemetry/__tests__/CalendarTelemetryWrapper.test.ts` | originalCalendar, wrap |
| `packages/features/calendars/components/DestinationCalendarSelector.tsx` | ConnectedCalendar, CalendarWithPrimary |
| `packages/features/tasker/tasks/crm/__tests__/createCRMEvent.test.ts` | CRMManagerInterface |
| `packages/features/watchlist/lib/telemetry/no-op-span.ts` | _options, callback, noOpSpan |
| `packages/lib/CalendarService.test.ts` | createMockEvent, overrides |
| `packages/lib/CalendarService.ts` | FetchObjectsWithOptionalExpandOptionsType |
| `packages/platform/libraries/app-store.ts` | _args, DelegationCredentialRepository.findByIdIncludeSensitiveServiceAccountKey |
| `packages/testing/src/lib/bookingScenario/bookingScenario.ts` | createEvent, isGoogleMeetLocation, calEvent, credentialId, rest, ... |
| `packages/testing/src/setupVitest.ts` | updateEvent, deleteEvent, MockCrmService, getContacts, createEvent, ... |
| `packages/types/Calendar.d.ts` | GetAvailabilityParams, CalendarServiceEvent, CalendarEvent, AdditionalInfo, NewCalendarEventType, ... |
| `packages/types/EventManager.d.ts` | PartialReference |
| `packages/types/VideoApiAdapter.d.ts` | VideoCallData |
| `packages/types/utils.d.ts` | Ensure |

## Connected Communities

- **packages/lib +68 dirs** (9 cross-edges)
- **packages/lib +137 dirs** (7 cross-edges)
- **packages/lib +30 dirs · safeStringify** (5 cross-edges)
- **packages/lib +191 dirs** (4 cross-edges)
- **. +3 dirs · fetchWebexApi** (3 cross-edges)
- **atoms/hooks +32 dirs** (3 cross-edges)
- **components/locations +29 dirs** (3 cross-edges)
- **bookings/lib +25 dirs** (2 cross-edges)
- **. +39 dirs** (2 cross-edges)
- **lib/bookingScenario +5 dirs** (1 cross-edges)

## How to Explore

```
analyze(operation:"communities", id:"community-731")
explore(operation:"context", task:"understand types +49 dirs", format:"gcx")
```

_`format: "gcx"` returns the [GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27% fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or the Go `github.com/gortexhq/gcx-go` package decode either._
