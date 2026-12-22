---
name: gortex-bookings-components-105-dirs
description: "Work in the bookings/components +105 dirs area — 1041 symbols across 168 files (68% cohesion)"
---

# bookings/components +105 dirs

1041 symbols | 168 files | 68% cohesion

## When to Use

Use this skill when working on files in:
- `apps/web/app/(use-page-wrapper)/(main-nav)/availability/loading.tsx`
- `apps/web/app/(use-page-wrapper)/(main-nav)/availability/skeleton.tsx`
- `apps/web/app/(use-page-wrapper)/(main-nav)/event-types/error.tsx`
- `apps/web/app/(use-page-wrapper)/(main-nav)/event-types/loading.tsx`
- `apps/web/app/(use-page-wrapper)/(main-nav)/event-types/skeleton.tsx`
- `apps/web/app/(use-page-wrapper)/auth/verify-email/page.tsx`
- `apps/web/app/(use-page-wrapper)/event-types/[type]/error.tsx`
- `apps/web/app/(use-page-wrapper)/settings/(admin-layout)/admin/users/[id]/edit/error.tsx`
- `apps/web/app/(use-page-wrapper)/settings/(settings-layout)/SettingsLayoutAppDirClient.tsx`
- `apps/web/app/(use-page-wrapper)/settings/(settings-layout)/developer/api-keys/loading.tsx`
- `apps/web/app/(use-page-wrapper)/settings/(settings-layout)/developer/webhooks/(with-loader)/loading.tsx`
- `apps/web/app/(use-page-wrapper)/settings/(settings-layout)/my-account/appearance/loading.tsx`
- `apps/web/app/(use-page-wrapper)/settings/(settings-layout)/my-account/calendars/loading.tsx`
- `apps/web/app/(use-page-wrapper)/settings/(settings-layout)/my-account/conferencing/loading.tsx`
- `apps/web/app/(use-page-wrapper)/settings/(settings-layout)/my-account/general/loading.tsx`
- `apps/web/app/(use-page-wrapper)/settings/(settings-layout)/my-account/profile/loading.tsx`
- `apps/web/app/(use-page-wrapper)/video/no-meeting-found/page.tsx`
- `apps/web/app/cache/path/settings/my-account/index.ts`
- `apps/web/components/AddToHomescreen.tsx`
- `apps/web/components/apps/App.tsx`
- `apps/web/components/apps/AppPage.tsx`
- `apps/web/components/apps/CalendarListContainer.tsx`
- `apps/web/components/apps/DestinationCalendarSettingsWebWrapper.tsx`
- `apps/web/components/apps/alby/Setup.tsx`
- `apps/web/components/apps/installation/ConfigureStepCard.tsx`
- `apps/web/components/apps/installation/EventTypeConferencingAppSettings.tsx`
- `apps/web/components/apps/installation/EventTypesStepCard.tsx`
- `apps/web/components/apps/layouts/AppsLayout.tsx`
- `apps/web/components/apps/layouts/InstalledAppsLayout.tsx`
- `apps/web/components/apps/paypal/Setup.tsx`
- `apps/web/components/apps/revolutpayment/RevolutPaymentComponent.tsx`
- `apps/web/components/auth/TwoFactor.tsx`
- `apps/web/components/booking/AcceptBookingButton.tsx`
- `apps/web/components/booking/BookingListItem.tsx`
- `apps/web/components/booking/RejectBookingButton.tsx`
- `apps/web/components/booking/hooks/useBookingConfirmation.tsx`
- `apps/web/components/booking/types.ts`
- `apps/web/components/dialog/WrongAssignmentDialog.tsx`
- `apps/web/components/getting-started/components/AppConnectionItem.tsx`
- `apps/web/components/getting-started/components/CreateEventsOnCalendarSelect.tsx`
- `apps/web/components/getting-started/steps-views/ConnectCalendars.tsx`
- `apps/web/components/getting-started/steps-views/ConnectedVideoStep.tsx`
- `apps/web/components/getting-started/steps-views/SetupAvailability.tsx`
- `apps/web/components/security/TwoFactorAuthSection.tsx`
- `apps/web/components/setup/AdminUser.tsx`
- `apps/web/components/ui/AuthContainer.tsx`
- `apps/web/lib/QueryCell.tsx`
- `apps/web/lib/booking/assignmentReasonBadgeTitleMap.ts`
- `apps/web/modules/apps/apps-view.tsx`
- `apps/web/modules/apps/categories/categories-view.tsx`
- `apps/web/modules/apps/components/AdminAppsList.tsx`
- `apps/web/modules/apps/components/Categories.tsx`
- `apps/web/modules/apps/components/ConferencingAppsViewWebWrapper.tsx`
- `apps/web/modules/apps/components/DisconnectIntegration.tsx`
- `apps/web/modules/apps/components/PopularAppsSlider.tsx`
- `apps/web/modules/apps/components/RecentAppsSlider.tsx`
- `apps/web/modules/apps/components/Slider.tsx`
- `apps/web/modules/apps/installed/[category]/installed-category-view.tsx`
- `apps/web/modules/auth/forgot-password/[id]/forgot-password-single-view.tsx`
- `apps/web/modules/auth/hooks/useLastUsed.tsx`
- `apps/web/modules/auth/hooks/useRedirectToOnboardingIfNeeded.tsx`
- `apps/web/modules/auth/login-view.tsx`
- `apps/web/modules/auth/logout-view.tsx`
- `apps/web/modules/auth/setup-view.tsx`
- `apps/web/modules/auth/verify-email-change-view.tsx`
- `apps/web/modules/auth/verify-email-view.tsx`
- `apps/web/modules/availability/availability-view.tsx`
- `apps/web/modules/availability/troubleshoot/troubleshoot-view.tsx`
- `apps/web/modules/blocklist/components/PendingReportsTable.tsx`
- `apps/web/modules/booking-audit/components/BookingHistory.tsx`
- `apps/web/modules/bookings/components/BookingDetailsSheet.tsx`
- `apps/web/modules/bookings/components/BookingList.tsx`
- `apps/web/modules/bookings/components/BookingListContainer.tsx`
- `apps/web/modules/bookings/components/BookingSuccessCard.tsx`
- `apps/web/modules/bookings/components/DecoyBookingSuccessCard.tsx`
- `apps/web/modules/bookings/components/DryRunMessage.tsx`
- `apps/web/modules/bookings/components/JoinMeetingButton.tsx`
- `apps/web/modules/bookings/components/SlotSelectionModalHeader.tsx`
- `apps/web/modules/bookings/components/Unavailable.tsx`
- `apps/web/modules/bookings/components/UnconfirmedBookingBadge.tsx`
- `apps/web/modules/bookings/hooks/useListNavigationCapabilities.ts`
- `apps/web/modules/bookings/hooks/usePaymentStatus.ts`
- `apps/web/modules/bookings/store/bookingDetailsSheetStore.tsx`
- `apps/web/modules/bookings/views/booking-dry-run-success-view.tsx`
- `apps/web/modules/bookings/views/bookings-single-view.tsx`
- `apps/web/modules/calendars/components/SelectedCalendarsSettingsWebWrapper.tsx`
- `apps/web/modules/connect-and-join/connect-and-join-view.tsx`
- `apps/web/modules/event-types/components/EmptyPage.tsx`
- `apps/web/modules/event-types/components/locations/HostLocations.tsx`
- `apps/web/modules/event-types/components/tabs/availability/EventAvailabilityTabWebWrapper.tsx`
- `apps/web/modules/event-types/views/event-types-listing-view.tsx`
- `apps/web/modules/filters/components/FilterResults.tsx`
- `apps/web/modules/maintenance/maintenance-view.tsx`
- `apps/web/modules/more/more-page-view.tsx`
- `apps/web/modules/onboarding/components/RoleSelector.tsx`
- `apps/web/modules/onboarding/hooks/useSubmitOnboarding.ts`
- `apps/web/modules/onboarding/personal/_components/InstallableAppCard.tsx`
- `apps/web/modules/onboarding/personal/_components/OnboardingLayout.tsx`
- `apps/web/modules/onboarding/personal/_components/SkipButton.tsx`
- `apps/web/modules/settings/developer/api-keys-view.tsx`
- `apps/web/modules/settings/developer/oauth-clients-view.tsx`
- `apps/web/modules/settings/my-account/components/AddCalendarButton.tsx`
- `apps/web/modules/settings/my-account/holidays-view.tsx`
- `apps/web/modules/settings/oauth/create/NewOAuthClientButton.tsx`
- `apps/web/modules/settings/outOfOffice/CreateNewOutOfOfficeEntryButton.tsx`
- `apps/web/modules/settings/outOfOffice/OutOfOfficeEntriesList.tsx`
- `apps/web/modules/settings/outOfOffice/OutOfOfficeToggleGroup.tsx`
- `apps/web/modules/settings/security/password-view.tsx`
- `apps/web/modules/shell/DynamicModals.tsx`
- `apps/web/modules/shell/Kbar.tsx`
- `apps/web/modules/shell/Shell.tsx`
- `apps/web/modules/troubleshooter/components/AvailabilitySchedulesContainer.tsx`
- `apps/web/modules/troubleshooter/components/CalendarToggleContainer.tsx`
- `apps/web/modules/troubleshooter/components/ConnectedAppsContainer.tsx`
- `apps/web/modules/troubleshooter/components/EventTypeSelect.tsx`
- `apps/web/modules/troubleshooter/components/TroubleshooterSidebar.tsx`
- `apps/web/modules/upgrade/upgrade-view.tsx`
- `apps/web/modules/users/components/AdminPasswordBanner.test.tsx`
- `apps/web/modules/users/components/CalendarCredentialBanner.tsx`
- `apps/web/modules/users/components/InvalidAppCredentialsBanner.tsx`
- `apps/web/modules/users/components/UserTable/InviteMemberModal.tsx`
- `apps/web/modules/users/components/UsersTable.tsx`
- `apps/web/modules/users/components/VerifyEmailBanner.tsx`
- `apps/web/modules/users/views/users-add-view.tsx`
- `apps/web/modules/users/views/users-edit-view.tsx`
- `apps/web/modules/videos/views/videos-meeting-ended-single-view.tsx`
- `apps/web/modules/videos/views/videos-meeting-not-started-single-view.tsx`
- `apps/web/modules/videos/views/videos-no-meeting-found-single-view.tsx`
- `apps/web/modules/webhooks/views/webhook-test-header.tsx`
- `packages/app-store/AppDependencyComponent.tsx`
- `packages/app-store/InstallAppButtonWithoutPlanCheck.tsx`
- `packages/app-store/_components/AppNotInstalledMessage.tsx`
- `packages/app-store/templates/general-app-settings/components/AppSettingsInterface.tsx`
- `packages/app-store/weather_in_your_calendar/components/AppSettingsInterface.tsx`
- `packages/app-store/zapier/components/AppSettingsInterface.tsx`
- `packages/features/apps/components/DisconnectIntegrationModal.tsx`
- `packages/features/flags/context/provider.ts`
- `packages/features/schedules/components/ScheduleComponent.tsx`
- `packages/features/troubleshooter/components/CalendarToggleContainerComponent.tsx`
- `packages/features/troubleshooter/components/EventScheduleItemComponent.tsx`
- `packages/features/troubleshooter/components/EventTypeSelectComponent.tsx`
- `packages/features/troubleshooter/components/TroubleshooterListItemContainer.tsx`
- `packages/lib/hooks/useLocale.ts`
- `packages/platform/atoms/connect/OAuthConnect.tsx`
- `packages/platform/atoms/connect/google/GcalConnect.tsx`
- `packages/platform/atoms/connect/outlook/OutlookConnect.tsx`
- `packages/platform/atoms/connect/stripe/StripeConnect.tsx`
- `packages/platform/atoms/destination-calendar/DestinationCalendar.tsx`
- `packages/platform/atoms/destination-calendar/DestinationReminderSelector.tsx`
- `packages/platform/atoms/event-types/wrappers/ListEventTypesPlatformWrapper.tsx`
- `packages/platform/atoms/hooks/connect/useCheck.ts`
- `packages/platform/atoms/hooks/event-types/private/useDeleteEventTypeById.ts`
- `packages/platform/atoms/troubleshooter/sidebar/TroubleshooterSidebar.tsx`
- `packages/trpc/components/QueryCell.tsx`
- `packages/trpc/react/hooks/useEmailVerifyCheck.ts`
- `packages/trpc/react/trpc.ts`
- `packages/ui/components/badge/CreditsBadge.tsx`
- `packages/ui/components/empty-screen/EmptyScreen.tsx`
- `packages/ui/components/form/checkbox/MultiSelectCheckboxes.tsx`
- `packages/ui/components/form/wizard/WizardForm.tsx`
- `packages/ui/components/image-uploader/BannerUploader.tsx`
- `packages/ui/components/image-uploader/Common.tsx`
- `packages/ui/components/image-uploader/ImageUploader.tsx`
- `packages/ui/components/layout/ShellSubHeading.tsx`
- `packages/ui/components/pagination/Pagination.tsx`
- `packages/ui/components/skeleton/Loader.tsx`
- `packages/ui/components/toast/ProgressToast.tsx`
- `packages/ui/components/unpublished-entity/UnpublishedEntity.tsx`

## Key Files

| File | Symbols |
|------|---------|
| `apps/web/app/(use-page-wrapper)/(main-nav)/availability/loading.tsx` | Loading |
| `apps/web/app/(use-page-wrapper)/(main-nav)/availability/skeleton.tsx` | t, AvailabilityLoader |
| `apps/web/app/(use-page-wrapper)/(main-nav)/event-types/error.tsx` | t, Error |
| `apps/web/app/(use-page-wrapper)/(main-nav)/event-types/loading.tsx` | Loading |
| `apps/web/app/(use-page-wrapper)/(main-nav)/event-types/skeleton.tsx` | t, EventTypesSkeleton |
| `apps/web/app/(use-page-wrapper)/auth/verify-email/page.tsx` | ServerPageWrapper |
| `apps/web/app/(use-page-wrapper)/event-types/[type]/error.tsx` | t, Error |
| `apps/web/app/(use-page-wrapper)/settings/(admin-layout)/admin/users/[id]/edit/error.tsx` | t, Error |
| `apps/web/app/(use-page-wrapper)/settings/(settings-layout)/SettingsLayoutAppDirClient.tsx` | props, sideContainerOpen, isStandalone, router, state, ... |
| `apps/web/app/(use-page-wrapper)/settings/(settings-layout)/developer/api-keys/loading.tsx` | Loading |
| `apps/web/app/(use-page-wrapper)/settings/(settings-layout)/developer/webhooks/(with-loader)/loading.tsx` | Loading |
| `apps/web/app/(use-page-wrapper)/settings/(settings-layout)/my-account/appearance/loading.tsx` | Loading |
| `apps/web/app/(use-page-wrapper)/settings/(settings-layout)/my-account/calendars/loading.tsx` | Loading |
| `apps/web/app/(use-page-wrapper)/settings/(settings-layout)/my-account/conferencing/loading.tsx` | Loading |
| `apps/web/app/(use-page-wrapper)/settings/(settings-layout)/my-account/general/loading.tsx` | Loading |
| `apps/web/app/(use-page-wrapper)/settings/(settings-layout)/my-account/profile/loading.tsx` | Loading |
| `apps/web/app/(use-page-wrapper)/video/no-meeting-found/page.tsx` | ServerPage |
| `apps/web/app/cache/path/settings/my-account/index.ts` | revalidateSettingsCalendars |
| `apps/web/components/AddToHomescreen.tsx` | t, setCloseBanner, AddToHomescreen, closeBanner |
| `apps/web/components/apps/App.tsx` | WrappedApp, t, props, ShellHeading |
| `apps/web/components/apps/AppPage.tsx` | allowedMultipleInstalls, utils, appInstalledForAllTargets, disableInstall, t, ... |
| `apps/web/components/apps/CalendarListContainer.tsx` | headingContent, AddCalendarButton, onChanged, mutation.onSuccess, t, ... |
| `apps/web/components/apps/DestinationCalendarSettingsWebWrapper.tsx` | utils, reminderMutation, t, DestinationCalendarSettingsWebWrapper, mutation, ... |
| `apps/web/components/apps/alby/Setup.tsx` | albyPaymentAppCredentials, router, credentialId, props, t, ... |
| `apps/web/components/apps/installation/ConfigureStepCard.tsx` | formMethods, t, props, onSubmit, isConferencing, ... |
| `apps/web/components/apps/installation/EventTypeConferencingAppSettings.tsx` | EventTypeConferencingAppSettings, locationsQuery, t, SkeletonLoader, SkeletonLoader |
| `apps/web/components/apps/installation/EventTypesStepCard.tsx` | EventTypesCardProps, eventTypeGroups, fields, update, EventTypesStepCard, ... |
| `apps/web/components/apps/layouts/AppsLayout.tsx` | router, AppsLayout, t |
| `apps/web/components/apps/layouts/InstalledAppsLayout.tsx` | InstalledAppsLayout, getLayout, page |
| `apps/web/components/apps/paypal/Setup.tsx` | newSecretKey, saveKeysMutation, paypalPaymentAppCredentials, newClientId, setNewClientId, ... |
| `apps/web/components/apps/revolutpayment/RevolutPaymentComponent.tsx` | IRevolutPaymentComponentProps, RevolutPaymentComponent, parsedData, t, props |
| `apps/web/components/auth/TwoFactor.tsx` | onChange, className, methods, value, TwoFactor, ... |
| `apps/web/components/booking/AcceptBookingButton.tsx` | bookingConfirm, t, isPending, AcceptBookingButton, confirmLabel |
| `apps/web/components/booking/BookingListItem.tsx` | t, AssignmentReasonTooltip, FirstAttendee, badgeTitle, t |
| `apps/web/components/booking/RejectBookingButton.tsx` | bookingConfirm, rejectLabel, RejectBookingButton, rejectionDialogIsOpen, isPending, ... |
| `apps/web/components/booking/hooks/useBookingConfirmation.tsx` | isRecurring, setRejectionDialogIsOpen, utils, UseBookingConfirmationOptions, options, ... |
| `apps/web/components/booking/types.ts` | BookingListingStatus |
| `apps/web/components/dialog/WrongAssignmentDialog.tsx` | routingReasonEnum, hostDisplay, t, noRoutingReasonText, whoBookedItLabel, ... |
| `apps/web/components/getting-started/components/AppConnectionItem.tsx` | utils, isInstalling, type, slug, title, ... |
| `apps/web/components/getting-started/components/CreateEventsOnCalendarSelect.tsx` | connectedCalendarsQuery, t, props, CreateEventsOnCalendarSelect, calendar, ... |
| `apps/web/components/getting-started/steps-views/ConnectCalendars.tsx` | queryConnectedCalendars, firstCalendar, props, disabledNextButton, t, ... |
| `apps/web/components/getting-started/steps-views/ConnectedVideoStep.tsx` | ConnectedVideoStep, props, isPageLoading, nextStep, t, ... |
| `apps/web/components/getting-started/steps-views/SetupAvailability.tsx` | scheduleId, updateSchedule, availabilityForm, queryAvailability, SetupAvailability, ... |
| `apps/web/components/security/TwoFactorAuthSection.tsx` | enabled, setEnabled, disableModalOpen, setEnableModalOpen, setDisableModalOpen, ... |
| `apps/web/components/setup/AdminUser.tsx` | props, t, AdminUserContainer |
| `apps/web/components/ui/AuthContainer.tsx` | Props, props, AuthContainer |
| `apps/web/lib/QueryCell.tsx` | isLocaleReady, TData, StatusLoader, TError, QueryCell, ... |
| `apps/web/lib/booking/assignmentReasonBadgeTitleMap.ts` | assignmentReason, assignmentReasonBadgeTitleMap |
| `apps/web/modules/apps/apps-view.tsx` | Apps, AppsSearch, t, t, searchText, ... |
| `apps/web/modules/apps/categories/categories-view.tsx` | isLocaleReady, Apps, t |
| `apps/web/modules/apps/components/AdminAppsList.tsx` | handleModelClose, modalState, setModalState, searchParams, t, ... |
| `apps/web/modules/apps/components/Categories.tsx` | AppStoreCategories, isLocaleReady, t |
| `apps/web/modules/apps/components/ConferencingAppsViewWebWrapper.tsx` | handleBulkEditDialogToggle, handleBulkEditDialogToggle, handleUpdateUserDefaultConferencingApp, t, t, ... |
| `apps/web/modules/apps/components/DisconnectIntegration.tsx` | mutation, disableDisconnect, teamId, props, credentialId, ... |
| `apps/web/modules/apps/components/PopularAppsSlider.tsx` | PopularAppsSlider, t, T |
| `apps/web/modules/apps/components/RecentAppsSlider.tsx` | RecentAppsSlider, t, T |
| `apps/web/modules/apps/components/Slider.tsx` | children, Slider, props, rest, glide, ... |
| `apps/web/modules/apps/installed/[category]/installed-category-view.tsx` | IntegrationsContainer, eventTypesQueryData, handleConnectDisconnectIntegrationMenuToggle, categoryList, t, ... |
| `apps/web/modules/auth/forgot-password/[id]/forgot-password-single-view.tsx` | Success, passwordValue, success, formMethods, forceRefresh, ... |
| `apps/web/modules/auth/hooks/useLastUsed.tsx` | LastUsed, t |
| `apps/web/modules/auth/hooks/useRedirectToOnboardingIfNeeded.tsx` | flags, pathname, useRedirectToOnboardingIfNeeded, isOnOnboardingPage, canRedirect, ... |
| `apps/web/modules/auth/login-view.tsx` | PageProps |
| `apps/web/modules/auth/logout-view.tsx` | setBtnLoading, navigateToLogin, message, t, message, ... |
| `apps/web/modules/auth/setup-view.tsx` | router, defaultStep, t, props, Setup, ... |
| `apps/web/modules/auth/verify-email-change-view.tsx` | props |
| `apps/web/modules/auth/verify-email-view.tsx` | VerifyEmailPage, isLocaleReady, flags, data, router, ... |
| `apps/web/modules/availability/availability-view.tsx` | t, handleBulkEditDialogToggle, setBulkUpdateModal, bulkUpdateFunction, bulkUpdateModal, ... |
| `apps/web/modules/availability/troubleshoot/troubleshoot-view.tsx` | TroubleshooterPage |
| `apps/web/modules/blocklist/components/PendingReportsTable.tsx` | setSelectedReport, setShowReviewDialog, clearSelection, rowSelection, table, ... |
| `apps/web/modules/booking-audit/components/BookingHistory.tsx` | BookingLogsTimeline, logId, setShowJsonMap, ActionTitle, showJsonMap, ... |
| `apps/web/modules/bookings/components/BookingDetailsSheet.tsx` | bookingFields, isLocationURL, bookingMetadata, t, provider, ... |
| `apps/web/modules/bookings/components/BookingList.tsx` | BookingListViewProps |
| `apps/web/modules/bookings/components/BookingListContainer.tsx` | FilterButton, t |
| `apps/web/modules/bookings/components/BookingSuccessCard.tsx` | BookingSuccessCard, t |
| `apps/web/modules/bookings/components/DecoyBookingSuccessCard.tsx` | t, DecoyBookingSuccessCard |
| `apps/web/modules/bookings/components/DryRunMessage.tsx` | DryRunMessage, setIsVisible, t, isVisible |
| `apps/web/modules/bookings/components/JoinMeetingButton.tsx` | e, JoinMeetingButton, provider, locationToDisplay, t, ... |
| `apps/web/modules/bookings/components/SlotSelectionModalHeader.tsx` | WebTimezoneSelect.loading, LoadingState, t |
| `apps/web/modules/bookings/components/Unavailable.tsx` | UnAvailableMessage, t, NotFound, Away, t |
| `apps/web/modules/bookings/components/UnconfirmedBookingBadge.tsx` | t, UnconfirmedBookingBadge, unconfirmedBookingCount |
| `apps/web/modules/bookings/hooks/useListNavigationCapabilities.ts` | canNavigateToPreviousPeriod, requestNextPeriod, requestPreviousPeriod, canNavigateToNextPeriod |
| `apps/web/modules/bookings/hooks/usePaymentStatus.ts` | usePaymentStatus, t, message |
| `apps/web/modules/bookings/store/bookingDetailsSheetStore.tsx` | state, createBookingDetailsSheetStore.navigateNext, nextIndex, createBookingDetailsSheetStore.navigatePrevious, prevIndex, ... |
| `apps/web/modules/bookings/views/booking-dry-run-success-view.tsx` | DryRunSuccessful, t, sampleEventType, sampleBookingInfo |
| `apps/web/modules/bookings/views/bookings-single-view.tsx` | RescheduledToLink, t |
| `apps/web/modules/calendars/components/SelectedCalendarsSettingsWebWrapper.tsx` | props, switchScopeSelectValue, SelectedCalendarsSettingsHeading, t, optionsToSwitchScope |
| `apps/web/modules/connect-and-join/connect-and-join-view.tsx` | errorMessage, ConnectAndJoin, router, setMeetingUrl, meetingUrl, ... |
| `apps/web/modules/event-types/components/EmptyPage.tsx` | t, EmptyPage, SkeletonEventType |
| `apps/web/modules/event-types/components/locations/HostLocations.tsx` | LocationInputField, t, t, UpgradeBadge |
| `apps/web/modules/event-types/components/tabs/availability/EventAvailabilityTabWebWrapper.tsx` | t, scheduleId, isRestrictionSchedulePending, scheduleQueryData, restrictionScheduleId, ... |
| `apps/web/modules/event-types/views/event-types-listing-view.tsx` | EmptyEventTypeList, CreateFirstEventTypeView, t, t |
| `apps/web/modules/filters/components/FilterResults.tsx` | FilterResults |
| `apps/web/modules/maintenance/maintenance-view.tsx` | t, MaintenancePage |
| `apps/web/modules/more/more-page-view.tsx` | t, MorePage |
| `apps/web/modules/onboarding/components/RoleSelector.tsx` | t, RoleSelector |
| `apps/web/modules/onboarding/hooks/useSubmitOnboarding.ts` | error, skipToPersonal, intentToCreateOrg, useSubmitOnboarding, flags, ... |
| `apps/web/modules/onboarding/personal/_components/InstallableAppCard.tsx` | InstallableAppCard, t, isInstalled |
| `apps/web/modules/onboarding/personal/_components/OnboardingLayout.tsx` | handleSignOut, OnboardingLayout, handleSignOut, t |
| `apps/web/modules/onboarding/personal/_components/SkipButton.tsx` | SkipButton, t |
| `apps/web/modules/settings/developer/api-keys-view.tsx` | NewApiKeyButton, setApiKeyModal, ApiKeysView, apiKeyToEdit, apiKeyModal, ... |
| `apps/web/modules/settings/developer/oauth-clients-view.tsx` | handleCloseDetailsDialog, newOAuthClientButton, handleCloseCreateDialog, oAuthClients, handleCloseDetailsDialog, ... |
| `apps/web/modules/settings/my-account/components/AddCalendarButton.tsx` | t, AddCalendarButton |
| `apps/web/modules/settings/my-account/holidays-view.tsx` | handleCountryChange, isLoadingCountries, handleToggleHoliday, HolidaysCTA, hasError, ... |
| `apps/web/modules/settings/oauth/create/NewOAuthClientButton.tsx` | t, NewOAuthClientButton |
| `apps/web/modules/settings/outOfOffice/CreateNewOutOfOfficeEntryButton.tsx` | CreateNewOutOfOfficeEntryButton, t |
| `apps/web/modules/settings/outOfOffice/OutOfOfficeEntriesList.tsx` | flatData, isPending, deletedEntry, OutOfOfficeEntriesList, hasNextPage, ... |
| `apps/web/modules/settings/outOfOffice/OutOfOfficeToggleGroup.tsx` | selectedOption, tabOptions, searchParams, OutOfOfficeToggleGroup, selectedTab, ... |
| `apps/web/modules/settings/security/password-view.tsx` | PasswordViewWrapper, isPending, t, user |
| `apps/web/modules/shell/DynamicModals.tsx` | DynamicModals |
| `apps/web/modules/shell/Kbar.tsx` | NoResultsFound, handleKeyDown, helpUrl, t, CommandKey, ... |
| `apps/web/modules/shell/Shell.tsx` | PublicShell, banners, Layout, status, Shell, ... |
| `apps/web/modules/troubleshooter/components/AvailabilitySchedulesContainer.tsx` | t, AvailabiltyItem, t, AvailabiltySchedulesContainer |
| `apps/web/modules/troubleshooter/components/CalendarToggleContainer.tsx` | data, isLoading, CalendarToggleContainer |
| `apps/web/modules/troubleshooter/components/ConnectedAppsContainer.tsx` | ConnectedAppsContainer, ConnectedAppsItem, t |
| `apps/web/modules/troubleshooter/components/EventTypeSelect.tsx` | isPending, eventTypes, EventTypeSelect |
| `apps/web/modules/troubleshooter/components/TroubleshooterSidebar.tsx` | t, TroubleshooterSidebar |
| `apps/web/modules/upgrade/upgrade-view.tsx` | upgradeData, _args, UpgradePage, publishOrgMutation, publishOrgMutation.mutate, ... |
| `apps/web/modules/users/components/AdminPasswordBanner.test.tsx` | TopBanner |
| `apps/web/modules/users/components/CalendarCredentialBanner.tsx` | t, CalendarCredentialBanner |
| `apps/web/modules/users/components/InvalidAppCredentialsBanner.tsx` | InvalidAppCredentialBanner, router, t, handleClick |
| `apps/web/modules/users/components/UserTable/InviteMemberModal.tsx` | utils, t, session, InviteMemberModal, props, ... |
| `apps/web/modules/users/components/UsersTable.tsx` | t, DeleteUserDialog |
| `apps/web/modules/users/components/VerifyEmailBanner.tsx` | flags, t, VerifyEmailBanner, mutation |
| `apps/web/modules/users/views/users-add-view.tsx` | mutation, utils, UsersAddView, t, router, ... |
| `apps/web/modules/users/views/users-edit-view.tsx` | pathname, router, mutation, t, UsersEditView, ... |
| `apps/web/modules/videos/views/videos-meeting-ended-single-view.tsx` | PageProps, t, props, MeetingUnavailable |
| `apps/web/modules/videos/views/videos-meeting-not-started-single-view.tsx` | t, props, MeetingNotStarted |
| `apps/web/modules/videos/views/videos-no-meeting-found-single-view.tsx` | t, NoMeetingFound |
| `apps/web/modules/webhooks/views/webhook-test-header.tsx` | t, WebhookTestHeader |
| `packages/app-store/AppDependencyComponent.tsx` | t, hasUnmetDependencies, AppDependencyComponent |
| `packages/app-store/InstallAppButtonWithoutPlanCheck.tsx` | onClick |
| `packages/app-store/_components/AppNotInstalledMessage.tsx` | AppNotInstalledMessage, t |
| `packages/app-store/templates/general-app-settings/components/AppSettingsInterface.tsx` | setInput, AppSettings, t, input |
| `packages/app-store/weather_in_your_calendar/components/AppSettingsInterface.tsx` | setLocation, t, AppSettings, location, unit |
| `packages/app-store/zapier/components/AppSettingsInterface.tsx` | t, AppSettings |
| `packages/features/apps/components/DisconnectIntegrationModal.tsx` | DisconnectIntegrationModal, t |
| `packages/features/flags/context/provider.ts` | FeatureContext, flagMapContext, useFlagMap |
| `packages/features/schedules/components/ScheduleComponent.tsx` | t, RemoveTimeButton |
| `packages/features/troubleshooter/components/CalendarToggleContainerComponent.tsx` | t, ConnectedCalendarItem, CalendarToggleContainerComponentProps, EmptyCalendarToggleItem |
| `packages/features/troubleshooter/components/EventScheduleItemComponent.tsx` | t, EventScheduleItemComponent |
| `packages/features/troubleshooter/components/EventTypeSelectComponent.tsx` | t, EventTypeSelectComponent, setSelectedEventType, options, selectedEventType |
| `packages/features/troubleshooter/components/TroubleshooterListItemContainer.tsx` | TroubleshooterListItemContainer, TroubleshooterListItemHeader |
| `packages/lib/hooks/useLocale.ts` | locale, namespace, appRouterContext, useClientLocale, ns, ... |
| `packages/platform/atoms/connect/OAuthConnect.tsx` | OAuthConnectProps |
| `packages/platform/atoms/connect/google/GcalConnect.tsx` | GcalConnect, t |
| `packages/platform/atoms/connect/outlook/OutlookConnect.tsx` | OutlookConnect, t |
| `packages/platform/atoms/connect/stripe/StripeConnect.tsx` | StripeConnectProps |
| `packages/platform/atoms/destination-calendar/DestinationCalendar.tsx` | showReminderSelector, props, t, DestinationCalendarSettings |
| `packages/platform/atoms/destination-calendar/DestinationReminderSelector.tsx` | DestinationReminderSelector, t, selectedOption, options |
| `packages/platform/atoms/event-types/wrappers/ListEventTypesPlatformWrapper.tsx` | toast, ListEventTypesPlatformWrapper, error, animationParentRef, t, ... |
| `packages/platform/atoms/hooks/connect/useCheck.ts` | UseCheckProps, OnCheckErrorType |
| `packages/platform/atoms/hooks/event-types/private/useDeleteEventTypeById.ts` | useDeleteEventTypeById |
| `packages/platform/atoms/troubleshooter/sidebar/TroubleshooterSidebar.tsx` | t, TroubleshooterSidebar |
| `packages/trpc/components/QueryCell.tsx` | TData, isLocaleReady, QueryCell, TError, StatusLoader, ... |
| `packages/trpc/react/hooks/useEmailVerifyCheck.ts` | useEmailVerifyCheck, emailCheck |
| `packages/trpc/react/trpc.ts` | RouterInputs |
| `packages/ui/components/badge/CreditsBadge.tsx` | getBillingPath, CreditsBadge, t, getBillingPath |
| `packages/ui/components/empty-screen/EmptyScreen.tsx` | EmptyScreen |
| `packages/ui/components/form/checkbox/MultiSelectCheckboxes.tsx` | props, t, additonalComponents.MultiValue, MultiValue, count |
| `packages/ui/components/form/wizard/WizardForm.tsx` | WizardStep, WizardFormProps |
| `packages/ui/components/image-uploader/BannerUploader.tsx` | setCrop, handleZoomSliderChange, setZoom, handleZoomSliderChange, crop, ... |
| `packages/ui/components/image-uploader/Common.tsx` | Slider |
| `packages/ui/components/image-uploader/ImageUploader.tsx` | zoom, setZoom, crop, t, value, ... |
| `packages/ui/components/layout/ShellSubHeading.tsx` | ShellSubHeading, props |
| `packages/ui/components/pagination/Pagination.tsx` | handlePrevious, Pagination, t, newPageSize, startItem, ... |
| `packages/ui/components/skeleton/Loader.tsx` | Loader |
| `packages/ui/components/toast/ProgressToast.tsx` | ProgressToast, defaultMessage, t |
| `packages/ui/components/unpublished-entity/UnpublishedEntity.tsx` | t, UnpublishedEntityProps, UnpublishedEntity, slug, props |

## Entry Points

- `apps/web/modules/bookings/components/BookingDetailsSheet.tsx::BookingDetailsSheetInner`

## Connected Communities

- **packages/lib +191 dirs** (41 cross-edges)
- **tabs/advanced +144 dirs** (22 cross-edges)
- **packages/lib +68 dirs** (5 cross-edges)
- **packages/lib +35 dirs** (5 cross-edges)
- **lib/service +30 dirs** (4 cross-edges)
- **hooks +12 dirs** (3 cross-edges)
- **components/dialog +48 dirs** (3 cross-edges)
- **src/templates +18 dirs** (3 cross-edges)
- **bookings/components +42 dirs** (2 cross-edges)
- **bookings/components +6 dirs** (2 cross-edges)
- **users/validators +43 dirs** (2 cross-edges)
- **components/filters +9 dirs** (2 cross-edges)
- **. +5 dirs · getEventName** (2 cross-edges)
- **platform/atoms · ConferencingAppsViewPlatformWra…** (2 cross-edges)
- **packages/lib +137 dirs** (2 cross-edges)
- **app-store +35 dirs** (2 cross-edges)
- **web/playwright +24 dirs** (2 cross-edges)
- **packages/lib +30 dirs · add** (1 cross-edges)
- **modules/shell +2 dirs · useIsStandalone** (1 cross-edges)
- **formbricks/hooks +2 dirs** (1 cross-edges)
- **atoms/hooks +32 dirs** (1 cross-edges)
- **. +5 dirs · contains** (1 cross-edges)
- **lib/handleNewBooking +47 dirs** (1 cross-edges)
- **atoms/availability +8 dirs** (1 cross-edges)
- **app-store · useAddAppMutation** (1 cross-edges)
- **components/locations +29 dirs** (1 cross-edges)
- **web/lib +6 dirs** (1 cross-edges)
- **web · useBookingDetailsSheetStore** (1 cross-edges)
- **installed/[category] +1 dirs** (1 cross-edges)
- **components/event-meta +1 dirs · formatPrice** (1 cross-edges)
- **modules/shell +2 dirs · useTheme** (1 cross-edges)
- **src/components +13 dirs** (1 cross-edges)
- **shell/banners** (1 cross-edges)
- **server +23 dirs** (1 cross-edges)
- **bookings/components · useActiveSegment** (1 cross-edges)
- **src/components +1 dirs · getRecurringWhen** (1 cross-edges)
- **troubleshooter/components +2 dirs** (1 cross-edges)
- **packages/lib +3 dirs · RecurringBookings** (1 cross-edges)

## How to Explore

```
analyze(operation:"communities", id:"community-1638")
explore(operation:"context", task:"understand bookings/components +105 dirs", format:"gcx")
relations(operation:"usages", target:{symbol:"apps/web/modules/bookings/components/BookingDetailsSheet.tsx::BookingDetailsSheetInner"}, format:"gcx")
```

_`format: "gcx"` returns the [GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27% fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or the Go `github.com/gortexhq/gcx-go` package decode either._
