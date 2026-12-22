---
name: gortex-bookings-components-28-dirs
description: "Work in the bookings/components +28 dirs area — 365 symbols across 47 files (72% cohesion)"
---

# bookings/components +28 dirs

365 symbols | 47 files | 72% cohesion

## When to Use

Use this skill when working on files in:
- `apps/web/app/api/cron/changeTimeZone/route.ts`
- `apps/web/lib/types/schedule.ts`
- `apps/web/modules/bookings/components/AvailableTimes.tsx`
- `apps/web/modules/bookings/components/AvailableTimesHeader.tsx`
- `apps/web/modules/bookings/components/DatePicker.tsx`
- `apps/web/modules/bookings/components/OutOfOfficeInSlots.tsx`
- `apps/web/modules/bookings/components/WeekPicker.tsx`
- `apps/web/modules/bookings/hooks/useCalendarNavigationCapabilities.ts`
- `apps/web/modules/bookings/hooks/useCurrentWeekStart.ts`
- `apps/web/modules/bookings/hooks/useNearestFutureBooking.ts`
- `apps/web/modules/bookings/hooks/useNearestPastBooking.ts`
- `apps/web/modules/calendars/weeklyview/components/blocking/BlockedList.tsx`
- `apps/web/modules/calendars/weeklyview/components/event/Empty.tsx`
- `apps/web/modules/calendars/weeklyview/components/event/EventList.tsx`
- `apps/web/modules/event-types/components/tabs/availability/EventAvailabilityTab.tsx`
- `apps/web/modules/settings/components/TimezoneChangeDialog.tsx`
- `apps/web/modules/settings/outOfOffice/OutOfOfficeEntriesList.tsx`
- `external-call::stdlib:@calcom/dayjs`
- `packages/dayjs/index.ts`
- `packages/features/availability/lib/detectEventTypeScheduleForUser.ts`
- `packages/features/availability/lib/getUserAvailability.ts`
- `packages/features/availability/lib/getUserAvailabilityIncludingBusyTimesFromLimits.test.ts`
- `packages/features/bookings/lib/conflictChecker/checkForConflicts.ts`
- `packages/features/bookings/lib/handleNewBooking/createBooking.ts`
- `packages/features/bookings/lib/handleNewBooking/ensureAvailableUsers.ts`
- `packages/features/bookings/repositories/BookingRepository.ts`
- `packages/features/busyTimes/lib/getBusyTimesFromLimits.ts`
- `packages/features/calendars/components/NoAvailabilityDialog.tsx`
- `packages/features/calendars/weeklyview/utils/index.test.ts`
- `packages/features/calendars/weeklyview/utils/index.ts`
- `packages/features/di/containers/BusyTimes.ts`
- `packages/features/ooo/repositories/PrismaOOORepository.ts`
- `packages/features/schedules/components/DateOverrideInputDialog.tsx`
- `packages/features/schedules/lib/date-ranges.ts`
- `packages/features/schedules/lib/slots.ts`
- `packages/features/slots/handleNotificationWhenNoSlots.ts`
- `packages/lib/CalendarService.ts`
- `packages/lib/availability.ts`
- `packages/lib/dayjs/index.ts`
- `packages/lib/intervalLimits/isBookingLimits.ts`
- `packages/lib/intervalLimits/utils.ts`
- `packages/lib/intervalLimits/utils/getPeriodStartDatesBetween.ts`
- `packages/lib/isOutOfBounds.tsx`
- `packages/lib/schedules/transformers/for-atom.ts`
- `packages/types/Calendar.d.ts`
- `packages/types/business-days-plugin.d.ts`
- `packages/types/utils.d.ts`

## Key Files

| File | Symbols |
|------|---------|
| `apps/web/app/api/cron/changeTimeZone/route.ts` | timeZonesChanged, schedulesToDelete, travelScheduleIdsToDelete, timeZone, endDateUTC, ... |
| `apps/web/lib/types/schedule.ts` | WorkingHours |
| `apps/web/modules/bookings/components/AvailableTimes.tsx` | IOOOSlotProps |
| `apps/web/modules/bookings/components/AvailableTimesHeader.tsx` | AvailableTimesHeaderProps |
| `apps/web/modules/bookings/components/DatePicker.tsx` | onMonthChange, date |
| `apps/web/modules/bookings/components/OutOfOfficeInSlots.tsx` | IOutOfOfficeInSlotsProps |
| `apps/web/modules/bookings/components/WeekPicker.tsx` | WeekPickerProps |
| `apps/web/modules/bookings/hooks/useCalendarNavigationCapabilities.ts` | UseCalendarNavigationCapabilitiesProps |
| `apps/web/modules/bookings/hooks/useCurrentWeekStart.ts` | weekStartParser.serialize, value |
| `apps/web/modules/bookings/hooks/useNearestFutureBooking.ts` | UseNearestFutureBookingProps |
| `apps/web/modules/bookings/hooks/useNearestPastBooking.ts` | UseNearestPastBookingProps |
| `apps/web/modules/calendars/weeklyview/components/blocking/BlockedList.tsx` | BlockedDayProps, Props |
| `apps/web/modules/calendars/weeklyview/components/event/Empty.tsx` | CellProps |
| `apps/web/modules/calendars/weeklyview/components/event/EventList.tsx` | Props |
| `apps/web/modules/event-types/components/tabs/availability/EventAvailabilityTab.tsx` | date, hour12, format |
| `apps/web/modules/settings/components/TimezoneChangeDialog.tsx` | userSession, setShowDialog, user, useOpenTimezoneDialog, showDialog, ... |
| `apps/web/modules/settings/outOfOffice/OutOfOfficeEntriesList.tsx` | item, cell |
| `external-call::stdlib:@calcom/dayjs` | @calcom/dayjs |
| `packages/dayjs/index.ts` | Dayjs |
| `packages/features/availability/lib/detectEventTypeScheduleForUser.ts` | fallbackTimezoneIfScheduleIsMissing, detectEventTypeScheduleForUser, isTimezoneSet, hostSchedule, userSchedule, ... |
| `packages/features/availability/lib/getUserAvailability.ts` | params, dayOfWeek, bookingLimits, IUserAvailabilityService, eventType, ... |
| `packages/features/availability/lib/getUserAvailabilityIncludingBusyTimesFromLimits.test.ts` | overrides, createMockEventType, createMockUser, overrides |
| `packages/features/bookings/lib/conflictChecker/checkForConflicts.ts` | busyTime, slotEnd, checkForConflicts, sortedBusyTimes, slotStart |
| `packages/features/bookings/lib/handleNewBooking/createBooking.ts` | eventTypeRel, reqBody, buildNewBookingData, uid, tracking, ... |
| `packages/features/bookings/lib/handleNewBooking/ensureAvailableUsers.ts` | DateRange |
| `packages/features/bookings/repositories/BookingRepository.ts` | findAcceptedBookingByEventTypeId |
| `packages/features/busyTimes/lib/getBusyTimesFromLimits.ts` | dateTo, limitManager, durationLimits, getBusyTimesFromDurationLimits, getBusyTimesFromTeamLimits, ... |
| `packages/features/calendars/components/NoAvailabilityDialog.tsx` | useNoFutureAvailability, periodDays, periodCountCalendarDays, browsingDate, periodEndDate, ... |
| `packages/features/calendars/weeklyview/utils/index.test.ts` | forDay, result, end, start, segment |
| `packages/features/calendars/weeklyview/utils/index.ts` | dayStart, endsAfterDayStarts, event, day, startsBeforeDayEnds, ... |
| `packages/features/di/containers/BusyTimes.ts` | getBusyTimesService |
| `packages/features/ooo/repositories/PrismaOOORepository.ts` | findUserOOODays |
| `packages/features/schedules/components/DateOverrideInputDialog.tsx` | t, setDatesUnavailable, DateOverrideForm, isLocaleReady, i18n, ... |
| `packages/features/schedules/lib/date-ranges.ts` | TravelSchedule |
| `packages/features/schedules/lib/slots.ts` | GetSlots, getSlots |
| `packages/features/slots/handleNotificationWhenNoSlots.ts` | EventDetails |
| `packages/lib/CalendarService.ts` | high, timezone, midOffset, lowOffset, preTransitionOffsetMs, ... |
| `packages/lib/availability.ts` | utcOffset, relativeTimeUnit, getWorkingHours, availability, workingHours |
| `packages/lib/dayjs/index.ts` | date, getUTCOffsetInDST, jan, date, jul, ... |
| `packages/lib/intervalLimits/isBookingLimits.ts` | parseBookingLimit, isBookingLimit, bookingLimit, obj, obj |
| `packages/lib/intervalLimits/utils.ts` | periodEnd, end, periodStartDay, timeZone, periodEndDay, ... |
| `packages/lib/intervalLimits/utils/getPeriodStartDatesBetween.ts` | dateFrom, period, timeZone, dates, endDate, ... |
| `packages/lib/isOutOfBounds.tsx` | startUtc, rollingEndDay, endUtc, currentTimeInBookerTz, startOfRangeStartDayInEventTz, ... |
| `packages/lib/schedules/transformers/for-atom.ts` | timeZone, transformDateOverridesForAtom, acc, schedule |
| `packages/types/Calendar.d.ts` | EventBusyDetails |
| `packages/types/business-days-plugin.d.ts` | Dayjs, BusinessDaysPlugin |
| `packages/types/utils.d.ts` | Optional |

## Entry Points

- `packages/features/schedules/components/DateOverrideInputDialog.tsx::DateOverrideForm`
- `apps/web/app/api/cron/changeTimeZone/route.ts::postHandler`

## Connected Communities

- **packages/lib +191 dirs** (32 cross-edges)
- **packages/lib +68 dirs** (15 cross-edges)
- **packages/lib +30 dirs · add** (12 cross-edges)
- **packages/lib +30 dirs · safeStringify** (6 cross-edges)
- **embed-core/src +14 dirs** (3 cross-edges)
- **users/validators +43 dirs** (3 cross-edges)
- **busyTimes/services +3 dirs** (2 cross-edges)
- **lib/handleNewBooking +47 dirs** (2 cross-edges)
- **bookings/Booker +4 dirs** (2 cross-edges)
- **intervalLimits +6 dirs** (2 cross-edges)
- **intervalLimits +3 dirs** (1 cross-edges)
- **bookings/components +105 dirs** (1 cross-edges)
- **emails/templates +21 dirs** (1 cross-edges)
- **components/dialog +48 dirs** (1 cross-edges)
- **atoms/controllers +10 dirs** (1 cross-edges)
- **src/templates +18 dirs** (1 cross-edges)
- **bookings/repositories +7 dirs** (1 cross-edges)
- **holidays +3 dirs** (1 cross-edges)
- **. +39 dirs** (1 cross-edges)
- **builders/CalendarEvent +14 dirs** (1 cross-edges)
- **packages/lib +5 dirs · warn** (1 cross-edges)
- **viewer/holidays +1 dirs** (1 cross-edges)
- **settings/my-account +1 dirs** (1 cross-edges)
- **lib/service +30 dirs** (1 cross-edges)
- **packages/lib +5 dirs · getAvailability** (1 cross-edges)
- **web +2 dirs** (1 cross-edges)

## How to Explore

```
analyze(operation:"communities", id:"community-866")
explore(operation:"context", task:"understand bookings/components +28 dirs", format:"gcx")
relations(operation:"usages", target:{symbol:"packages/features/schedules/components/DateOverrideInputDialog.tsx::DateOverrideForm"}, format:"gcx")
```

_`format: "gcx"` returns the [GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27% fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or the Go `github.com/gortexhq/gcx-go` package decode either._
