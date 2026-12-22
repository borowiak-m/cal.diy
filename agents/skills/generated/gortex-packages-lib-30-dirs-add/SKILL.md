---
name: gortex-packages-lib-30-dirs-add
description: "Work in the packages/lib +30 dirs · add area — 409 symbols across 46 files (73% cohesion)"
---

# packages/lib +30 dirs · add

409 symbols | 46 files | 73% cohesion

## When to Use

Use this skill when working on files in:
- ``
- `apps/web/app/api/cron/selected-calendars/__tests__/cron.test.ts`
- `apps/web/lib/pages/document/_applyThemeForDocument.ts`
- `apps/web/lib/types/schedule.ts`
- `apps/web/modules/api-keys/api-keys/components/ApiKeyDialogForm.tsx`
- `apps/web/modules/availability/availability-view.tsx`
- `apps/web/modules/booking-audit/components/BookingHistory.tsx`
- `apps/web/modules/bookings/components/BookingCalendarContainer.tsx`
- `apps/web/modules/bookings/components/WeekPicker.tsx`
- `apps/web/modules/bookings/hooks/useNearestFutureBooking.ts`
- `apps/web/modules/schedules/components/date-override-list.test.tsx`
- `apps/web/modules/troubleshooter/components/LargeCalendar.tsx`
- `apps/web/modules/webhooks/components/WebhookListItem.tsx`
- `apps/web/modules/webhooks/components/WebhookTestDisclosure.tsx`
- `apps/web/modules/webhooks/views/webhook-edit-view.tsx`
- `apps/web/modules/webhooks/views/webhook-new-view.tsx`
- `apps/web/playwright/booking-limits.e2e.ts`
- `apps/web/playwright/duration-limits.e2e.ts`
- `packages/app-store/closecom/lib/CrmService.ts`
- `packages/app-store/hubspot/lib/CrmService.ts`
- `packages/app-store/revolutpayment/api/reconcile.ts`
- `packages/app-store/zoho-bigin/lib/CrmService.ts`
- `packages/dayjs/plugins/business-days-plugin.ts`
- `packages/embeds/embed-core/src/preview.ts`
- `packages/features/bookings/Booker/hooks/useLocalSet.tsx`
- `packages/features/bookings/lib/useCheckOverlapWithOverlay.test.ts`
- `packages/features/bookings/lib/useCheckOverlapWithOverlay.tsx`
- `packages/features/calendar-subscription/adapters/__tests__/GoogleCalendarSubscriptionAdapter.test.ts`
- `packages/features/calendars/weeklyview/state/store.ts`
- `packages/features/calendars/weeklyview/utils/index.ts`
- `packages/features/schedules/components/ScheduleComponent.tsx`
- `packages/features/schedules/hooks/useTimesForSchedule.ts`
- `packages/features/schedules/lib/date-ranges.test.ts`
- `packages/features/schedules/lib/date-ranges.ts`
- `packages/features/schedules/lib/slots.ts`
- `packages/lib/CloseCom.ts`
- `packages/lib/CloseComeUtils.ts`
- `packages/lib/jsonUtils.ts`
- `packages/lib/logger.server.ts`
- `packages/lib/redactSensitiveData.ts`
- `packages/lib/triggerDevLogger.ts`
- `packages/trpc/server/routers/viewer/slots/util.ts`
- `scripts/seed-huge-event-types.ts`
- `scripts/seed-performance-testing.ts`
- `scripts/seed-utils.ts`
- `scripts/seed.ts`

## Key Files

| File | Symbols |
|------|---------|
| `` | add, from |
| `apps/web/app/api/cron/selected-calendars/__tests__/cron.test.ts` | createCredential, createWorkspacePlatform, createOrg, createUser |
| `apps/web/lib/pages/document/_applyThemeForDocument.ts` | onReady, onReady, isBookingPage |
| `apps/web/lib/types/schedule.ts` | TimeRange, TravelSchedule |
| `apps/web/modules/api-keys/api-keys/components/ApiKeyDialogForm.tsx` | setSuccessfulNewApiKeyModal, setExpiryDate, setApiKey, successfulNewApiKeyModal, apiKey, ... |
| `apps/web/modules/availability/availability-view.tsx` | deleteMutation.onSettled |
| `apps/web/modules/booking-audit/components/BookingHistory.tsx` | logId, toggleExpand |
| `apps/web/modules/bookings/components/BookingCalendarContainer.tsx` | goToNextWeek |
| `apps/web/modules/bookings/components/WeekPicker.tsx` | weekStart, startMonth, weekEnd, handleDateChange, weekRange, ... |
| `apps/web/modules/bookings/hooks/useNearestFutureBooking.ts` | useNearestFutureBooking, afterDate, query, beforeDate |
| `apps/web/modules/schedules/components/date-override-list.test.tsx` | FormValues |
| `apps/web/modules/troubleshooter/components/LargeCalendar.tsx` | startDate, session, event, busyEvents, isTeamEvent, ... |
| `apps/web/modules/webhooks/components/WebhookListItem.tsx` | toggleWebhook.onError, deleteWebhook.onError |
| `apps/web/modules/webhooks/components/WebhookTestDisclosure.tsx` | payloadTemplate, subscriberUrl, webhookSecret, WebhookTestDisclosure, t, ... |
| `apps/web/modules/webhooks/views/webhook-edit-view.tsx` | error, editWebhookMutation.onError |
| `apps/web/modules/webhooks/views/webhook-new-view.tsx` | createWebhookMutation.onError, error |
| `apps/web/playwright/booking-limits.e2e.ts` | targetDay, incrementDate, unit, date, startOfNextMonth, ... |
| `apps/web/playwright/duration-limits.e2e.ts` | incrementDate, startOfNextMonth, daysToAdd, unit, targetDay, ... |
| `packages/app-store/closecom/lib/CrmService.ts` | getAppOptions |
| `packages/app-store/hubspot/lib/CrmService.ts` | handleAttendeeNoShow |
| `packages/app-store/revolutpayment/api/reconcile.ts` | secretMatches, provided, b, a, expected |
| `packages/app-store/zoho-bigin/lib/CrmService.ts` | getAppOptions |
| `packages/dayjs/plugins/business-days-plugin.ts` | BusinessDaysPluginOptions, dayjsClass, dayjsFactory, options, defaultWorkingWeekdays, ... |
| `packages/embeds/embed-core/src/preview.ts` | colorSchemeQuery, e, makePreviewPageUseSystemPreference, handleColorSchemeChange |
| `packages/features/bookings/Booker/hooks/useLocalSet.tsx` | addValue, value |
| `packages/features/bookings/lib/useCheckOverlapWithOverlay.test.ts` | start, checkSlot |
| `packages/features/bookings/lib/useCheckOverlapWithOverlay.tsx` | overlappingTitle, useCheckOverlapWithOverlay, isOverlapping, overlappingTimeEnd, overlappingTimeStart, ... |
| `packages/features/calendar-subscription/adapters/__tests__/GoogleCalendarSubscriptionAdapter.test.ts` | date, months, addMonthsFromNow |
| `packages/features/calendars/weeklyview/state/store.ts` | handleDateChange, payload |
| `packages/features/calendars/weeklyview/utils/index.ts` | timezone, getHoursToDisplay, dateTo, dateFrom, startDate, ... |
| `packages/features/schedules/components/ScheduleComponent.tsx` | endField, previousRangeStart, endOfDay, getDateSlotRange, startOfDay, ... |
| `packages/features/schedules/hooks/useTimesForSchedule.ts` | startTime, month, usePrefetch, monthAfterAddingExtraDaysColumnView, monthAfterAdding1Month, ... |
| `packages/features/schedules/lib/date-ranges.test.ts` | userOffset, end, startDate, count, createDateRanges, ... |
| `packages/features/schedules/lib/date-ranges.ts` | endTimeToKeyMap, newKey, adjustedTimezone, dateInTz, processWorkingHours, ... |
| `packages/features/schedules/lib/slots.ts` | slotBoundaries, intervalsWithDefinedStartTimes, buildSlotsWithDateRanges, correctedSlotStartTime, input, ... |
| `packages/lib/CloseCom.ts` | CloseComContactSearch, data, type.create, create, CloseComContactEmail, ... |
| `packages/lib/CloseComeUtils.ts` | leadInfo, getCloseComLeadId, searchLeadFromCalCom, createdLeadFromCalCom, closeCom, ... |
| `packages/lib/jsonUtils.ts` | e, jsonString, validJson, o |
| `packages/lib/logger.server.ts` | buffer, error, logObj, logString, overwrite.transportJSON |
| `packages/lib/redactSensitiveData.ts` | value, key, errorObj, replacer |
| `packages/lib/triggerDevLogger.ts` | args, log |
| `packages/trpc/server/routers/viewer/slots/util.ts` | firstDate, T, inputStartTime, formatter, availableDatesSet, ... |
| `scripts/seed-huge-event-types.ts` | numberOfEventTypes, eventTypes, getEventTypes, i, i, ... |
| `scripts/seed-performance-testing.ts` | _createManyDifferentUsersWithDifferentEventTypesAndBookings, i, random, createAUserWithManyBookings |
| `scripts/seed-utils.ts` | _password, checkUnpublishedTeam, userData, unpublishedTeam, team, ... |
| `scripts/seed.ts` | teamSlug, ownerForEvent, owner1AcmeUser, clientSecret, unpublishedTeam, ... |

## Entry Points

- `scripts/seed-performance-testing.ts::_createManyDifferentUsersWithDifferentEventTypesAndBookings`
- `scripts/seed.ts::main`
- `apps/web/modules/api-keys/api-keys/components/ApiKeyDialogForm.tsx::ApiKeyDialogForm`

## Connected Communities

- **packages/lib +191 dirs** (29 cross-edges)
- **packages/lib +68 dirs** (17 cross-edges)
- **users/validators +43 dirs** (5 cross-edges)
- **packages/lib +33 dirs** (5 cross-edges)
- **bookings/components +28 dirs** (5 cross-edges)
- **signup/utils +26 dirs** (4 cross-edges)
- **troubleshooter/components +2 dirs** (3 cross-edges)
- **bookings/components +42 dirs** (3 cross-edges)
- **packages/lib +5 dirs · callbacks.signIn** (3 cross-edges)
- **emails/templates +21 dirs** (3 cross-edges)
- **bookings/components +105 dirs** (3 cross-edges)
- **components/dialog +48 dirs** (2 cross-edges)
- **components/locations +29 dirs** (2 cross-edges)
- **lib/payment +12 dirs · GetAccountRecordsForRRSkip** (2 cross-edges)
- **server +23 dirs** (2 cross-edges)
- **Booker/utils +1 dirs · getPrefetchMonthCount** (1 cross-edges)
- **Booker/utils · isPrefetchNextMonthEnabled** (1 cross-edges)
- **embed-core/src +7 dirs** (1 cross-edges)
- **busyTimes/services +3 dirs** (1 cross-edges)
- **packages/lib +5 dirs · warn** (1 cross-edges)
- **components/OverlayCalendar +3 dirs** (1 cross-edges)
- **lib/handleNewBooking +25 dirs** (1 cross-edges)
- **web/playwright +24 dirs** (1 cross-edges)
- **packages/lib +137 dirs** (1 cross-edges)
- **app-store/_utils +3 dirs** (1 cross-edges)
- **embed-core/src +14 dirs** (1 cross-edges)

## How to Explore

```
analyze(operation:"communities", id:"community-2144")
explore(operation:"context", task:"understand packages/lib +30 dirs · add", format:"gcx")
relations(operation:"usages", target:{symbol:"scripts/seed-performance-testing.ts::_createManyDifferentUsersWithDifferentEventTypesAndBookings"}, format:"gcx")
```

_`format: "gcx"` returns the [GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27% fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or the Go `github.com/gortexhq/gcx-go` package decode either._
