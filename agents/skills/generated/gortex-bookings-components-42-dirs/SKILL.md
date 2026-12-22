---
name: gortex-bookings-components-42-dirs
description: "Work in the bookings/components +42 dirs area — 834 symbols across 89 files (82% cohesion)"
---

# bookings/components +42 dirs

834 symbols | 89 files | 82% cohesion

## When to Use

Use this skill when working on files in:
- `apps/api/v2/src/modules/auth/oauth2/controllers/oauth2.controller.ts`
- `apps/web/modules/bookings/components/AvailableTimeSlots.tsx`
- `apps/web/modules/bookings/components/AvailableTimes.tsx`
- `apps/web/modules/bookings/components/BookEventForm/BookEventForm.tsx`
- `apps/web/modules/bookings/components/BookEventForm/BookFormAsModal.tsx`
- `apps/web/modules/bookings/components/Booker.test.tsx`
- `apps/web/modules/bookings/components/Booker.tsx`
- `apps/web/modules/bookings/components/DatePicker.tsx`
- `apps/web/modules/bookings/components/EventMeta.tsx`
- `apps/web/modules/bookings/components/HavingTroubleFindingTime.tsx`
- `apps/web/modules/bookings/components/LargeCalendar.tsx`
- `apps/web/modules/bookings/components/ScrollableWithGradients.tsx`
- `apps/web/modules/bookings/components/SeatsAvailabilityText.tsx`
- `apps/web/modules/bookings/components/SlotSelectionModalHeader.tsx`
- `apps/web/modules/bookings/components/__mocks__/Section.tsx`
- `apps/web/modules/bookings/components/event-meta/Details.tsx`
- `apps/web/modules/bookings/components/event-meta/Members.tsx`
- `apps/web/modules/bookings/components/event-meta/Occurences.tsx`
- `apps/web/modules/bookings/hooks/useBookings.ts`
- `apps/web/modules/bookings/hooks/useSkipConfirmStep.ts`
- `apps/web/modules/bookings/hooks/useSlots.ts`
- `apps/web/modules/bookings/hooks/useVerifyCode.ts`
- `apps/web/modules/calendars/weeklyview/components/horizontalLines/index.tsx`
- `apps/web/modules/data-table/hooks/useColumnResizing.ts`
- `apps/web/modules/embed/components/Embed.tsx`
- `apps/web/modules/schedules/hooks/useEvent.ts`
- `apps/web/modules/schedules/hooks/useNonEmptyScheduleDays.ts`
- `apps/web/modules/schedules/hooks/useSlotsForDate.ts`
- `apps/web/modules/schedules/lib/types.ts`
- `apps/web/modules/troubleshooter/components/Troubleshooter.tsx`
- `packages/app-store/_utils/payments/getPaymentAppData.ts`
- `packages/coss-ui/src/components/collapsible.tsx`
- `packages/embeds/embed-core/src/embed-iframe.ts`
- `packages/embeds/embed-core/src/embed-iframe/react-hooks.ts`
- `packages/features/bookings/Booker/BookerStoreProvider.tsx`
- `packages/features/bookings/Booker/config.ts`
- `packages/features/bookings/Booker/hooks/useAvailableTimeSlots.ts`
- `packages/features/bookings/Booker/hooks/useBookerLayout.ts`
- `packages/features/bookings/Booker/hooks/useBookerTime.ts`
- `packages/features/bookings/Booker/hooks/useBookingForm.ts`
- `packages/features/bookings/Booker/hooks/useInitialFormValues.ts`
- `packages/features/bookings/Booker/hooks/useStableTimezone.ts`
- `packages/features/bookings/Booker/store.ts`
- `packages/features/bookings/Booker/types.ts`
- `packages/features/bookings/Booker/useSlotReservationId.ts`
- `packages/features/bookings/Booker/utils/getBookerTimezone.ts`
- `packages/features/bookings/Booker/utils/isBookingDryRun.ts`
- `packages/features/bookings/Booker/utils/layout.ts`
- `packages/features/bookings/Booker/utils/query-param.ts`
- `packages/features/bookings/components/Header.tsx`
- `packages/features/bookings/components/Section.tsx`
- `packages/features/bookings/components/TimeFormatToggle.tsx`
- `packages/features/bookings/hooks/useInitializeWeekStart.ts`
- `packages/features/bookings/lib/bookingCreateBodySchema.ts`
- `packages/features/bookings/lib/client/booking-event-form/booking-to-mutation-input-mapper.tsx`
- `packages/features/bookings/lib/create-booking.ts`
- `packages/features/bookings/lib/create-recurring-booking.ts`
- `packages/features/bookings/lib/timePreferences.ts`
- `packages/features/bookings/types.ts`
- `packages/features/calendars/components/DatePicker.tsx`
- `packages/features/eventtypes/components/tabs/recurring/EventRecurringTab.tsx`
- `packages/features/eventtypes/lib/defaultEvents.ts`
- `packages/features/schedules/hooks/useTimesForSchedule.ts`
- `packages/lib/bookings/getRoutedTeamMemberIdsFromSearchParams.ts`
- `packages/lib/hooks/useMediaQuery.ts`
- `packages/platform/atoms/booker-embed/BookerEmbed.tsx`
- `packages/platform/atoms/booker/BookerPlatformWrapper.tsx`
- `packages/platform/atoms/booker/types.ts`
- `packages/platform/atoms/calendar-view/CalendarViewComponent.tsx`
- `packages/platform/atoms/calendar-view/EventTypeCalendarViewComponent.tsx`
- `packages/platform/atoms/calendar-view/wrappers/CalendarViewPlatformWrapper.tsx`
- `packages/platform/atoms/hooks/bookings/useCreateBooking.ts`
- `packages/platform/atoms/hooks/bookings/useCreateRecurringBooking.ts`
- `packages/platform/atoms/hooks/bookings/useHandleBookEvent.ts`
- `packages/platform/atoms/hooks/event-types/private/useEventTypeById.ts`
- `packages/platform/atoms/hooks/event-types/public/useAtomGetPublicEvent.tsx`
- `packages/platform/atoms/hooks/event-types/public/useEventType.ts`
- `packages/platform/atoms/hooks/useAvailableSlots.ts`
- `packages/platform/atoms/hooks/useCalendarsBusyTimes.ts`
- `packages/platform/atoms/hooks/useDeleteSelectedSlot.ts`
- `packages/platform/atoms/hooks/useIsPlatformBookerEmbed.ts`
- `packages/platform/atoms/hooks/useReserveSlot.ts`
- `packages/platform/atoms/hooks/useSlots.ts`
- `packages/platform/atoms/hooks/useVerifyCode.ts`
- `packages/platform/atoms/lib/getUtmTrackingParameters.ts`
- `packages/platform/atoms/troubleshooter/wrappers/TroubleshooterPlatformWrapper.tsx`
- `packages/platform/types/embed.ts`
- `packages/types/Event.d.ts`
- `packages/ui/components/test-setup.tsx`

## Key Files

| File | Symbols |
|------|---------|
| `apps/api/v2/src/modules/auth/oauth2/controllers/oauth2.controller.ts` | Header |
| `apps/web/modules/bookings/components/AvailableTimeSlots.tsx` | onTimeSelect, overlayCalendarToggled, nonEmptyScheduleDays, layout, nonEmptyScheduleDaysFromSelectedDate, ... |
| `apps/web/modules/bookings/components/AvailableTimes.tsx` | isPaidEvent, AvailableTimesProps, isHalfFull, overlayCalendarToggled, usersTimezoneDate, ... |
| `apps/web/modules/bookings/components/BookEventForm/BookEventForm.tsx` | setFormValues, bookingData, i18n, timezone, isPlatformBookerEmbed, ... |
| `apps/web/modules/bookings/components/BookEventForm/BookFormAsModal.tsx` | data, PlatformBookEventFormWrapper, selectedDuration, t, isPlatform, ... |
| `apps/web/modules/bookings/components/Booker.test.tsx` | BookFormAsModal, BookEventForm |
| `apps/web/modules/bookings/components/Booker.tsx` | time, nonEmptyScheduleDays, BookerComponent, extraDays, connectedCalendars, ... |
| `apps/web/modules/bookings/components/DatePicker.tsx` | layout, setMonth, slotsViewOnSmallScreen, nonEmptyScheduleDays, periodData, ... |
| `apps/web/modules/bookings/components/EventMeta.tsx` | seatedEventData, setSeatedEventData, userLocale, i18nLocales, EventMeta, ... |
| `apps/web/modules/bookings/components/HavingTroubleFindingTime.tsx` | Props, internalClick, props, t, setInternalClick, ... |
| `apps/web/modules/bookings/components/LargeCalendar.tsx` | timezone, setSelectedTimeslot, t, eventDuration, selectedEventDuration, ... |
| `apps/web/modules/bookings/components/ScrollableWithGradients.tsx` | setGradients, setRef, ScrollableWithGradients, updateGradients, gradients, ... |
| `apps/web/modules/bookings/components/SeatsAvailabilityText.tsx` | isNearlyFull, isHalfFull, SeatsAvailabilityText, t, availableSeats |
| `apps/web/modules/bookings/components/SlotSelectionModalHeader.tsx` | timezone, formattedDate, SlotSelectionModalHeaderProps, SlotSelectionModalHeader, setTimezone, ... |
| `apps/web/modules/bookings/components/__mocks__/Section.tsx` | areaValue, BookerSection |
| `apps/web/modules/bookings/components/event-meta/Details.tsx` | EventMetaBlock, rescheduleUid, t, EventDetails |
| `apps/web/modules/bookings/components/event-meta/Members.tsx` | EventMembersProps |
| `apps/web/modules/bookings/components/event-meta/Occurences.tsx` | recurringStrings, value, isValid, i18n, EventOccurences, ... |
| `apps/web/modules/bookings/hooks/useBookings.ts` | timeslot, duration, setBookingData, isRescheduling, t, ... |
| `apps/web/modules/bookings/hooks/useSkipConfirmStep.ts` | bookingFields, bookerState, locations, useSkipConfirmStep, canSkip, ... |
| `apps/web/modules/bookings/hooks/useSlots.ts` | setSlotReservationId, event, handleReserveSlot, timeSlotToBeBooked, searchParams, ... |
| `apps/web/modules/bookings/hooks/useVerifyCode.ts` | code, verifyCodeWithSessionNotRequired, email, resetErrors |
| `apps/web/modules/calendars/weeklyview/components/horizontalLines/index.tsx` | HorizontalLines, finalHour, timeFormat, id |
| `apps/web/modules/data-table/hooks/useColumnResizing.ts` | header |
| `apps/web/modules/embed/components/Embed.tsx` | setSelectedTimeslot, timezoneFromTimePreferences, month, selectedDatesAndTimes, schedule, ... |
| `apps/web/modules/schedules/hooks/useEvent.ts` | durationFromStore, useScheduleForEventReturnType, usernameFromStore, useScheduleForEvent, schedule, ... |
| `apps/web/modules/schedules/hooks/useNonEmptyScheduleDays.ts` | nonEmptyDays, useNonEmptyScheduleDays, slots, days, slots, ... |
| `apps/web/modules/schedules/hooks/useSlotsForDate.ts` | date, slots, useSlotsForDate, slotsForDate |
| `apps/web/modules/schedules/lib/types.ts` | Slots, Slot |
| `apps/web/modules/troubleshooter/components/Troubleshooter.tsx` | Troubleshooter, extraDays, isMobile, TroubleshooterComponent, isTablet |
| `packages/app-store/_utils/payments/getPaymentAppData.ts` | eventType, data, appData, paymentAppData, appId, ... |
| `packages/coss-ui/src/components/collapsible.tsx` | Collapsible |
| `packages/embeds/embed-core/src/embed-iframe.ts` | useEmbedUiConfig, uiConfig, isEmbed, setUiConfig, useIsEmbed, ... |
| `packages/embeds/embed-core/src/embed-iframe/react-hooks.ts` | useSlotsViewOnSmallScreen, embedUiConfig, isMobile, isEmbed |
| `packages/features/bookings/Booker/BookerStoreProvider.tsx` | equalityFn, useBookerStoreContext, initializeStore, T, storeRef, ... |
| `packages/features/bookings/Booker/config.ts` | getBookerMetaClass, className, getBookerMetaClass, layout, bookerState, ... |
| `packages/features/bookings/Booker/hooks/useAvailableTimeSlots.ts` | useAvailableTimeSlots |
| `packages/features/bookings/Booker/hooks/useBookerLayout.ts` | slotsViewOnSmallScreen, extraDays, setLayout, hasDarkBackground, isMobile, ... |
| `packages/features/bookings/Booker/hooks/useBookerTime.ts` | timezoneFromBookerStore, timezoneFromTimePreferences, timezone, useBookerTime, timeFormat |
| `packages/features/bookings/Booker/hooks/useBookingForm.ts` | UseBookingFormReturnType, IUseBookingForm |
| `packages/features/bookings/Booker/hooks/useInitialFormValues.ts` | UseInitialFormValuesProps |
| `packages/features/bookings/Booker/hooks/useStableTimezone.ts` | restrictionSchedule, initialRef, timezone, useStableTimezone, shouldPin |
| `packages/features/bookings/Booker/store.ts` | createBookerStore, setDayCount, setSelectedDatesAndTimes, useInitializeBookerStore, setFormValues, ... |
| `packages/features/bookings/Booker/types.ts` | BookerAreas, BookerState, VIEW_TYPE, BookerLayout |
| `packages/features/bookings/Booker/useSlotReservationId.ts` | get, useSlotReservationId |
| `packages/features/bookings/Booker/utils/getBookerTimezone.ts` | getBookerTimezone |
| `packages/features/bookings/Booker/utils/isBookingDryRun.ts` | searchParams, isBookingDryRun |
| `packages/features/bookings/Booker/utils/layout.ts` | validateLayout, layout |
| `packages/features/bookings/Booker/utils/query-param.ts` | param, getQueryParam |
| `packages/features/bookings/components/Header.tsx` | layoutOptions, FormattedSelectedDateRange, Header, formatMonthLabel, setLayout, ... |
| `packages/features/bookings/components/Section.tsx` | ref, BookerSection, BookerSectionProps, gridClassName, layout, ... |
| `packages/features/bookings/components/TimeFormatToggle.tsx` | timeFormat, t, TimeFormatToggle, setTimeFormat |
| `packages/features/bookings/hooks/useInitializeWeekStart.ts` | weekStart, setSelectedDate, today, slotsViewOnSmallScreen, useInitializeWeekStart, ... |
| `packages/features/bookings/lib/bookingCreateBodySchema.ts` | BookingCreateBody |
| `packages/features/bookings/lib/client/booking-event-form/booking-to-mutation-input-mapper.tsx` | recurringDates, _isDryRun, mapRecurringBookingToMutationInput, searchParams, recurringCount, ... |
| `packages/features/bookings/lib/create-booking.ts` | response, createBooking, data |
| `packages/features/bookings/lib/create-recurring-booking.ts` | data, response, createRecurringBooking |
| `packages/features/bookings/lib/timePreferences.ts` | useTimePreferences |
| `packages/features/bookings/types.ts` | BookerEventUser, PublicEvent, BookerEvent, RecurringBookingCreateBody, BookerEventProfile |
| `packages/features/calendars/components/DatePicker.tsx` | DatePickerProps |
| `packages/features/eventtypes/components/tabs/recurring/EventRecurringTab.tsx` | paymentAppData, EventRecurringTab, requirePayment |
| `packages/features/eventtypes/lib/defaultEvents.ts` | allUsers, getUsernameList, value, arrayCast, users |
| `packages/features/schedules/hooks/useTimesForSchedule.ts` | UsePrefetchParams |
| `packages/lib/bookings/getRoutedTeamMemberIdsFromSearchParams.ts` | searchParams, getRoutedTeamMemberIdsFromSearchParams, routedTeamMemberIdsParam, routedTeamMemberIds |
| `packages/lib/hooks/useMediaQuery.ts` | getSnapshot, matches, subscribe, getServerSnapshot, query, ... |
| `packages/platform/atoms/booker-embed/BookerEmbed.tsx` | organizationId, BookerEmbed, BookerEmbedProps, props, apiUrl, ... |
| `packages/platform/atoms/booker/BookerPlatformWrapper.tsx` | startTime, handleSlotReservation, rawTimezone, bookerForm, setBookerState, ... |
| `packages/platform/atoms/booker/types.ts` | BookerPlatformWrapperAtomPropsForIndividual, BookerStoreValues, Slot, BookerPlatformWrapperAtomPropsForTeam, BookerPlatformWrapperAtomProps |
| `packages/platform/atoms/calendar-view/CalendarViewComponent.tsx` | CalendarViewComponent |
| `packages/platform/atoms/calendar-view/EventTypeCalendarViewComponent.tsx` | EventTypeCalendarViewComponent, bookerLayout, isDynamic, dayCount, props, ... |
| `packages/platform/atoms/calendar-view/wrappers/CalendarViewPlatformWrapper.tsx` | props, EventTypeCalendarViewProps, CalendarViewPlatformWrapperComponent, CalendarViewPlatformWrapperAtomPropsForTeam, CalendarViewPlatformWrapperAtomPropsForIndividual, ... |
| `packages/platform/atoms/hooks/bookings/useCreateBooking.ts` | useCreateBooking, createBooking, UseCreateBookingInput |
| `packages/platform/atoms/hooks/bookings/useCreateRecurringBooking.ts` | createRecurringBooking, useCreateRecurringBooking |
| `packages/platform/atoms/hooks/bookings/useHandleBookEvent.ts` | setFormValues, callbacks, verificationCode, crmAppSlug, searchParams, ... |
| `packages/platform/atoms/hooks/event-types/private/useEventTypeById.ts` | useEventTypeById, id, pathname |
| `packages/platform/atoms/hooks/event-types/public/useAtomGetPublicEvent.tsx` | pathname, organizationId, isPlatformBookerEmbed, isDynamic, event, ... |
| `packages/platform/atoms/hooks/event-types/public/useEventType.ts` | requestEventSlug, eventSlug, isTeamEvent, requestUsername, isDynamic, ... |
| `packages/platform/atoms/hooks/useAvailableSlots.ts` | availableSlots, useAvailableSlots |
| `packages/platform/atoms/hooks/useCalendarsBusyTimes.ts` | availableSlots, useCalendarsBusyTimes |
| `packages/platform/atoms/hooks/useDeleteSelectedSlot.ts` | useDeleteSelectedSlot, deletedSlot |
| `packages/platform/atoms/hooks/useIsPlatformBookerEmbed.ts` | useIsPlatformBookerEmbed, context |
| `packages/platform/atoms/hooks/useReserveSlot.ts` | useReserveSlot, reserveSlot |
| `packages/platform/atoms/hooks/useSlots.ts` | timeslot, handleRemoveSlot, useSlots, handleReserveSlot, setSelectedTimeslot, ... |
| `packages/platform/atoms/hooks/useVerifyCode.ts` | setIsPending, setHasVerified, isPending, verifyCodeWithSessionNotRequiredMutation, verifyCodeWithSessionRequiredMutation, ... |
| `packages/platform/atoms/lib/getUtmTrackingParameters.ts` | tracking, utmParams, getUtmTrackingParameters, searchParams |
| `packages/platform/atoms/troubleshooter/wrappers/TroubleshooterPlatformWrapper.tsx` | TroubleshooterPlatformWrapper |
| `packages/platform/types/embed.ts` | EmbedSearchParams |
| `packages/types/Event.d.ts` | PeriodData |
| `packages/ui/components/test-setup.tsx` | m.div, m.span |

## Entry Points

- `packages/platform/atoms/booker/BookerPlatformWrapper.tsx::BookerPlatformWrapperComponent`
- `apps/web/modules/bookings/components/Booker.tsx::BookerComponent`

## Connected Communities

- **packages/lib +191 dirs** (35 cross-edges)
- **tabs/advanced +144 dirs** (24 cross-edges)
- **bookings/components +105 dirs** (17 cross-edges)
- **packages/lib +30 dirs · add** (12 cross-edges)
- **users/validators +43 dirs** (9 cross-edges)
- **Booker/hooks +4 dirs** (5 cross-edges)
- **embed-core/src +14 dirs** (5 cross-edges)
- **lib/handleNewBooking +47 dirs** (5 cross-edges)
- **packages/lib +33 dirs** (4 cross-edges)
- **platform/atoms · ConferencingAppsViewPlatformWra…** (4 cross-edges)
- **packages/lib +35 dirs** (3 cross-edges)
- **emails/templates +21 dirs** (3 cross-edges)
- **hooks +12 dirs** (3 cross-edges)
- **packages/lib +68 dirs** (3 cross-edges)
- **embed-core/src +23 dirs** (3 cross-edges)
- **dayjs +1 dirs** (2 cross-edges)
- **components/locations +29 dirs** (2 cross-edges)
- **components/OverlayCalendar +3 dirs** (2 cross-edges)
- **lib/service +30 dirs** (2 cross-edges)
- **packages/lib +3 dirs · RecurringBookings** (2 cross-edges)
- **bookings/hooks · useQuickAvailabilityChecks** (2 cross-edges)
- **lib/handleNewBooking +25 dirs** (1 cross-edges)
- **embed-core/src · getEmbedType** (1 cross-edges)
- **troubleshooter/components +2 dirs** (1 cross-edges)
- **packages/lib +6 dirs** (1 cross-edges)
- **bookings/lib +4 dirs** (1 cross-edges)
- **web · invalidate** (1 cross-edges)
- **packages/lib +12 dirs** (1 cross-edges)
- **bookings/components +28 dirs** (1 cross-edges)
- **packages/lib +5 dirs · warn** (1 cross-edges)
- **lib/payment +12 dirs · GetAccountRecordsForRRSkip** (1 cross-edges)
- **web/playwright +2 dirs** (1 cross-edges)
- **app-store/_utils +2 dirs · getEventTypeAppData** (1 cross-edges)
- **packages/lib +137 dirs** (1 cross-edges)
- **. +4 dirs · useTabsNavigations** (1 cross-edges)
- **apps/alby +2 dirs** (1 cross-edges)
- **features · updateQueryParam** (1 cross-edges)
- **src/components +1 dirs · getRecurringWhen** (1 cross-edges)
- **web/modules · EventDuration** (1 cross-edges)
- **Booker/utils · isTimeSlotAvailable** (1 cross-edges)
- **atoms/hooks +32 dirs** (1 cross-edges)
- **components/BookEventForm +2 dirs** (1 cross-edges)
- **src/templates +18 dirs** (1 cross-edges)
- **embed-core/src · log** (1 cross-edges)

## How to Explore

```
analyze(operation:"communities", id:"community-1183")
explore(operation:"context", task:"understand bookings/components +42 dirs", format:"gcx")
relations(operation:"usages", target:{symbol:"packages/platform/atoms/booker/BookerPlatformWrapper.tsx::BookerPlatformWrapperComponent"}, format:"gcx")
```

_`format: "gcx"` returns the [GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27% fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or the Go `github.com/gortexhq/gcx-go` package decode either._
