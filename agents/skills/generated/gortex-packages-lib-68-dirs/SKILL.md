---
name: gortex-packages-lib-68-dirs
description: "Work in the packages/lib +68 dirs area — 812 symbols across 91 files (63% cohesion)"
---

# packages/lib +68 dirs

812 symbols | 91 files | 63% cohesion

## When to Use

Use this skill when working on files in:
- ``
- `apps/api/v2/src/lib/logger.ts`
- `apps/api/v2/src/modules/cal-unified-calendars/pipes/get-calendar-event-details-output-pipe.ts`
- `apps/api/v2/src/platform/bookings/2024-08-13/services/bookings.service.ts`
- `apps/api/v2/src/platform/event-types/event-types_2024_06_14/services/input-event-types.service.ts`
- `apps/api/v2/src/platform/event-types/event-types_2024_06_14/services/output-event-types.service.ts`
- `apps/api/v2/src/platform/event-types/event-types_2024_06_14/transformers/internal-to-api/locations.ts`
- `apps/api/v2/src/platform/event-types/event-types_2024_06_14/transformers/internal/locations.ts`
- `apps/api/v2/src/platform/schedules/schedules_2024_06_11/schedules.repository.ts`
- `apps/api/v2/src/platform/schedules/schedules_2024_06_11/services/output-schedules.service.ts`
- `apps/web/app/(use-page-wrapper)/(main-nav)/ShellMainAppDirBackButton.tsx`
- `apps/web/app/(use-page-wrapper)/settings/(settings-layout)/SettingsLayoutAppDirClient.tsx`
- `apps/web/components/apps/btcpayserver/Setup.tsx`
- `apps/web/components/apps/hitpay/Setup.tsx`
- `apps/web/lib/buildNonce.ts`
- `apps/web/modules/apps/installation/[[...step]]/step-view.tsx`
- `apps/web/modules/auth/login-view.tsx`
- `apps/web/modules/auth/logout-view.tsx`
- `apps/web/modules/blocklist/components/BlockedEntriesColumns.tsx`
- `apps/web/modules/blocklist/components/PendingReportsColumns.tsx`
- `apps/web/modules/bookings/hooks/useBookingCalendarData.ts`
- `apps/web/modules/bookings/hooks/useBookingCursor.ts`
- `apps/web/modules/bookings/hooks/useBookingListData.ts`
- `apps/web/modules/bookings/hooks/useEventTypes.ts`
- `apps/web/modules/bookings/store/bookingDetailsSheetStore.tsx`
- `apps/web/modules/connect-and-join/connect-and-join-view.tsx`
- `apps/web/modules/event-types/components/tabs/advanced/FormBuilder.tsx`
- `apps/web/modules/event-types/components/tabs/availability/EventAvailabilityTab.tsx`
- `apps/web/modules/event-types/views/event-types-listing-view.tsx`
- `apps/web/modules/form-builder/components/Components.tsx`
- `apps/web/modules/onboarding/components/onboarding-continuation-prompt.tsx`
- `apps/web/modules/onboarding/getting-started/onboarding-view.tsx`
- `apps/web/modules/onboarding/hooks/useSubmitPersonalOnboarding.ts`
- `apps/web/modules/onboarding/personal/calendar/personal-calendar-view.tsx`
- `apps/web/modules/onboarding/personal/settings/personal-settings-view.tsx`
- `apps/web/modules/shell/Kbar.tsx`
- `apps/web/modules/shell/hooks/useWelcomeToCalcomModal.ts`
- `apps/web/modules/users/components/InvalidAppCredentialsBanner.tsx`
- `apps/web/next.config.ts`
- `apps/web/playwright/booking-duplicate-api-calls.e2e.ts`
- `external-call::stdlib:@calcom/features/crmManager/crmScheduler`
- `packages/app-store-cli/src/build.ts`
- `packages/app-store/BookingPageTagManager.test.tsx`
- `packages/app-store/closecom/lib/CrmService.ts`
- `packages/app-store/ics-feedcalendar/lib/CalendarService.ts`
- `packages/embeds/embed-core/embed-iframe-init.ts`
- `packages/embeds/embed-core/src/embed-iframe/__tests__/utils.test.ts`
- `packages/embeds/embed-core/src/embed.test.ts`
- `packages/features/booking-audit/lib/actions/__tests__/contractVerification.ts`
- `packages/features/bookings/lib/EventManager.ts`
- `packages/features/bookings/lib/getBookingFields.ts`
- `packages/features/bookings/lib/getBookingResponsesSchema.ts`
- `packages/features/bookings/lib/getLuckyUser.ts`
- `packages/features/bookings/lib/handleInternalNote.ts`
- `packages/features/bookings/lib/handleSeats/reschedule/owner/combineTwoSeatedBookings.ts`
- `packages/features/cache/decorators/__tests__/Unmemoize.test.ts`
- `packages/features/calendar-subscription/lib/cache/CalendarCacheEventService.ts`
- `packages/features/calendars/weeklyview/utils/index.ts`
- `packages/features/calendars/weeklyview/utils/overlap.ts`
- `packages/features/embed/lib/EmbedCodes.tsx`
- `packages/features/form-builder/utils/getFieldIdentifier.ts`
- `packages/features/handleMarkNoShow.test.ts`
- `packages/features/notifications/telegram-booking-notify.ts`
- `packages/features/schedules/components/ScheduleComponent.tsx`
- `packages/features/schedules/lib/date-ranges.ts`
- `packages/features/watchlist/lib/repository/GlobalWatchlistRepository.ts`
- `packages/features/watchlist/lib/repository/OrganizationWatchlistRepository.ts`
- `packages/features/webhooks/lib/scheduleTrigger.ts`
- `packages/kysely/types.ts`
- `packages/lib/CalendarService.ts`
- `packages/lib/availability.ts`
- `packages/lib/dateTimeFormatter.ts`
- `packages/lib/fromEntriesWithDuplicateKeys.ts`
- `packages/lib/getOrgIdFromMemberOrTeamId.ts`
- `packages/lib/schedules/transformers/for-atom.ts`
- `packages/lib/testSMS.ts`
- `packages/platform/examples/base/src/pages/availability/[scheduleId].tsx`
- `packages/platform/examples/base/src/pages/index.tsx`
- `packages/platform/examples/base/src/pages/troubleshooter.tsx`
- `packages/platform/types/event-types/event-types_2024_06_14/inputs/locations.input.ts`
- `packages/platform/types/event-types/event-types_2024_06_14/inputs/update-event-type.input.ts`
- `packages/platform/types/event-types/event-types_2024_06_14/outputs/locations.output.ts`
- `packages/testing/src/lib/bookingScenario/bookingScenario.ts`
- `packages/trpc/server/routers/viewer/webhook/delete.handler.ts`
- `packages/types/AppMetaSchema.ts`
- `packages/types/CrmService.d.ts`
- `packages/types/Event.d.ts`
- `packages/types/EventManager.d.ts`
- `packages/ui/components/address/MultiEmail.tsx`
- `packages/ui/components/form/checkbox/MultiSelectCheckboxes.tsx`
- `scripts/seed-booking-audit.ts`

## Key Files

| File | Symbols |
|------|---------|
| `` | findIndex, push |
| `apps/api/v2/src/lib/logger.ts` | transports, loggerConfig, isProduction |
| `apps/api/v2/src/modules/cal-unified-calendars/pipes/get-calendar-event-details-output-pipe.ts` | googleEvent, transformHosts, organizerAttendees, hosts |
| `apps/api/v2/src/platform/bookings/2024-08-13/services/bookings.service.ts` | ids, take, isSeated, fetchedBookings, formattedBookings, ... |
| `apps/api/v2/src/platform/event-types/event-types_2024_06_14/services/input-event-types.service.ts` | transformLocations, result, locations, unknownLocations, location, ... |
| `apps/api/v2/src/platform/event-types/event-types_2024_06_14/services/output-event-types.service.ts` | knownLocations, transformLocations, result, unknownLocations, location, ... |
| `apps/api/v2/src/platform/event-types/event-types_2024_06_14/transformers/internal-to-api/locations.ts` | attendeeDefinedLocation, internalLocations, linkLocation, attendeeAddressLocation, integrationType, ... |
| `apps/api/v2/src/platform/event-types/event-types_2024_06_14/transformers/internal/locations.ts` | InternalLocation |
| `apps/api/v2/src/platform/schedules/schedules_2024_06_11/schedules.repository.ts` | scheduleId, availability, createOverridesStatements, userId, updateScheduleData, ... |
| `apps/api/v2/src/platform/schedules/schedules_2024_06_11/services/output-schedules.service.ts` | DatabaseSchedule |
| `apps/web/app/(use-page-wrapper)/(main-nav)/ShellMainAppDirBackButton.tsx` | ShellMainAppDirBackButton, router |
| `apps/web/app/(use-page-wrapper)/settings/(settings-layout)/SettingsLayoutAppDirClient.tsx` | orgBranding, processTabsMemod, tabs, orgBranding, session, ... |
| `apps/web/components/apps/btcpayserver/Setup.tsx` | deleteMutation.onSuccess |
| `apps/web/components/apps/hitpay/Setup.tsx` | deleteMutation.onSuccess |
| `apps/web/lib/buildNonce.ts` | bytes, uint8array, buildNonce, nonceCharacters |
| `apps/web/modules/apps/installation/[[...step]]/step-view.tsx` | handleSetUpLater |
| `apps/web/modules/auth/login-view.tsx` | values, onSubmit, LoginValues, res |
| `apps/web/modules/auth/logout-view.tsx` | navigateToLogin |
| `apps/web/modules/blocklist/components/BlockedEntriesColumns.tsx` | T, useBlockedEntriesColumns, isSystem |
| `apps/web/modules/blocklist/components/PendingReportsColumns.tsx` | T, usePendingReportsColumns, isSystem |
| `apps/web/modules/bookings/hooks/useBookingCalendarData.ts` | booking, filterBookings |
| `apps/web/modules/bookings/hooks/useBookingCursor.ts` | onPrevious, useBookingCursor, onNext, currentIndex |
| `apps/web/modules/bookings/hooks/useBookingListData.ts` | filterBookings, booking |
| `apps/web/modules/bookings/hooks/useEventTypes.ts` | useEventTypes, user, t, eventTypesQuery |
| `apps/web/modules/bookings/store/bookingDetailsSheetStore.tsx` | bookings, selectedBookingUid, createBookingDetailsSheetStore.getCurrentIndex |
| `apps/web/modules/connect-and-join/connect-and-join-view.tsx` | mutation.onSuccess, res |
| `apps/web/modules/event-types/components/tabs/advanced/FormBuilder.tsx` | removeField, editField, fieldDialog, baseFieldType, FormBuilder, ... |
| `apps/web/modules/event-types/components/tabs/availability/EventAvailabilityTab.tsx` | formMethods, scheduleId, watch, isManagedEventType, filteredOptions, ... |
| `apps/web/modules/event-types/views/event-types-listing-view.tsx` | router, EventTypesPage |
| `apps/web/modules/form-builder/components/Components.tsx` | placeholder, MultiEmail, t |
| `apps/web/modules/onboarding/components/onboarding-continuation-prompt.tsx` | handleContinue |
| `apps/web/modules/onboarding/getting-started/onboarding-view.tsx` | handleContinue |
| `apps/web/modules/onboarding/hooks/useSubmitPersonalOnboarding.ts` | error, mutation.onSuccess, redirectUrl, hasOrgModalFlag |
| `apps/web/modules/onboarding/personal/calendar/personal-calendar-view.tsx` | handleBack |
| `apps/web/modules/onboarding/personal/settings/personal-settings-view.tsx` | utils, form, formSchema, personalDetails, handleContinue, ... |
| `apps/web/modules/shell/Kbar.tsx` | perform, perform |
| `apps/web/modules/shell/hooks/useWelcomeToCalcomModal.ts` | setShowWelcomeToCalcomModalFlag |
| `apps/web/modules/users/components/InvalidAppCredentialsBanner.tsx` | handleClick |
| `apps/web/next.config.ts` | rewrites, redirects, orgSlug, redirects, afterFiles, ... |
| `apps/web/playwright/booking-duplicate-api-calls.e2e.ts` | url, apiV2Calls, trpcCalls, testDuplicateAPICalls, testDate, ... |
| `external-call::stdlib:@calcom/features/crmManager/crmScheduler` | @calcom/features/crmManager/crmScheduler |
| `packages/app-store-cli/src/build.ts` | App, paymentServices, exportLineIndex, filter, objectName, ... |
| `packages/app-store/BookingPageTagManager.test.tsx` | setOnWindow, prop, value |
| `packages/app-store/closecom/lib/CrmService.ts` | createContactPromise, contacts, createContacts, createdContacts, createdContact, ... |
| `packages/app-store/ics-feedcalendar/lib/CalendarService.ts` | dateFrom, userId, userTimeZone, applyTravelDuration, startISOString, ... |
| `packages/embeds/embed-core/embed-iframe-init.ts` | embedNameSpaceFromQueryParam, url, embedNamespace, EmbedInitIframe, hasEmbedPath, ... |
| `packages/embeds/embed-core/src/embed-iframe/__tests__/utils.test.ts` | createDimensionTracker, events |
| `packages/embeds/embed-core/src/embed.test.ts` | e, onError |
| `packages/features/booking-audit/lib/actions/__tests__/contractVerification.ts` | userTimeZone, AccessedData, id, uuid, accessedData, ... |
| `packages/features/bookings/lib/EventManager.ts` | videoReferences, updateMSTeamsVideoCallData, bookingPayment, now, credential, ... |
| `packages/features/bookings/lib/getBookingFields.ts` | field, systemBeforeFields, isEmailFieldOptional, field, existingBookingFieldIndex, ... |
| `packages/features/bookings/lib/getBookingResponsesSchema.ts` | fieldZodCtx.addIssue, issue |
| `packages/features/bookings/lib/getLuckyUser.ts` | FetchedData, OOODataType, VirtualQueuesDataType |
| `packages/features/bookings/lib/handleInternalNote.ts` | userIsOwnerOfEventType, userIsHost, handleInternalNote |
| `packages/features/bookings/lib/handleSeats/reschedule/owner/combineTwoSeatedBookings.ts` | attendeeToMove, updatedNewBooking, additionalNotes, combineTwoSeatedBookings, eventManager, ... |
| `packages/features/cache/decorators/__tests__/Unmemoize.test.ts` | id, update |
| `packages/features/calendar-subscription/lib/cache/CalendarCacheEventService.ts` | toUpsert, selectedCalendar, handleEvents, calendarSubscriptionEvents, toDelete, ... |
| `packages/features/calendars/weeklyview/utils/index.ts` | dateRanges, i, currentDateRange, mergeOverlappingDateRanges, mergedDateRanges, ... |
| `packages/features/calendars/weeklyview/utils/overlap.ts` | i, OverlapLayoutConfig, calculateEventLayouts, round3, safetyMarginPercent, ... |
| `packages/features/embed/lib/EmbedCodes.tsx` | partWithoutBlock, Codes.inline, i, blocksOrVariables, code, ... |
| `packages/features/form-builder/utils/getFieldIdentifier.ts` | name, getFieldIdentifier |
| `packages/features/handleMarkNoShow.test.ts` | attendee, createMockAttendee, booking, overrides, DBAttendee |
| `packages/features/notifications/telegram-booking-notify.ts` | truncate, value, dateTimeFormat, title, fallback, ... |
| `packages/features/schedules/components/ScheduleComponent.tsx` | CopyTimes, handleKeyDown, filteredOptions, IOption, filter, ... |
| `packages/features/schedules/lib/date-ranges.ts` | WorkingHours |
| `packages/features/watchlist/lib/repository/GlobalWatchlistRepository.ts` | conditions, domains, emails, params, findBlockingEntriesForEmailsAndDomains |
| `packages/features/watchlist/lib/repository/OrganizationWatchlistRepository.ts` | conditions, params, domains, emails, organizationId, ... |
| `packages/features/webhooks/lib/scheduleTrigger.ts` | org, teamEvents, orgMemberIds, where, teamEventBookings, ... |
| `packages/kysely/types.ts` | Availability |
| `packages/lib/CalendarService.ts` | formatOffset, trueStandardOffset, hasDST, summerUtcOffset, d, ... |
| `packages/lib/availability.ts` | weekSpan, schedule, time, getAvailabilityFromSchedule, days, ... |
| `packages/lib/dateTimeFormatter.ts` | options, formatted, timeStyle, locale, timeZone, ... |
| `packages/lib/fromEntriesWithDuplicateKeys.ts` | value, currentValue, fromEntriesWithDuplicateKeys, entries, result, ... |
| `packages/lib/getOrgIdFromMemberOrTeamId.ts` | memberId, getOrgMemberOrTeamWhere, conditions, teamId |
| `packages/lib/schedules/transformers/for-atom.ts` | ScheduleOverride, ScheduleAvailability |
| `packages/lib/testSMS.ts` | setTestSMS, sms |
| `packages/platform/examples/base/src/pages/availability/[scheduleId].tsx` | props, availabilityRef, router, Availability, handleSubmit, ... |
| `packages/platform/examples/base/src/pages/index.tsx` | props, Home, router |
| `packages/platform/examples/base/src/pages/troubleshooter.tsx` | props, router, Troubleshooter |
| `packages/platform/types/event-types/event-types_2024_06_14/inputs/locations.input.ts` | link, InputAttendeeAddressLocation_2024_06_14, type, InputAddressLocation_2024_06_14, InputLocation_2024_06_14, ... |
| `packages/platform/types/event-types/event-types_2024_06_14/inputs/update-event-type.input.ts` | locations, UpdateEventTypeInput_2024_06_14 |
| `packages/platform/types/event-types/event-types_2024_06_14/outputs/locations.output.ts` | OutputUnknownLocation_2024_06_14, OutputAttendeePhoneLocation_2024_06_14, OutputIntegration_2024_06_14, location, OutputLinkLocation_2024_06_14, ... |
| `packages/testing/src/lib/bookingScenario/bookingScenario.ts` | selectedCalendars, mode, getAvailability, dateFrom, dateTo, ... |
| `packages/trpc/server/routers/viewer/webhook/delete.handler.ts` | deleteHandler, where, id, webhookToDelete |
| `packages/types/AppMetaSchema.ts` | AppMetaType |
| `packages/types/CrmService.d.ts` | CrmData |
| `packages/types/Event.d.ts` | Event |
| `packages/types/EventManager.d.ts` | EventResult, PartialBooking, CreateUpdateResult |
| `packages/ui/components/address/MultiEmail.tsx` | MultiEmail, inputClassName, t |
| `packages/ui/components/form/checkbox/MultiSelectCheckboxes.tsx` | allSelected, additonalComponents, InputOption, allOptions, props, ... |
| `scripts/seed-booking-audit.ts` | auditLogs, count, eventType, timestampOffset, createGuestActor, ... |

## Connected Communities

- **packages/lib +191 dirs** (66 cross-edges)
- **users/validators +43 dirs** (26 cross-edges)
- **components/locations +29 dirs** (16 cross-edges)
- **packages/lib +33 dirs** (12 cross-edges)
- **packages/lib +35 dirs** (12 cross-edges)
- **lib/handleNewBooking +47 dirs** (8 cross-edges)
- **tabs/advanced +144 dirs** (7 cross-edges)
- **bookings/components +105 dirs** (7 cross-edges)
- **packages/lib +30 dirs · safeStringify** (7 cross-edges)
- **packages/lib +137 dirs** (5 cross-edges)
- **v2/src · getOutputBooking** (5 cross-edges)
- **bookings/lib +25 dirs** (4 cross-edges)
- **packages/lib +30 dirs · add** (4 cross-edges)
- **. +4 dirs · padStart** (4 cross-edges)
- **server +23 dirs** (4 cross-edges)
- **bookings/components +28 dirs** (4 cross-edges)
- **src/templates +18 dirs** (3 cross-edges)
- **watchlist/operations +22 dirs** (3 cross-edges)
- **components/dialog +48 dirs** (3 cross-edges)
- **dailyvideo/lib +6 dirs** (2 cross-edges)
- **packages/lib +5 dirs · warn** (2 cross-edges)
- **lib/handleNewBooking +25 dirs** (2 cross-edges)
- **. +3 dirs · fetchWebexApi** (2 cross-edges)
- **2024-08-13/services +6 dirs** (2 cross-edges)
- **embed-core/src +23 dirs** (2 cross-edges)
- **app-store/_utils +1 dirs · getCrmService** (2 cross-edges)
- **packages/lib +5 dirs · callbacks.signIn** (2 cross-edges)
- **builders/CalendarEvent +14 dirs** (2 cross-edges)
- **. +4 dirs · useTabsNavigations** (2 cross-edges)
- **embed-core/src +7 dirs** (2 cross-edges)
- **lib/pagination +1 dirs** (1 cross-edges)
- **features · create** (1 cross-edges)
- **bookings/lib · getVideoCredential** (1 cross-edges)
- **packages/lib +6 dirs** (1 cross-edges)
- **web/playwright +2 dirs** (1 cross-edges)
- **weeklyview/types +5 dirs** (1 cross-edges)
- **tabs/advanced · hasWhitespaceOnlyLabel** (1 cross-edges)
- **. +3 dirs · Duration** (1 cross-edges)
- **modules/onboarding · OnboardingView** (1 cross-edges)
- **app-store +1 dirs · getMessageForOrganizer** (1 cross-edges)
- **embed-core/src +10 dirs** (1 cross-edges)
- **cal-unified-calendars/pipes** (1 cross-edges)
- **lib/repository · findMany** (1 cross-edges)
- **_utils/oauth +18 dirs** (1 cross-edges)
- **lib/service +30 dirs** (1 cross-edges)
- **v2/src · getAttendeeEmail** (1 cross-edges)
- **types +49 dirs** (1 cross-edges)
- **v2/src · authenticate** (1 cross-edges)
- **. +39 dirs** (1 cross-edges)
- **2024-04-15/controllers +2 dirs** (1 cross-edges)
- **lib/handleNewBooking +2 dirs · saveBooking** (1 cross-edges)
- **features/notifications** (1 cross-edges)
- **src/components +1 dirs · ManageLink** (1 cross-edges)

## How to Explore

```
analyze(operation:"communities", id:"community-724")
explore(operation:"context", task:"understand packages/lib +68 dirs", format:"gcx")
```

_`format: "gcx"` returns the [GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27% fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or the Go `github.com/gortexhq/gcx-go` package decode either._
