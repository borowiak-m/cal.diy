---
name: gortex-packages-lib-191-dirs
description: "Work in the packages/lib +191 dirs area — 2473 symbols across 281 files (64% cohesion)"
---

# packages/lib +191 dirs

2473 symbols | 281 files | 64% cohesion

## When to Use

Use this skill when working on files in:
- ``
- `apps/api/v2/src/lib/services/qualified-hosts.service.ts`
- `apps/api/v2/src/modules/atoms/atoms.repository.ts`
- `apps/api/v2/src/modules/atoms/controllers/atoms.event-types.controller.ts`
- `apps/api/v2/src/modules/atoms/inputs/event-types-app.input.ts`
- `apps/api/v2/src/modules/atoms/services/event-types-atom.service.ts`
- `apps/api/v2/src/modules/cal-unified-calendars/services/unified-calendars-freebusy.service.ts`
- `apps/api/v2/src/modules/credentials/credentials.repository.ts`
- `apps/api/v2/src/modules/oauth-clients/services/oauth-clients/oauth-clients-input.service.ts`
- `apps/api/v2/src/platform/bookings/2024-08-13/services/cal-video.output.service.ts`
- `apps/api/v2/src/platform/event-types/event-types_2024_04_15/controllers/event-types.controller.ts`
- `apps/api/v2/src/platform/event-types/event-types_2024_06_14/transformers/internal-to-api/booking-fields.ts`
- `apps/web/app/(use-page-wrapper)/availability/[schedule]/page.tsx`
- `apps/web/app/(use-page-wrapper)/layout.tsx`
- `apps/web/app/(use-page-wrapper)/settings/(admin-layout)/admin/playground/date-range-filter/page.tsx`
- `apps/web/app/(use-page-wrapper)/settings/(settings-layout)/SettingsLayoutAppDirClient.tsx`
- `apps/web/app/(use-page-wrapper)/settings/(settings-layout)/developer/webhooks/new/page.tsx`
- `apps/web/app/(use-page-wrapper)/settings/(settings-layout)/my-account/calendars/page.tsx`
- `apps/web/app/(use-page-wrapper)/settings/(settings-layout)/my-account/conferencing/page.tsx`
- `apps/web/app/api/availability/calendar/route.ts`
- `apps/web/app/api/cron/selected-calendars/route.ts`
- `apps/web/app/api/tasks/cron/route.ts`
- `apps/web/components/apps/installation/ConfigureStepCard.tsx`
- `apps/web/components/apps/installation/EventTypeAppSettingsWrapper.tsx`
- `apps/web/components/apps/installation/EventTypesStepCard.tsx`
- `apps/web/components/booking/BookingListItem.tsx`
- `apps/web/components/booking/actions/BookingActionsDropdown.tsx`
- `apps/web/components/dialog/AddGuestsDialog.tsx`
- `apps/web/components/error/error-page.tsx`
- `apps/web/components/getting-started/components/ConnectedCalendarItem.tsx`
- `apps/web/components/getting-started/steps-views/UserProfile.tsx`
- `apps/web/components/ui/form/CheckedSelect.tsx`
- `apps/web/lib/apps/installation/[[...step]]/getServerSideProps.ts`
- `apps/web/lib/withEmbedSsr.ts`
- `apps/web/modules/apps/installation/[[...step]]/step-view.tsx`
- `apps/web/modules/auth/signin-view.tsx`
- `apps/web/modules/availability/availability-view.tsx`
- `apps/web/modules/blocklist/components/BlocklistEntryDetailsSheet.tsx`
- `apps/web/modules/booking-audit/components/BookingHistory.tsx`
- `apps/web/modules/bookings/components/BookEventForm/BookingFields.tsx`
- `apps/web/modules/bookings/components/BookingDetailsSheet.tsx`
- `apps/web/modules/bookings/components/BookingListContainer.tsx`
- `apps/web/modules/bookings/components/BookingsCsvDownload.tsx`
- `apps/web/modules/bookings/components/OverlayCalendar/OverlayCalendarSettingsModal.tsx`
- `apps/web/modules/bookings/components/event-meta/Members.tsx`
- `apps/web/modules/bookings/hooks/useActiveFiltersValidator.ts`
- `apps/web/modules/bookings/hooks/useBookingListColumns.tsx`
- `apps/web/modules/bookings/hooks/useBookingListData.ts`
- `apps/web/modules/bookings/hooks/useBookingsView.ts`
- `apps/web/modules/bookings/types.ts`
- `apps/web/modules/calendar-view/components/LargeCalendar.tsx`
- `apps/web/modules/calendars/components/AdditionalCalendarSelector.tsx`
- `apps/web/modules/calendars/components/SelectedCalendarsSettingsWebWrapper.tsx`
- `apps/web/modules/calendars/weeklyview/components/event/EventList.tsx`
- `apps/web/modules/data-table/components/DataTable.tsx`
- `apps/web/modules/data-table/components/DataTableSkeleton.tsx`
- `apps/web/modules/data-table/components/filters/ActiveFilters.tsx`
- `apps/web/modules/data-table/components/filters/BaseSelectFilterOptions.tsx`
- `apps/web/modules/data-table/components/segment/FilterSegmentSelect.tsx`
- `apps/web/modules/data-table/hooks/useFilterableColumns.ts`
- `apps/web/modules/data-table/hooks/useSegments.ts`
- `apps/web/modules/embed/components/Embed.tsx`
- `apps/web/modules/event-types/components/EventType.tsx`
- `apps/web/modules/event-types/components/locations/HostLocations.tsx`
- `apps/web/modules/event-types/views/event-types-listing-view.tsx`
- `apps/web/modules/feature-flags/components/FlagAdminList.tsx`
- `apps/web/modules/form-builder/components/Components.tsx`
- `apps/web/modules/schedules/hooks/useSlotsForDate.ts`
- `apps/web/modules/settings/admin/components/UsersTable.tsx`
- `apps/web/modules/settings/components/BookerLayoutSelector.tsx`
- `apps/web/modules/settings/my-account/holidays-view.tsx`
- `apps/web/modules/settings/my-account/profile-view.tsx`
- `apps/web/modules/settings/outOfOffice/CreateOrEditOutOfOfficeModal.tsx`
- `apps/web/modules/settings/security/password-view.tsx`
- `apps/web/modules/shell/Kbar.tsx`
- `apps/web/modules/shell/banners/LayoutBanner.tsx`
- `apps/web/modules/shell/navigation/Navigation.tsx`
- `apps/web/modules/shell/navigation/useMobileMoreItems.ts`
- `apps/web/modules/shell/user-dropdown/UserDropdown.test.tsx`
- `apps/web/modules/users/components/InvalidAppCredentialsBanner.tsx`
- `apps/web/modules/users/components/UserTable/PlatformManagedUsersTable.tsx`
- `apps/web/modules/users/components/UserTable/UserListTable.tsx`
- `apps/web/modules/users/lib/UserListTableUtils.ts`
- `apps/web/pagesAndRewritePaths.ts`
- `apps/web/playwright/lib/chart-helpers.ts`
- `apps/web/test/lib/getSchedule/expects.ts`
- `external-call::stdlib:async`
- `packages/app-store/_components/OmniInstallAppButton.tsx`
- `packages/app-store/_utils/calendars/processExternalId.ts`
- `packages/app-store/_utils/getBulkEventTypes.ts`
- `packages/app-store/_utils/getConnectedApps.ts`
- `packages/app-store/_utils/getEnabledAppsFromCredentials.ts`
- `packages/app-store/closecom/lib/CrmService.ts`
- `packages/app-store/dailyvideo/zod.ts`
- `packages/app-store/delegationCredential.ts`
- `packages/app-store/exchangecalendar/lib/CalendarService.ts`
- `packages/app-store/feishucalendar/lib/CalendarService.ts`
- `packages/app-store/googlecalendar/lib/CalendarService.ts`
- `packages/app-store/hubspot/lib/CrmService.ts`
- `packages/app-store/larkcalendar/lib/CalendarService.ts`
- `packages/app-store/locations.ts`
- `packages/app-store/office365calendar/lib/CalendarService.ts`
- `packages/app-store/pipedrive-crm/lib/CrmService.ts`
- `packages/app-store/revolutpayment/__tests__/reconcile.test.ts`
- `packages/app-store/test-setup.ts`
- `packages/app-store/types.d.ts`
- `packages/app-store/utils.ts`
- `packages/app-store/zohocalendar/lib/CalendarService.ts`
- `packages/app-store/zohocalendar/types/ZohoCalendar.ts`
- `packages/coss-ui/src/components/table.tsx`
- `packages/emails/src/components/AppsStatus.tsx`
- `packages/emails/src/components/WhoInfo.tsx`
- `packages/emails/src/templates/DailyVideoDownloadTranscriptEmail.tsx`
- `packages/emails/src/templates/MonthlyDigestEmail.tsx`
- `packages/embeds/embed-core/src/embed-iframe/__tests__/react-hooks.test.ts`
- `packages/embeds/embed-core/src/types.ts`
- `packages/features/apps/components/AppList.tsx`
- `packages/features/auth/lib/checkAdminOrOwner.ts`
- `packages/features/availability/lib/getAggregatedAvailability/date-range-utils/filterRedundantDateRanges.ts`
- `packages/features/availability/lib/getAggregatedAvailability/date-range-utils/mergeOverlappingDateRanges.test.ts`
- `packages/features/availability/lib/getAggregatedAvailability/date-range-utils/mergeOverlappingDateRanges.ts`
- `packages/features/availability/lib/getAggregatedAvailability/getAggregatedAvailability.ts`
- `packages/features/availability/lib/getUserAvailability.ts`
- `packages/features/booking-audit/lib/service/__tests__/integration-utils.ts`
- `packages/features/bookingReport/repositories/PrismaBookingReportRepository.ts`
- `packages/features/bookings/Booker/hooks/useInitialFormValues.ts`
- `packages/features/bookings/lib/EventManager.test.ts`
- `packages/features/bookings/lib/EventManager.ts`
- `packages/features/bookings/lib/get-booking.ts`
- `packages/features/bookings/lib/getAllCredentialsForUsersOnEvent/refreshCredentials.ts`
- `packages/features/bookings/lib/getBookingFields.ts`
- `packages/features/bookings/lib/getHostsAndGuests.ts`
- `packages/features/bookings/lib/getLocationOptionsForSelect.ts`
- `packages/features/bookings/lib/getLuckyUser.ts`
- `packages/features/bookings/lib/handleNewBooking/createBooking.ts`
- `packages/features/bookings/lib/handleNewBooking/getLocationValuesForDb.ts`
- `packages/features/bookings/lib/handleNewBooking/handleAppsStatus.ts`
- `packages/features/bookings/lib/handleNewBooking/loadAndValidateUsers.ts`
- `packages/features/bookings/lib/handleNewBooking/loadUsers.ts`
- `packages/features/bookings/lib/isEventTypeLoggingEnabled.ts`
- `packages/features/bookings/lib/reschedule/determineReschedulePreventionRedirect.ts`
- `packages/features/bookings/lib/service/RegularBookingService.ts`
- `packages/features/bookings/repositories/AttendeeRepository.ts`
- `packages/features/bookings/repositories/BookingRepository.ts`
- `packages/features/calVideoSettings/repositories/CalVideoSettingsRepository.ts`
- `packages/features/calendar-subscription/lib/cache/CalendarCacheEventRepository.interface.ts`
- `packages/features/calendar-subscription/lib/cache/CalendarCacheEventRepository.ts`
- `packages/features/calendar-subscription/lib/cache/CalendarCacheWrapper.ts`
- `packages/features/calendars/lib/CalendarManager.ts`
- `packages/features/calendars/lib/getCalendarsEvents.test.ts`
- `packages/features/calendars/lib/getCalendarsEvents.ts`
- `packages/features/calendars/lib/getConnectedDestinationCalendars.ts`
- `packages/features/conferencing/lib/videoClient.ts`
- `packages/features/credentials/repositories/CredentialRepository.ts`
- `packages/features/crmManager/crmManager.ts`
- `packages/features/data-table/lib/dateRange.ts`
- `packages/features/data-table/lib/separator.ts`
- `packages/features/data-table/lib/server.ts`
- `packages/features/data-table/lib/types.ts`
- `packages/features/data-table/lib/utils.ts`
- `packages/features/di/containers/QualifiedHosts.ts`
- `packages/features/di/di.ts`
- `packages/features/di/modules/OrgMembershipLookup.ts`
- `packages/features/di/modules/QualifiedHosts.ts`
- `packages/features/di/watchlist/containers/watchlist.ts`
- `packages/features/embed/lib/buildCssVarsPerTheme.ts`
- `packages/features/eventtypes/components/BulkEditDefaultForEventsModal.tsx`
- `packages/features/eventtypes/components/CheckedTeamSelect.tsx`
- `packages/features/eventtypes/components/dialogs/HostEditDialogs.tsx`
- `packages/features/eventtypes/components/tabs/limits/EventLimitsTab.tsx`
- `packages/features/eventtypes/lib/defaultEvents.ts`
- `packages/features/eventtypes/lib/getEventTypesByViewer.ts`
- `packages/features/eventtypes/lib/getPublicEvent.ts`
- `packages/features/eventtypes/lib/types.ts`
- `packages/features/feature-opt-in/services/FeatureOptInService.ts`
- `packages/features/filters/lib/getTeamsFiltersFromQuery.ts`
- `packages/features/filters/lib/hasFilter.ts`
- `packages/features/flags/features.repository.mock.ts`
- `packages/features/form-builder/widgets.tsx`
- `packages/features/handleMarkNoShow.ts`
- `packages/features/hashedLink/lib/repository/HashedLinkRepository.ts`
- `packages/features/hashedLink/lib/service/HashedLinkService.ts`
- `packages/features/host/repositories/HostLocationRepository.ts`
- `packages/features/membership/repositories/MembershipRepository.ts`
- `packages/features/ooo/repositories/PrismaOOORepository.ts`
- `packages/features/profile/repositories/ProfileRepository.ts`
- `packages/features/schedules/components/DateOverrideList.tsx`
- `packages/features/schedules/lib/date-ranges.ts`
- `packages/features/schedules/repositories/ScheduleRepository.ts`
- `packages/features/tasker/internal-tasker.ts`
- `packages/features/tasker/repository.ts`
- `packages/features/tasker/task-processor.ts`
- `packages/features/tasker/tasks/analytics/handleAnalyticsEvents.ts`
- `packages/features/tasker/tasks/crm/createCRMEvent.ts`
- `packages/features/troubleshooter/components/CalendarToggleContainerComponent.tsx`
- `packages/features/url-shortener/IUrlShortenerProvider.ts`
- `packages/features/url-shortener/providers/DubShortener.ts`
- `packages/features/url-shortener/providers/NoopShortener.ts`
- `packages/features/url-shortener/providers/SinkClient.ts`
- `packages/features/url-shortener/providers/SinkShortener.ts`
- `packages/features/users/lib/getRoutedUsers.ts`
- `packages/features/users/repositories/UserRepository.ts`
- `packages/features/users/users.repository.interface.ts`
- `packages/features/watchlist/lib/repository/IWatchlistRepository.ts`
- `packages/features/watchlist/lib/repository/WatchlistRepository.ts`
- `packages/features/watchlist/lib/service/AdminWatchlistOperationsService.ts`
- `packages/features/watchlist/lib/service/AdminWatchlistQueryService.ts`
- `packages/features/watchlist/lib/service/OrganizationWatchlistQueryService.ts`
- `packages/features/watchlist/lib/service/WatchlistService.ts`
- `packages/features/watchlist/operations/filter-blocked-users.controller.ts`
- `packages/features/webhooks/lib/infrastructure/mappers/WebhookOutputMapper.ts`
- `packages/features/webhooks/lib/repository/WebhookRepository.ts`
- `packages/features/webhooks/lib/scheduleTrigger.ts`
- `packages/lib/CalEventParser.ts`
- `packages/lib/CalendarService.ts`
- `packages/lib/CloseCom.ts`
- `packages/lib/CloseComeUtils.ts`
- `packages/lib/OgImages.tsx`
- `packages/lib/bookings/hostGroupUtils.ts`
- `packages/lib/builders/CalendarEvent/builder.ts`
- `packages/lib/crypto/keyring.ts`
- `packages/lib/csvUtils.ts`
- `packages/lib/cva/cva.ts`
- `packages/lib/defaultAvatarImage.ts`
- `packages/lib/delegationCredential.ts`
- `packages/lib/getAvatarUrl.ts`
- `packages/lib/getBooking.tsx`
- `packages/lib/holidays/HolidayService.ts`
- `packages/lib/hooks/useDebounce.ts`
- `packages/lib/intervalLimits/validateIntervalLimitOrder.ts`
- `packages/lib/intervalTree.ts`
- `packages/lib/parse-dates.ts`
- `packages/lib/schedules/transformers/for-atom.ts`
- `packages/lib/server/getServerErrorFromUnknown.ts`
- `packages/platform/atoms/connect/OAuthConnect.tsx`
- `packages/platform/atoms/event-types/hooks/useEventTypeForm.ts`
- `packages/platform/atoms/src/components/ui/use-toast.ts`
- `packages/platform/libraries/app-store.ts`
- `packages/platform/types/bookings/2024-08-13/inputs/location.input.ts`
- `packages/platform/types/bookings/2024-08-13/inputs/update-location.input.ts`
- `packages/platform/types/event-types/event-types_2024_06_14/inputs/booker-layouts.input.ts`
- `packages/platform/types/event-types/event-types_2024_06_14/outputs/locations.output.ts`
- `packages/platform/types/utils/RequiresOneOfPropertiesWhenNotDisabled.ts`
- `packages/testing/src/lib/bookingScenario/bookingScenario.ts`
- `packages/testing/src/lib/bookingScenario/expects.ts`
- `packages/testing/src/lib/webhookProducer.ts`
- `packages/trpc/server/routers/loggedInViewer/eventTypeOrder.handler.ts`
- `packages/trpc/server/routers/loggedInViewer/teamsAndUserProfilesQuery.handler.ts`
- `packages/trpc/server/routers/viewer/admin/getTeamsForFeature.handler.ts`
- `packages/trpc/server/routers/viewer/apps/integrations.handler.ts`
- `packages/trpc/server/routers/viewer/apps/listLocal.handler.ts`
- `packages/trpc/server/routers/viewer/apps/queryForDependencies.handler.ts`
- `packages/trpc/server/routers/viewer/apps/saveKeys.handler.ts`
- `packages/trpc/server/routers/viewer/apps/toggle.handler.ts`
- `packages/trpc/server/routers/viewer/availability/calendarOverlay.handler.ts`
- `packages/trpc/server/routers/viewer/availability/team/listTeamAvailability.handler.ts`
- `packages/trpc/server/routers/viewer/bookings/get.handler.ts`
- `packages/trpc/server/routers/viewer/calendars/setDestinationCalendar.handler.ts`
- `packages/trpc/server/routers/viewer/eventTypes/getActiveOnOptions.handler.ts`
- `packages/trpc/server/routers/viewer/eventTypes/getHashedLinks.handler.ts`
- `packages/trpc/server/routers/viewer/eventTypes/getHostsWithLocationOptions.handler.ts`
- `packages/trpc/server/routers/viewer/eventTypes/heavy/duplicate.handler.ts`
- `packages/trpc/server/routers/viewer/eventTypes/heavy/update.handler.ts`
- `packages/trpc/server/routers/viewer/eventTypes/types.ts`
- `packages/trpc/server/routers/viewer/eventTypes/util.ts`
- `packages/trpc/server/routers/viewer/eventTypes/utils/transformUtils.ts`
- `packages/trpc/server/routers/viewer/me/getUserTopBanners.handler.ts`
- `packages/trpc/server/routers/viewer/ooo/outOfOfficeEntriesList.handler.ts`
- `packages/trpc/server/routers/viewer/slots/util.ts`
- `packages/trpc/server/routers/viewer/webhook/create.handler.ts`
- `packages/types/Calendar.d.ts`
- `packages/types/Credential.d.ts`
- `packages/types/CrmService.d.ts`
- `packages/ui/components/avatar/UserAvatar.tsx`
- `packages/ui/components/avatar/UserAvatarGroup.tsx`
- `packages/ui/components/avatar/UserAvatarGroupWithOrg.tsx`
- `packages/ui/components/breadcrumb/Breadcrumb.tsx`
- `packages/ui/components/form/inputs/HintOrErrors.tsx`
- `packages/ui/components/table/TableActions.tsx`
- `packages/ui/components/table/TableExamples.tsx`
- `packages/ui/components/test-setup.tsx`

## Key Files

| File | Symbols |
|------|---------|
| `` | allSettled, map, set, indexOf, all, ... |
| `apps/api/v2/src/lib/services/qualified-hosts.service.ts` | getQualifiedUsers, allRRHosts, hosts, routedTeamMemberIds, routedHosts, ... |
| `apps/api/v2/src/modules/atoms/atoms.repository.ts` | userTeams, userId, getUserTeams |
| `apps/api/v2/src/modules/atoms/controllers/atoms.event-types.controller.ts` | getAtomEventTypeApp, queryParams, app, user, appSlug, ... |
| `apps/api/v2/src/modules/atoms/inputs/event-types-app.input.ts` | EventTypesAppInput, teamId |
| `apps/api/v2/src/modules/atoms/services/event-types-atom.service.ts` | userTeams, enabledApps, credentials, slug, teamAppCredentials, ... |
| `apps/api/v2/src/modules/cal-unified-calendars/services/unified-calendars-freebusy.service.ts` | calendarsToLoad, getIntegrationType, timezone, googleCalendars, to, ... |
| `apps/api/v2/src/modules/credentials/credentials.repository.ts` | getAllUserCredentialsById, userId |
| `apps/api/v2/src/modules/oauth-clients/services/oauth-clients/oauth-clients-input.service.ts` | permissions, values, transformPermissions |
| `apps/api/v2/src/platform/bookings/2024-08-13/services/cal-video.output.service.ts` | getOutputVideoSessions, CalVideoOutputService, sessions |
| `apps/api/v2/src/platform/event-types/event-types_2024_04_15/controllers/event-types.controller.ts` | eventTypes, getEventTypes, user |
| `apps/api/v2/src/platform/event-types/event-types_2024_06_14/transformers/internal-to-api/booking-fields.ts` | transformBookingFieldsInternalToApi, databaseBookingFields |
| `apps/web/app/(use-page-wrapper)/availability/[schedule]/page.tsx` | scheduleData, travelSchedulesData, Page, scheduleId, travelSchedulesCaller, ... |
| `apps/web/app/(use-page-wrapper)/layout.tsx` | h, PageWrapperLayout, nonce, bodyScript, headScript, ... |
| `apps/web/app/(use-page-wrapper)/settings/(admin-layout)/admin/playground/date-range-filter/page.tsx` | DateRangeFilterPlayground |
| `apps/web/app/(use-page-wrapper)/settings/(settings-layout)/SettingsLayoutAppDirClient.tsx` | SettingsSidebarContainer, t, tabsWithPermissions |
| `apps/web/app/(use-page-wrapper)/settings/(settings-layout)/developer/webhooks/new/page.tsx` | Page, appsCaller, webhooks, webhookCaller, installedApps |
| `apps/web/app/(use-page-wrapper)/settings/(settings-layout)/my-account/calendars/page.tsx` | connectedCalendars, calendarsCaller, appsCaller, Page, installedCalendars |
| `apps/web/app/(use-page-wrapper)/settings/(settings-layout)/my-account/conferencing/page.tsx` | Page, appsCaller, integrations, eventTypesCaller, eventTypesQueryData, ... |
| `apps/web/app/api/availability/calendar/route.ts` | connectedCalendars, calendars, getHandler, selectedCalendarIds, selectableCalendars, ... |
| `apps/web/app/api/cron/selected-calendars/route.ts` | req, getDelegationUserCredentialsToProcess, totalFailures, message, allDelegationUserCredentials, ... |
| `apps/web/app/api/tasks/cron/route.ts` | revalidate |
| `apps/web/components/apps/installation/ConfigureStepCard.tsx` | watch, eventTypeGroups, props, EventTypeGroup, ConfigureStepCard, ... |
| `apps/web/components/apps/installation/EventTypeAppSettingsWrapper.tsx` | EventTypeAppSettingsWrapperProps |
| `apps/web/components/apps/installation/EventTypesStepCard.tsx` | EventTypeCardProps, parsedMetaData, EventTypeGroupProps, multipleDuration, EventTypeCard, ... |
| `apps/web/components/booking/BookingListItem.tsx` | t, RecurringBookingsTooltip, language, recurringCount, now |
| `apps/web/components/booking/actions/BookingActionsDropdown.tsx` | NoShowAttendeesDialog, noShowMutation, setNoShowAttendees, noShowAttendees |
| `apps/web/components/dialog/AddGuestsDialog.tsx` | validationResult, handleAdd, guests |
| `apps/web/components/error/error-page.tsx` | debugMap, ErrorDebugPanel, e, props |
| `apps/web/components/getting-started/components/ConnectedCalendarItem.tsx` | calendars, integrationType, ConnectedCalendarItem, prop, IConnectedCalendarItem, ... |
| `apps/web/components/getting-started/steps-views/UserProfile.tsx` | mutation.onSuccess, redirectUrl, error |
| `apps/web/components/ui/form/CheckedSelect.tsx` | t, CheckedSelect |
| `apps/web/lib/apps/installation/[[...step]]/getServerSideProps.ts` | teams, getOrgSubTeams, getEventTypeGroupsForStep, MinimalTeam, userId, ... |
| `apps/web/lib/withEmbedSsr.ts` | withEmbedSsr, getServerSideProps |
| `apps/web/modules/apps/installation/[[...step]]/step-view.tsx` | TEventTypesForm, TEventTypeGroup, TEventType |
| `apps/web/modules/auth/signin-view.tsx` | Signin |
| `apps/web/modules/availability/availability-view.tsx` | previousValue, filteredValue, deleteMutation.onMutate |
| `apps/web/modules/blocklist/components/BlocklistEntryDetailsSheet.tsx` | T, isSystem, t, BlocklistEntryDetailsSheet |
| `apps/web/modules/booking-audit/components/BookingHistory.tsx` | DisplayFieldValueComponent, t |
| `apps/web/modules/bookings/components/BookEventForm/BookingFields.tsx` | price, BookingFields, getFieldWithDirectPricing, getPriceFormattedLabel, currentView, ... |
| `apps/web/modules/bookings/components/BookingDetailsSheet.tsx` | t, WhoSection |
| `apps/web/modules/bookings/components/BookingListContainer.tsx` | FilterButtonProps |
| `apps/web/modules/bookings/components/BookingsCsvDownload.tsx` | t, TranslationFunction, transformBookingToCsv, booking |
| `apps/web/modules/bookings/components/OverlayCalendar/OverlayCalendarSettingsModal.tsx` | isLoading, t, data, isPlatform, content, ... |
| `apps/web/modules/bookings/components/event-meta/Members.tsx` | isPlatform, username, shownUsers, EventMembers, showMembers, ... |
| `apps/web/modules/bookings/hooks/useActiveFiltersValidator.ts` | teamIds, AccessibleResources, accessibleUserIds, accessibleEventTypeIds, eventTypes, ... |
| `apps/web/modules/bookings/hooks/useBookingListColumns.tsx` | t, useBookingListColumns |
| `apps/web/modules/bookings/hooks/useBookingListData.ts` | finalData, recurringInfoMap, flatData, useBookingListData, t, ... |
| `apps/web/modules/bookings/hooks/useBookingsView.ts` | subscribe, listener |
| `apps/web/modules/bookings/types.ts` | RowData |
| `apps/web/modules/calendar-view/components/LargeCalendar.tsx` | startDate, bookings, timezone, overlayEventsForDate, calendarsToLoad, ... |
| `apps/web/modules/calendars/components/AdditionalCalendarSelector.tsx` | data, options, t, AdditionalCalendarSelector |
| `apps/web/modules/calendars/components/SelectedCalendarsSettingsWebWrapper.tsx` | t, SelectedCalendarsSettingsWebWrapperSkeleton, ConnectedCalendarList, shouldUseEventTypeScope |
| `apps/web/modules/calendars/weeklyview/components/event/EventList.tsx` | selectedEventId, daySegments, dayEvents, EventList, eventOnClick, ... |
| `apps/web/modules/data-table/components/DataTable.tsx` | filteredRows, filteredRowVirtualizer, rowsToRender, t, hasActiveSorting, ... |
| `apps/web/modules/data-table/components/DataTableSkeleton.tsx` | DataTableSkeleton |
| `apps/web/modules/data-table/components/filters/ActiveFilters.tsx` | filterableColumns, ActiveFilters, TData, activeFilters |
| `apps/web/modules/data-table/components/filters/BaseSelectFilterOptions.tsx` | filterValue, SectionedOptions, currentSection, sectionedOptions, T, ... |
| `apps/web/modules/data-table/components/segment/FilterSegmentSelect.tsx` | clearAll, segmentGroups, setSegmentToDelete, segmentToDelete, isSegmentEnabled, ... |
| `apps/web/modules/data-table/hooks/useFilterableColumns.ts` | columns, filterableColumns, TData, useFilterableColumns, table |
| `apps/web/modules/data-table/hooks/useSegments.ts` | useSegments, rawSegments, setPreference, segments, preferredSegmentId, ... |
| `apps/web/modules/embed/components/Embed.tsx` | timezone, timeFormat, t, timezoneFromTimePreferences, EmailEmbedPreview, ... |
| `apps/web/modules/event-types/components/EventType.tsx` | Host |
| `apps/web/modules/event-types/components/locations/HostLocations.tsx` | locationOptions, handleToggle, hostData, filterOutBookerInputLocations, annotateOptionsForHost, ... |
| `apps/web/modules/event-types/views/event-types-listing-view.tsx` | data, increment, activeEventTypeGroup, newOrder, previousValue, ... |
| `apps/web/modules/feature-flags/components/FlagAdminList.tsx` | handleAssignClick, slug, FlagAdminList, selectedFlag, utils, ... |
| `apps/web/modules/form-builder/components/Components.tsx` | select.factory, radio.factory, newProps, multiselect.factory, newProps, ... |
| `apps/web/modules/schedules/hooks/useSlotsForDate.ts` | toggleConfirmButton, setSlotsPerDay, slots, slotsPerDay, useSlotsForAvailableDates, ... |
| `apps/web/modules/settings/admin/components/UsersTable.tsx` | teams, users, usersAndTeams, UsersTable |
| `apps/web/modules/settings/components/BookerLayoutSelector.tsx` | setIsOverridingSettings, t, onOverrideSettings, BookerLayoutFields, BookerLayoutState, ... |
| `apps/web/modules/settings/my-account/holidays-view.tsx` | t, totalBookings, ConflictWarning |
| `apps/web/modules/settings/my-account/profile-view.tsx` | usersAttributes, secondaryEmails, isSubmitting, Email, isDisabled, ... |
| `apps/web/modules/settings/outOfOffice/CreateOrEditOutOfOfficeModal.tsx` | oooForMembers, CreateOrEditOutOfOfficeEntryModal, setValue, isReasonListPending, setProfileRedirect, ... |
| `apps/web/modules/settings/security/password-view.tsx` | previousMetadata, previousValue, sessionMutation.onMutate |
| `apps/web/modules/shell/Kbar.tsx` | active, staticActions, push, KBarRoot, data, ... |
| `apps/web/modules/shell/banners/LayoutBanner.tsx` | BannerContainer |
| `apps/web/modules/shell/navigation/Navigation.tsx` | mobileNavigationBottomItems, bottomItems, useNavigationItems, Navigation, getNavigationItems, ... |
| `apps/web/modules/shell/navigation/useMobileMoreItems.ts` | publicPageUrl, useMobileMoreItems, filteredBottomNavItems, bottomNavItems, user, ... |
| `apps/web/modules/shell/user-dropdown/UserDropdown.test.tsx` | args, default |
| `apps/web/modules/users/components/InvalidAppCredentialsBanner.tsx` | InvalidAppCredentialBanners |
| `apps/web/modules/users/components/UserTable/PlatformManagedUsersTable.tsx` | data, avatarUrl, username, email, cols.accessorFn, ... |
| `apps/web/modules/users/components/UserTable/UserListTable.tsx` | attributeValues, avatarUrl, cell, name, cols.cell, ... |
| `apps/web/modules/users/lib/UserListTableUtils.ts` | ATTRIBUTE_IDS, headers, headerGroups, firstFourHeaders, headers, ... |
| `apps/web/pagesAndRewritePaths.ts` | allTopLevelRoutesExcludedFromOrgRewrite, getRegExpMatchingAllReservedRoutes, nextJsSpecialPaths, otherNonExistingRoutePrefixes, staticAssets, ... |
| `apps/web/playwright/lib/chart-helpers.ts` | expectAllChartsToLoad, chartCards, results, errorChartIds, failedCharts, ... |
| `apps/web/test/lib/getSchedule/expects.ts` | message |
| `external-call::stdlib:async` | async |
| `packages/app-store/_components/OmniInstallAppButton.tsx` | AppData |
| `packages/app-store/_utils/calendars/processExternalId.ts` | processExternalId, destinationCalendar |
| `packages/app-store/_utils/getBulkEventTypes.ts` | T, filteredEventTypes, eventTypes, filterEventTypesWhereLocationUpdateIsAllowed |
| `packages/app-store/_utils/getConnectedApps.ts` | onlyInstalled, getConnectedApps, variant, enabledApps, installCountPerApp, ... |
| `packages/app-store/_utils/getEnabledAppsFromCredentials.ts` | filteredApps, userIds, teamIds, credential, options, ... |
| `packages/app-store/closecom/lib/CrmService.ts` | customActivityTypeInstance, event, getContacts, createEvent, customActivityTypeInstanceData, ... |
| `packages/app-store/dailyvideo/zod.ts` | CalMeetingSession |
| `packages/app-store/delegationCredential.ts` | buildAllCredentials, getAllDelegatedCalendarCredentialsForUser, _args, getAllDelegationCredentialsForUserByAppSlug, _args |
| `packages/app-store/exchangecalendar/lib/CalendarService.ts` | deletedItemsFolder, promises, dateTo, calendars, view, ... |
| `packages/app-store/feishucalendar/lib/CalendarService.ts` | selectedCalendarIds, dateTo, busyData, queryIds, selectedCalendars, ... |
| `packages/app-store/googlecalendar/lib/CalendarService.ts` | convertFreeBusyToEventBusyDates, freeBusyResult |
| `packages/app-store/hubspot/lib/CrmService.ts` | getContacts, contacts, skipDueToFreeEmail, emailArray, auth, ... |
| `packages/app-store/larkcalendar/lib/CalendarService.ts` | dateFrom, params, getAvailability, queryIds, error, ... |
| `packages/app-store/locations.ts` | getOrganizerInputLocationTypes, result, organizerInputTypeLocations |
| `packages/app-store/office365calendar/lib/CalendarService.ts` | getRandomness |
| `packages/app-store/pipedrive-crm/lib/CrmService.ts` | result, emailArray, createContacts, contactsToCreate, results, ... |
| `packages/app-store/revolutpayment/__tests__/reconcile.test.ts` | boundValues, call, isSqlFragment, SqlFragmentLike, value |
| `packages/app-store/test-setup.ts` | default, args |
| `packages/app-store/types.d.ts` | AppCardApp, CredentialOwner |
| `packages/app-store/utils.ts` | getApps, getLocalAppMetadata, credentials, CredentialDataWithTeamName, filterOnCredentials, ... |
| `packages/app-store/zohocalendar/lib/CalendarService.ts` | data, getUnavailability, queryIds, respPrimary, startDate, ... |
| `packages/app-store/zohocalendar/types/ZohoCalendar.ts` | ZohoCalendarListResp |
| `packages/coss-ui/src/components/table.tsx` | TableRow, TableCell, TableHead, TableBody |
| `packages/emails/src/components/AppsStatus.tsx` | AppsStatus, props, t |
| `packages/emails/src/components/WhoInfo.tsx` | formattedPhoneNumber, PersonInfo, displayEmail, props, t, ... |
| `packages/emails/src/templates/DailyVideoDownloadTranscriptEmail.tsx` | DailyVideoDownloadTranscriptEmailProps, DailyVideoDownloadTranscriptEmail, image, props |
| `packages/emails/src/templates/MonthlyDigestEmail.tsx` | MonthlyDigestEmail, EventsDetails, EventsDetails, props |
| `packages/embeds/embed-core/src/embed-iframe/__tests__/react-hooks.test.ts` | eventType, expectedCount, expectEventCount, events, firedEvents |
| `packages/embeds/embed-core/src/types.ts` | BookerLayouts |
| `packages/features/apps/components/AppList.tsx` | onSuccessCallback, appSlug, locationType, setBulkUpdateModal, appsWithTeamCredentials, ... |
| `packages/features/auth/lib/checkAdminOrOwner.ts` | role, checkAdminOrOwner |
| `packages/features/availability/lib/getAggregatedAvailability/date-range-utils/filterRedundantDateRanges.ts` | searchAlgorithm, dateRanges, intervalNodes, intervalTree, sortedRanges, ... |
| `packages/features/availability/lib/getAggregatedAvailability/date-range-utils/mergeOverlappingDateRanges.test.ts` | createDateRange, end, start |
| `packages/features/availability/lib/getAggregatedAvailability/date-range-utils/mergeOverlappingDateRanges.ts` | nextRange, dateRanges, mergeOverlappingDateRanges, currentRange, i, ... |
| `packages/features/availability/lib/getAggregatedAvailability/getAggregatedAvailability.ts` | availability, getAggregatedAvailability, schedulingType, uniqueAndSortedDateRanges, fixedDateRanges, ... |
| `packages/features/availability/lib/getUserAvailability.ts` | _getUsersAvailability, userIds, availability, calculateOutOfOfficeRanges, params, ... |
| `packages/features/booking-audit/lib/service/__tests__/integration-utils.ts` | cleanupTestData, testData |
| `packages/features/bookingReport/repositories/PrismaBookingReportRepository.ts` | params, where, groupedByWatchlist, link, groupedByWatchlist, ... |
| `packages/features/bookings/Booker/hooks/useInitialFormValues.ts` | getStableHash, obj |
| `packages/features/bookings/lib/EventManager.test.ts` | data, buildVideoCredential, data, buildCalendarCredential, data, ... |
| `packages/features/bookings/lib/EventManager.ts` | booking, a, credentials, event, eventTypeAppMetadata, ... |
| `packages/features/bookings/lib/get-booking.ts` | customInputs, getResponsesFromOldBooking, rawBooking, responses |
| `packages/features/bookings/lib/getAllCredentialsForUsersOnEvent/refreshCredentials.ts` | credentials, _refreshCredentials, nonDelegationCredentials, delegationCredentials, refreshedDbCredentials |
| `packages/features/bookings/lib/getBookingFields.ts` | Fields |
| `packages/features/bookings/lib/getHostsAndGuests.ts` | email, booking, hostMap, id, addHost, ... |
| `packages/features/bookings/lib/getLocationOptionsForSelect.ts` | getLocationsOptionsForSelect, locations, t |
| `packages/features/bookings/lib/getLuckyUser.ts` | userRepository, allRRHostsCreatedInInterval, T, availableUserIds, intervalEndDate, ... |
| `packages/features/bookings/lib/handleNewBooking/createBooking.ts` | teamMembers, evt, getAttendeesData |
| `packages/features/bookings/lib/handleNewBooking/getLocationValuesForDb.ts` | sortUsersByDynamicList, TUser, users, dynamicUserList |
| `packages/features/bookings/lib/handleNewBooking/handleAppsStatus.ts` | calculateAggregatedAppsStatus, resultStatus, reqAppsStatus, aggregatedStatus |
| `packages/features/bookings/lib/handleNewBooking/loadAndValidateUsers.ts` | qualifiedHostsService, organizationId, firstUser, fixedHosts, qualifiedHostIds, ... |
| `packages/features/bookings/lib/handleNewBooking/loadUsers.ts` | users, dynamicUserList, users, error, hosts, ... |
| `packages/features/bookings/lib/isEventTypeLoggingEnabled.ts` | bookingLoggingUsername, isEnabled, validEventIds, isEventTypeLoggingEnabled, usernameOrTeamnamesList, ... |
| `packages/features/bookings/lib/reschedule/determineReschedulePreventionRedirect.ts` | isPastBookingRescheduleBehaviourToPreventBooking, teamId, configuredTeamIds |
| `packages/features/bookings/lib/service/RegularBookingService.ts` | computeTeamData, formatAvailabilitySnapshot, filteredUsers, data, teamMemberPromises, ... |
| `packages/features/bookings/repositories/AttendeeRepository.ts` | updateNoShow |
| `packages/features/bookings/repositories/BookingRepository.ts` | buildWhereClauseForActiveBookings, getAllBookingsForRoundRobin |
| `packages/features/calVideoSettings/repositories/CalVideoSettingsRepository.ts` | deleteCalVideoSettings, createOrUpdateCalVideoSettings, eventTypeId, CalVideoSettingsRepository, createCalVideoSettings |
| `packages/features/calendar-subscription/lib/cache/CalendarCacheEventRepository.interface.ts` | findAllBySelectedCalendarIdsBetween |
| `packages/features/calendar-subscription/lib/cache/CalendarCacheEventRepository.ts` | upsertMany, events |
| `packages/features/calendar-subscription/lib/cache/CalendarCacheWrapper.ts` | originalDurationMs, params, results, results, selectedCalendars, ... |
| `packages/features/calendars/lib/CalendarManager.ts` | ConnectedCalendar, e, getCalendarCredentialsWithoutDelegation, deduplicateCredentialsBasedOnSelectedCalendars, credentials, ... |
| `packages/features/calendars/lib/getCalendarsEvents.test.ts` | data, buildCalDAVCredential |
| `packages/features/calendars/lib/getCalendarsEvents.ts` | calendarToCredentialMap, calendarToCredentialMap, selectedCalendars, withCredentials, credential, ... |
| `packages/features/calendars/lib/getConnectedDestinationCalendars.ts` | _ensureNoConflictingNonDelegatedConnectedCalendar, T |
| `packages/features/conferencing/lib/videoClient.ts` | withCredentials, getBusyVideoTimes |
| `packages/features/credentials/repositories/CredentialRepository.ts` | findAllDelegationByTypeIncludeUserAndTake, delegationUserCredentials |
| `packages/features/crmManager/crmManager.ts` | crmService, contactSet, ignoreGuests, createdContacts, eventAttendees, ... |
| `packages/features/data-table/lib/dateRange.ts` | recalculateDateRange, endDate, startDate, filterValue |
| `packages/features/data-table/lib/separator.ts` | isSeparatorRow, TData, DataTableRow, SeparatorRow, row |
| `packages/features/data-table/lib/server.ts` | sorting, makeOrderBy |
| `packages/features/data-table/lib/types.ts` | FacetedValue, DateRangeFilterValue |
| `packages/features/data-table/lib/utils.ts` | isDateRangeFilterValue, filterValue |
| `packages/features/di/containers/QualifiedHosts.ts` | QualifiedHost, getQualifiedHostsService, QualifiedHostsResult, QualifiedHostsService |
| `packages/features/di/di.ts` | TClass, bindModuleToClassOnToken, depsObject |
| `packages/features/di/modules/OrgMembershipLookup.ts` | findFirstOrganizationIdForUser |
| `packages/features/di/modules/QualifiedHosts.ts` | schedulingType, qualifiedHost, contactOwnerEmail, routedTeamMemberIds, args, ... |
| `packages/features/di/watchlist/containers/watchlist.ts` | permissionCheckService, getOrganizationWatchlistQueryService, watchlistRepo, userRepo |
| `packages/features/embed/lib/buildCssVarsPerTheme.ts` | cssVarsPerTheme, VALUE_WHEN_WE_DONT_WANT_IT_IN_API, _buildCssVarsPerTheme |
| `packages/features/eventtypes/components/BulkEditDefaultForEventsModal.tsx` | form, BulkEditDefaultForEventsModal, eventTypesSelected, t, isButtonDisabled |
| `packages/features/eventtypes/components/CheckedTeamSelect.tsx` | newValueAllGroups, handleSelectChange, otherGroupsHosts, newValue, CheckedSelectOption |
| `packages/features/eventtypes/components/dialogs/HostEditDialogs.tsx` | updateHostWeight, setPriority, otherGroupsHosts, hostGroups, updatedOptions, ... |
| `packages/features/eventtypes/components/tabs/limits/EventLimitsTab.tsx` | IntervalLimitsManager, rest, control, addLimit, watchIntervalLimits, ... |
| `packages/features/eventtypes/lib/defaultEvents.ts` | combinedUsername, getUsernameSlugLink, slugLink |
| `packages/features/eventtypes/lib/getEventTypesByViewer.ts` | userProfile, PermissionCheckService, _orgSlug, filterBySchedulingTypes, bookerUrl, ... |
| `packages/features/eventtypes/lib/getPublicEvent.ts` | enrichedUsers, getEventTypeHosts, usersAsHosts, enrichedHosts |
| `packages/features/eventtypes/lib/types.ts` | TeamMember |
| `packages/features/feature-opt-in/services/FeatureOptInService.ts` | nonOrgAdminTeams, adminTeamNames, adminTeamIds, isOrgAdmin, userId, ... |
| `packages/features/filters/lib/getTeamsFiltersFromQuery.ts` | filters, isUpIdFilterPresent, getTeamsFiltersFromQuery, query, isUserIdFilterPresent |
| `packages/features/filters/lib/hasFilter.ts` | filters, hasFilter |
| `packages/features/flags/features.repository.mock.ts` | getUserFeaturesStatus, slugs, _userId |
| `packages/features/form-builder/widgets.tsx` | SelectWidget, optionsFromList, MultiSelectWidget, selectItems, selectItems, ... |
| `packages/features/handleMarkNoShow.ts` | attendeeRepository, updatePromises, failedMessage, attendee, results, ... |
| `packages/features/hashedLink/lib/repository/HashedLinkRepository.ts` | eventTypeId, linkIds, findLinksWithEventTypeDetails, findLinksByEventTypeId |
| `packages/features/hashedLink/lib/service/HashedLinkService.ts` | listLinksByEventType, eventTypeId |
| `packages/features/host/repositories/HostLocationRepository.ts` | prismaClient, HostLocationRepository, upsertMany, locations, constructor |
| `packages/features/membership/repositories/MembershipRepository.ts` | createMany, memberships, listAcceptedTeamMemberIds, teamMemberIds, data |
| `packages/features/ooo/repositories/PrismaOOORepository.ts` | findOOOEntriesInInterval |
| `packages/features/profile/repositories/ProfileRepository.ts` | createMany, createManyPromise, profiles, createManyForExistingUsers, i, ... |
| `packages/features/schedules/components/DateOverrideList.tsx` | unsortedFieldArrayMap, isPlatform, sortByDate, b, t, ... |
| `packages/features/schedules/lib/date-ranges.ts` | ProcessedDateRange, groupedOOO, userRange, buildDateRanges, commonRange, ... |
| `packages/features/schedules/repositories/ScheduleRepository.ts` | findScheduleByIdForOwnershipCheck, schedule |
| `packages/features/tasker/internal-tasker.ts` | task, id, cancel |
| `packages/features/tasker/repository.ts` | updatedScheduledAt, failedAttemptTime, succeed, retry, taskId |
| `packages/features/tasker/task-processor.ts` | tasksPromises, settled, succeded, failed, tasks, ... |
| `packages/features/tasker/tasks/analytics/handleAnalyticsEvents.ts` | HandleAnalyticsEventsProps |
| `packages/features/tasker/tasks/crm/createCRMEvent.ts` | handleErrors, errorMsgs, hasAnyRetryableErrors |
| `packages/features/troubleshooter/components/CalendarToggleContainerComponent.tsx` | props, CalendarToggleItemProps, hasConnectedCalendars, CalendarToggleItem, badgeStatus, ... |
| `packages/features/url-shortener/IUrlShortenerProvider.ts` | ShortenOptions, ShortenResult |
| `packages/features/url-shortener/providers/DubShortener.ts` | urls, shortenMany, options, dubResults, linksToShorten, ... |
| `packages/features/url-shortener/providers/NoopShortener.ts` | shortenMany, _options, urls |
| `packages/features/url-shortener/providers/SinkClient.ts` | results, createMany, promises, error, options, ... |
| `packages/features/url-shortener/providers/SinkShortener.ts` | error, results, _options, shortenMany, urls |
| `packages/features/users/lib/getRoutedUsers.ts` | T, User, BaseUserWithCredentialPayload, BaseUser, Host, ... |
| `packages/features/users/repositories/UserRepository.ts` | findUsersByIds, organizations, acceptedOrgMemberships, pendingTeamMemberships, users, ... |
| `packages/features/users/users.repository.interface.ts` | findUserTeams |
| `packages/features/watchlist/lib/repository/IWatchlistRepository.ts` | findEntriesByIds, findEntryWithAuditAndReports, findAllEntriesWithLatestAudit, bulkDeleteEntries |
| `packages/features/watchlist/lib/repository/WatchlistRepository.ts` | where, rows, params, findOrgAndGlobalEntries, rows, ... |
| `packages/features/watchlist/lib/service/AdminWatchlistOperationsService.ts` | BulkDismissReportsResult, BulkDeleteWatchlistEntriesResult, entries, BulkDeleteWatchlistEntriesInput, result, ... |
| `packages/features/watchlist/lib/service/AdminWatchlistQueryService.ts` | userIds, userMap, rowsWithCreators, ListWatchlistEntriesInput, meta, ... |
| `packages/features/watchlist/lib/service/OrganizationWatchlistQueryService.ts` | _args, checkReadPermission, hasPermission, users, getWatchlistEntryDetails, ... |
| `packages/features/watchlist/lib/service/WatchlistService.ts` | listAllSystemEntries, globalEntries, allOrgEntries |
| `packages/features/watchlist/operations/filter-blocked-users.controller.ts` | execute, span, organizationId, filterBlockedUsers, T, ... |
| `packages/features/webhooks/lib/infrastructure/mappers/WebhookOutputMapper.ts` | prismaWebhooks, toWebhookList |
| `packages/features/webhooks/lib/repository/WebhookRepository.ts` | user, _args, appId, _args, getTeamIdsWithPermission, ... |
| `packages/features/webhooks/lib/scheduleTrigger.ts` | addedNoShowTriggers, promise, updatedEventTriggers, bookings, webhook, ... |
| `packages/lib/CalEventParser.ts` | t, appsStatus, getAppsStatus |
| `packages/lib/CalendarService.ts` | fetchObjectsWithOptionalExpand, flatResult, resolvedPromises, filteredCalendars, fulfilledPromises, ... |
| `packages/lib/CloseCom.ts` | CloseComCustomFieldCreateResponse, CloseComCustomActivityFieldGet, search, contactEmails, contact.search, ... |
| `packages/lib/CloseComeUtils.ts` | fields, getCustomFieldsIds, activityType, customActivities, event, ... |
| `packages/lib/OgImages.tsx` | config, Meeting, names, attendees, avatars, ... |
| `packages/lib/bookings/hostGroupUtils.ts` | isRRWeightsEnabled, groupId, hostA, priorityB, hostB, ... |
| `packages/lib/builders/CalendarEvent/builder.ts` | getTeamMembers, teamMemberPromises, buildTeamMembers, members |
| `packages/lib/crypto/keyring.ts` | entries, stableJson, value, keys |
| `packages/lib/csvUtils.ts` | filename, csvString, headers, sanitizeValue, objectsToCsv, ... |
| `packages/lib/cva/cva.ts` | nonArrayOptions, cartesianProductOfAllArrays, variants, allKeysThatAreArrays, ValidVariantTypes, ... |
| `packages/lib/defaultAvatarImage.ts` | getPlaceholderAvatar, name, avatar |
| `packages/lib/delegationCredential.ts` | isDelegationCredential, buildNonDelegationCredentials, T, credentials |
| `packages/lib/getAvatarUrl.ts` | getUserAvatarUrl, user |
| `packages/lib/getBooking.tsx` | customInputs, rawBooking, responses, getResponsesFromOldBooking |
| `packages/lib/holidays/HolidayService.ts` | getSupportedCountries |
| `packages/lib/hooks/useDebounce.ts` | useDebounce, T, debouncedValue, setDebouncedValue, delay, ... |
| `packages/lib/intervalLimits/validateIntervalLimitOrder.ts` | validateIntervalLimitOrder, validationOrderWithoutMissing, sorted, input |
| `packages/lib/intervalTree.ts` | getEnd, items, T, createIntervalNodes, getStart |
| `packages/lib/parse-dates.ts` | count, dateStrings, restRecurringEvent, language, startUtcOffset, ... |
| `packages/lib/schedules/transformers/for-atom.ts` | schedule, transformAvailabilityForAtom, schedule, result, transformScheduleToAvailabilityForAtom |
| `packages/lib/server/getServerErrorFromUnknown.ts` | parseZodErrorIssues, issues |
| `packages/platform/atoms/connect/OAuthConnect.tsx` | isConnectedCalendarsLoading, ConnectedCalendarsTooltip, connectedCalendars |
| `packages/platform/atoms/event-types/hooks/useEventTypeForm.ts` | getDirtyFields, t, handleSubmit, periodDates, useEventTypeForm, ... |
| `packages/platform/atoms/src/components/ui/use-toast.ts` | Action |
| `packages/platform/libraries/app-store.ts` | _args, enrichUserWithDelegationConferencingCredentialsWithoutOrgId |
| `packages/platform/types/bookings/2024-08-13/inputs/location.input.ts` | validate, message, location, errors, ClassType, ... |
| `packages/platform/types/bookings/2024-08-13/inputs/update-location.input.ts` | validate, type, instance, location, message, ... |
| `packages/platform/types/event-types/event-types_2024_06_14/inputs/booker-layouts.input.ts` | validationOptions, validValues, IsValidLayout, LayoutValidator, defaultMessage |
| `packages/platform/types/event-types/event-types_2024_06_14/outputs/locations.output.ts` | locations, type, OutputLocationValidator_2024_06_14, location, ValidateOutputLocations_2024_06_14, ... |
| `packages/platform/types/utils/RequiresOneOfPropertiesWhenNotDisabled.ts` | value, validator.validate, hasAtLeastOneOtherProperty, obj, otherProperties |
| `packages/testing/src/lib/bookingScenario/bookingScenario.ts` | getDefaultBookingFields |
| `packages/testing/src/lib/bookingScenario/expects.ts` | calEvent, expectSuccessfulCalendarEventCreationInCalendar, createEventCall, credential, i, ... |
| `packages/testing/src/lib/webhookProducer.ts` | resetMockWebhookProducer, fn, mock |
| `packages/trpc/server/routers/loggedInViewer/eventTypeOrder.handler.ts` | user, allEventTypes, allEventTypeIds, eventTypeOrderHandler |
| `packages/trpc/server/routers/loggedInViewer/teamsAndUserProfilesQuery.handler.ts` | hasPermission, teamsAndUserProfilesQuery, _args, permissionService, hasPermissionForFiltered, ... |
| `packages/trpc/server/routers/viewer/admin/getTeamsForFeature.handler.ts` | cursor, prisma, limit, assignedTeamIds, teams, ... |
| `packages/trpc/server/routers/viewer/apps/integrations.handler.ts` | integrationsHandler, user |
| `packages/trpc/server/routers/viewer/apps/listLocal.handler.ts` | listLocalHandler, category, prisma, localApps, dbApps |
| `packages/trpc/server/routers/viewer/apps/queryForDependencies.handler.ts` | dependencyData, queryForDependenciesHandler |
| `packages/trpc/server/routers/viewer/apps/saveKeys.handler.ts` | localApps, keysSchema, keys, appMetadata, saveKeysHandler |
| `packages/trpc/server/routers/viewer/apps/toggle.handler.ts` | translations, eventTypesWithApp, enabled, appMetadata, app, ... |
| `packages/trpc/server/routers/viewer/availability/calendarOverlay.handler.ts` | uniqueCredentialIds, calendarOverlayHandler, nonDelegationCredentials, composedSelectedCalendars, credentials, ... |
| `packages/trpc/server/routers/viewer/availability/team/listTeamAvailability.handler.ts` | schedule, timeZone, member, dateTo, Member, ... |
| `packages/trpc/server/routers/viewer/bookings/get.handler.ts` | bookings, kysely, TBooking, uniqueAttendeeIds, parentEventTypeIds, ... |
| `packages/trpc/server/routers/viewer/calendars/setDestinationCalendar.handler.ts` | firstConnectedCalendar, allCals, integration, getFirstConnectedCalendar, matchingCalendars, ... |
| `packages/trpc/server/routers/viewer/eventTypes/getActiveOnOptions.handler.ts` | teamId, _args, _args, parentOrgHasLockedEventTypes, shouldIncludeTeamOptions, ... |
| `packages/trpc/server/routers/viewer/eventTypes/getHashedLinks.handler.ts` | privateLinkService, privateLinksRepo, validLinks, hashedLinks, linkIds, ... |
| `packages/trpc/server/routers/viewer/eventTypes/getHostsWithLocationOptions.handler.ts` | transformHostsToResponse, enrichedUsers, hosts, HostWithLocationOptions, appMetadataBySlug |
| `packages/trpc/server/routers/viewer/eventTypes/heavy/duplicate.handler.ts` | newSlug, _id, locations, secondaryEmailId, newHashedLinksData, ... |
| `packages/trpc/server/routers/viewer/eventTypes/heavy/update.handler.ts` | maxActiveBookingsPerBooker, children, data, privateLinksService, newDescription, ... |
| `packages/trpc/server/routers/viewer/eventTypes/types.ts` | TUpdateInputSchema |
| `packages/trpc/server/routers/viewer/eventTypes/util.ts` | cInputsToUpdate, eventTypeId, handleCustomInputs, ensureEmailOrPhoneNumberIsPresent, cInputsToCreate, ... |
| `packages/trpc/server/routers/viewer/eventTypes/utils/transformUtils.ts` | teamSlug, getBookerBaseUrlSync, teamParentMetadata, team, effectiveRole, ... |
| `packages/trpc/server/routers/viewer/me/getUserTopBanners.handler.ts` | userCredentials, calendarCredentials, _checkInvalidGoogleCalendarCredentials, connectedCalendars |
| `packages/trpc/server/routers/viewer/ooo/outOfOfficeEntriesList.handler.ts` | t, cursor, reportingUserIds, teamMembers, endDateFilterStartRange, ... |
| `packages/trpc/server/routers/viewer/slots/util.ts` | _getUsersWithCredentials, _enrichUsersWithData |
| `packages/trpc/server/routers/viewer/webhook/create.handler.ts` | error, _webhookId, validation, newWebhook, webhookData, ... |
| `packages/types/Calendar.d.ts` | CalendarFetchMode |
| `packages/types/Credential.d.ts` | CredentialForCalendarService |
| `packages/types/CrmService.d.ts` | ContactCreateInput |
| `packages/ui/components/avatar/UserAvatar.tsx` | UserAvatar, indicatorSize, props, organization, rest, ... |
| `packages/ui/components/avatar/UserAvatarGroup.tsx` | rest, setItems, items, props, UserAvatarGroup, ... |
| `packages/ui/components/avatar/UserAvatarGroupWithOrg.tsx` | disableHref, isEmbed, UserAvatarGroupWithOrg, users, items, ... |
| `packages/ui/components/breadcrumb/Breadcrumb.tsx` | childrenSeparated, Breadcrumb, childrenArray |
| `packages/ui/components/form/inputs/HintOrErrors.tsx` | formState, fieldErrors, methods, T, HintsOrErrors |
| `packages/ui/components/table/TableActions.tsx` | TableActions |
| `packages/ui/components/table/TableExamples.tsx` | TableNewExampleComponent |
| `packages/ui/components/test-setup.tsx` | args, default |

## Entry Points

- `apps/web/modules/settings/outOfOffice/CreateOrEditOutOfOfficeModal.tsx::CreateOrEditOutOfOfficeEntryModal`
- `apps/web/modules/settings/my-account/profile-view.tsx::ProfileForm`

## Connected Communities

- **packages/lib +68 dirs** (79 cross-edges)
- **users/validators +43 dirs** (59 cross-edges)
- **packages/lib +30 dirs · safeStringify** (34 cross-edges)
- **tabs/advanced +144 dirs** (31 cross-edges)
- **bookings/components +105 dirs** (28 cross-edges)
- **components/locations +29 dirs** (27 cross-edges)
- **src/templates +18 dirs** (24 cross-edges)
- **packages/lib +30 dirs · add** (21 cross-edges)
- **lib/payment +12 dirs · GetAccountRecordsForRRSkip** (16 cross-edges)
- **bookings/lib +25 dirs** (15 cross-edges)
- **lib/handleNewBooking +25 dirs** (14 cross-edges)
- **packages/lib +137 dirs** (14 cross-edges)
- **emails/templates +21 dirs** (14 cross-edges)
- **embed-core/src +14 dirs** (13 cross-edges)
- **packages/lib +33 dirs** (12 cross-edges)
- **lib/handleNewBooking +47 dirs** (11 cross-edges)
- **types +49 dirs** (10 cross-edges)
- **atoms/hooks +32 dirs** (10 cross-edges)
- **packages/lib +35 dirs** (9 cross-edges)
- **builders/CalendarEvent +14 dirs** (9 cross-edges)
- **bookings/components +42 dirs** (9 cross-edges)
- **embed-core/src +23 dirs** (8 cross-edges)
- **viewer/eventTypes +27 dirs** (8 cross-edges)
- **watchlist/operations +22 dirs** (8 cross-edges)
- **signup/utils +26 dirs** (8 cross-edges)
- **bookings/components +28 dirs** (7 cross-edges)
- **. +39 dirs** (6 cross-edges)
- **packages/lib +5 dirs · warn** (5 cross-edges)
- **web/playwright +24 dirs** (4 cross-edges)
- **lib/service +30 dirs** (4 cross-edges)
- **packages/lib +12 dirs** (4 cross-edges)
- **src/components +11 dirs** (4 cross-edges)
- **zohocalendar/lib** (4 cross-edges)
- **components/filters +9 dirs** (4 cross-edges)
- **_utils/oauth +18 dirs** (3 cross-edges)
- **packages/lib +5 dirs · callbacks.signIn** (3 cross-edges)
- **calendars/lib +2 dirs** (3 cross-edges)
- **app-store +3 dirs · checkInvalidAppCredentials** (3 cross-edges)
- **app-store/_utils +1 dirs · getCrmService** (3 cross-edges)
- **packages/lib +5 dirs · getAvailability** (3 cross-edges)
- **components/dialog +48 dirs** (3 cross-edges)
- **eventtypes/lib +3 dirs** (3 cross-edges)
- **booking/actions +7 dirs** (3 cross-edges)
- **. +9 dirs** (3 cross-edges)
- **dailyvideo/lib +6 dirs** (3 cross-edges)
- **lib/repository · findMany** (2 cross-edges)
- **2024-04-15/inputs +5 dirs** (2 cross-edges)
- **features · findByUpIdWithAuth** (2 cross-edges)
- **features/tasker +2 dirs · editHandler** (2 cross-edges)
- **routers/publicViewer +16 dirs** (2 cross-edges)
- **app-store +2 dirs · getUsersCredentialsIncludeServi…** (2 cross-edges)
- **packages/lib +6 dirs** (2 cross-edges)
- **2024-08-13/services +21 dirs** (2 cross-edges)
- **embed-core/src +7 dirs** (2 cross-edges)
- **hashedLink/lib · handleMultiplePrivateLinks** (2 cross-edges)
- **stripepayment/lib +4 dirs** (2 cross-edges)
- **bookings/components +6 dirs** (2 cross-edges)
- **features/profile · createAProfileForAnExistingUser** (2 cross-edges)
- **2024-08-13/services +3 dirs** (2 cross-edges)
- **daily-webhook/tests +1 dirs** (2 cross-edges)
- **app-store +1 dirs · getMessageForOrganizer** (1 cross-edges)
- **teams/teams +1 dirs** (1 cross-edges)
- **weeklyview/components +3 dirs** (1 cross-edges)
- **bookings/repositories +7 dirs** (1 cross-edges)
- **Booker/hooks +4 dirs** (1 cross-edges)
- **guards/permissions +8 dirs** (1 cross-edges)
- **packages/lib +19 dirs** (1 cross-edges)
- **hooks +12 dirs** (1 cross-edges)
- **apps/components +10 dirs** (1 cross-edges)
- **viewer/eventTypes +4 dirs** (1 cross-edges)
- **calendars/lib · convertOffsetToIanaTimezone** (1 cross-edges)
- **blocklist/components +22 dirs** (1 cross-edges)
- **eventtypes/lib · compareMembership** (1 cross-edges)
- **hubspot/lib +2 dirs** (1 cross-edges)
- **features · getSubscribers** (1 cross-edges)
- **. +4 dirs · useTabsNavigations** (1 cross-edges)
- **bookingReport/repositories** (1 cross-edges)
- **selectedCalendar/repositories · updateById** (1 cross-edges)
- **giphy/api +30 dirs** (1 cross-edges)
- **apps/components +3 dirs** (1 cross-edges)
- **platform · Bookings · useBookings** (1 cross-edges)
- **. +13 dirs** (1 cross-edges)
- **. +5 dirs · contains** (1 cross-edges)
- **lib/repository +4 dirs** (1 cross-edges)
- **packages/lib · searchContaining** (1 cross-edges)
- **viewer/eventTypes · handlePeriodType** (1 cross-edges)
- **src/components +1 dirs · getRecurringWhen** (1 cross-edges)
- **crypto · decryptSecret** (1 cross-edges)
- **embed-core/src +10 dirs** (1 cross-edges)
- **features · unlockSignupUser** (1 cross-edges)
- **calendars/services +7 dirs** (1 cross-edges)
- **web/app +89 dirs** (1 cross-edges)
- **host/services +2 dirs · searchTeamMembers** (1 cross-edges)
- **server +23 dirs** (1 cross-edges)
- **app-store +5 dirs** (1 cross-edges)
- **external-call::stdlib:@calcom +2 dirs** (1 cross-edges)
- **packages/lib · parseZone** (1 cross-edges)
- **. +3 dirs · validateUrlCore** (1 cross-edges)
- **v2/src · getBusyTimes** (1 cross-edges)
- **. +3 dirs · fetchWebexApi** (1 cross-edges)
- **components/locations +1 dirs · DefaultEventLocationTypeEnum** (1 cross-edges)
- **app-store +2 dirs · getNormalizedHostsWithDelegatio…** (1 cross-edges)
- **packages/lib +1 dirs · Office365CalendarService** (1 cross-edges)
- **busyTimes/services +3 dirs** (1 cross-edges)
- **event-types/components +1 dirs · generateHashedLink** (1 cross-edges)

## How to Explore

```
analyze(operation:"communities", id:"community-723")
explore(operation:"context", task:"understand packages/lib +191 dirs", format:"gcx")
relations(operation:"usages", target:{symbol:"apps/web/modules/settings/outOfOffice/CreateOrEditOutOfOfficeModal.tsx::CreateOrEditOutOfOfficeEntryModal"}, format:"gcx")
```

_`format: "gcx"` returns the [GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27% fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or the Go `github.com/gortexhq/gcx-go` package decode either._
