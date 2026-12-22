---
name: gortex-components-dialog-70-dirs
description: "Work in the components/dialog +70 dirs area — 1208 symbols across 110 files (75% cohesion)"
---

# components/dialog +70 dirs

1208 symbols | 110 files | 75% cohesion

## When to Use

Use this skill when working on files in:
- ``
- `apps/api/v2/src/modules/teams/event-types/services/output-team-event-types.service.ts`
- `apps/web/components/apps/applecalendar/Setup.tsx`
- `apps/web/components/apps/btcpayserver/BtcpayPaymentComponent.tsx`
- `apps/web/components/apps/caldavcalendar/Setup.tsx`
- `apps/web/components/apps/exchange2013calendar/Setup.tsx`
- `apps/web/components/apps/exchange2016calendar/Setup.tsx`
- `apps/web/components/apps/exchangecalendar/Setup.tsx`
- `apps/web/components/apps/ics-feedcalendar/Setup.tsx`
- `apps/web/components/apps/sendgrid/Setup.tsx`
- `apps/web/components/apps/wipemycalother/confirmDialog.tsx`
- `apps/web/components/apps/wipemycalother/wipeMyCalActionButton.tsx`
- `apps/web/components/auth/BackupCode.tsx`
- `apps/web/components/dialog/AddGuestsDialog.tsx`
- `apps/web/components/dialog/CancelBookingDialog.tsx`
- `apps/web/components/dialog/ChargeCardDialog.tsx`
- `apps/web/components/dialog/EditLocationDialog.tsx`
- `apps/web/components/dialog/ReassignDialog.tsx`
- `apps/web/components/dialog/RejectionReasonDialog.tsx`
- `apps/web/components/dialog/ReportBookingDialog.tsx`
- `apps/web/components/dialog/RescheduleDialog.tsx`
- `apps/web/components/dialog/WrongAssignmentDialog.tsx`
- `apps/web/components/error/error-page.tsx`
- `apps/web/components/security/DisableTwoFactorModal.tsx`
- `apps/web/components/security/EnableTwoFactorModal.tsx`
- `apps/web/components/security/TwoFactorModalHeader.tsx`
- `apps/web/components/settings/DisableTwoFactorModal.tsx`
- `apps/web/components/settings/EnableTwoFactorModal.tsx`
- `apps/web/components/settings/SecondaryEmailConfirmModal.tsx`
- `apps/web/components/settings/SecondaryEmailModal.tsx`
- `apps/web/components/settings/TravelScheduleModal.tsx`
- `apps/web/components/ui/ModalContainer.tsx`
- `apps/web/components/ui/UsernameAvailability/PremiumTextfield.tsx`
- `apps/web/components/ui/UsernameAvailability/UsernameTextfield.tsx`
- `apps/web/components/ui/UsernameAvailability/index.tsx`
- `apps/web/modules/apps/components/AdminAppsList.tsx`
- `apps/web/modules/apps/components/AppCard.tsx`
- `apps/web/modules/auth/hooks/useLastUsed.tsx`
- `apps/web/modules/auth/login-view.tsx`
- `apps/web/modules/blocklist/components/BlockedEntriesTable.tsx`
- `apps/web/modules/blocklist/components/BookingReportDetailsModal.tsx`
- `apps/web/modules/blocklist/components/CreateBlocklistEntryModal.tsx`
- `apps/web/modules/bookings/components/OverlayCalendar/OverlayCalendarContinueModal.test.tsx`
- `apps/web/modules/bookings/components/OverlayCalendar/OverlayCalendarContinueModal.tsx`
- `apps/web/modules/bookings/components/VerifyCodeDialog.tsx`
- `apps/web/modules/data-table/components/DataTableToolbar.tsx`
- `apps/web/modules/data-table/components/segment/DuplicateSegmentDialog.tsx`
- `apps/web/modules/data-table/components/segment/RenameSegmentDialog.tsx`
- `apps/web/modules/data-table/components/segment/SaveFilterSegmentButton.tsx`
- `apps/web/modules/event-types/components/CreateEventTypeDialog.tsx`
- `apps/web/modules/event-types/components/EventType.tsx`
- `apps/web/modules/event-types/components/EventTypeLayout.tsx`
- `apps/web/modules/event-types/components/MultiplePrivateLinksController.tsx`
- `apps/web/modules/event-types/components/dialogs/AssignmentWarningDialog.tsx`
- `apps/web/modules/event-types/components/dialogs/DeleteDialog.tsx`
- `apps/web/modules/event-types/components/locations/HostLocations.tsx`
- `apps/web/modules/event-types/components/tabs/advanced/CustomEventTypeModal.tsx`
- `apps/web/modules/event-types/components/tabs/webhooks/EventWebhooksTab.tsx`
- `apps/web/modules/onboarding/components/InviteOptions.tsx`
- `apps/web/modules/schedules/components/NewScheduleButton.tsx`
- `apps/web/modules/settings/admin/locked-sms-view.tsx`
- `apps/web/modules/settings/components/TimezoneChangeDialog.tsx`
- `apps/web/modules/settings/my-account/appearance-view.tsx`
- `apps/web/modules/settings/my-account/components/CompanyEmailOrganizationBanner.tsx`
- `apps/web/modules/settings/my-account/components/MailIcon.tsx`
- `apps/web/modules/settings/my-account/profile-view.tsx`
- `apps/web/modules/settings/oauth/create/OAuthClientPreviewDialog.tsx`
- `apps/web/modules/settings/oauth/view/OAuthClientDetailsDialog.tsx`
- `apps/web/modules/settings/security/password-view.tsx`
- `apps/web/modules/shell/components/WelcomeToCalcomModal.tsx`
- `apps/web/modules/shell/hooks/useWelcomeToCalcomModal.ts`
- `apps/web/modules/users/components/UserTable/BulkActions/DynamicLink.tsx`
- `packages/app-store/giphy/components/SearchDialog.tsx`
- `packages/app-store/giphy/components/SelectGifInput.tsx`
- `packages/app-store/office365video/components/AccountDialog.tsx`
- `packages/app-store/zapier/components/TemplateCard.tsx`
- `packages/coss-ui/src/components/alert.tsx`
- `packages/coss-ui/src/components/button.tsx`
- `packages/coss-ui/src/components/dialog.tsx`
- `packages/coss-ui/src/components/form.tsx`
- `packages/coss-ui/src/components/input-group.tsx`
- `packages/features/apps/components/AppSetDefaultLinkDialog.tsx`
- `packages/features/calendars/components/NoAvailabilityDialog.tsx`
- `packages/features/eventtypes/components/dialogs/HostEditDialogs.tsx`
- `packages/features/eventtypes/lib/types.ts`
- `packages/features/schedules/components/DateOverrideInputDialog.tsx`
- `packages/features/settings/SectionBottomActions.tsx`
- `packages/features/settings/ThemeLabel.tsx`
- `packages/lib/checkIfItFallbackImage.ts`
- `packages/lib/hooks/useCallbackRef.ts`
- `packages/lib/hooks/useCopy.ts`
- `packages/lib/hooks/useIsomorphicLayoutEffect.ts`
- `packages/platform/atoms/availability/AvailabilitySettings.tsx`
- `packages/platform/atoms/connect/apple/AppleConnect.tsx`
- `packages/platform/atoms/create-schedule/CreateScheduleForm.tsx`
- `packages/platform/atoms/create-schedule/wrappers/CreateSchedulePlatformWrapper.tsx`
- `packages/platform/atoms/event-types/__tests__/EventTypeListItem.test.tsx`
- `packages/platform/atoms/hooks/connect/useConnect.ts`
- `packages/platform/atoms/hooks/schedules/useAtomCreateSchedule.ts`
- `packages/platform/atoms/src/components/ui/toaster.tsx`
- `packages/ui/components/address/fields.tsx`
- `packages/ui/components/button/SplitButton.tsx`
- `packages/ui/components/command/Command.tsx`
- `packages/ui/components/disconnect-calendar-integration/DisconnectIntegration.tsx`
- `packages/ui/components/form/inputs/Input.tsx`
- `packages/ui/components/image-uploader/BannerUploader.tsx`
- `packages/ui/components/image-uploader/Common.tsx`
- `packages/ui/components/image-uploader/ImageUploader.tsx`
- `packages/ui/components/navigation/tabs/HorizontalTabs.tsx`
- `packages/ui/components/radio/Radio.tsx`

## Key Files

| File | Symbols |
|------|---------|
| `` | size |
| `apps/api/v2/src/modules/teams/event-types/services/output-team-event-types.service.ts` | Input |
| `apps/web/components/apps/applecalendar/Setup.tsx` | router, errorMessage, AppleCalendarSetup, form, setErrorMessage, ... |
| `apps/web/components/apps/btcpayserver/BtcpayPaymentComponent.tsx` | iframeLoaded, data, props, handleOpenInNewTab, setIframeLoaded, ... |
| `apps/web/components/apps/caldavcalendar/Setup.tsx` | setErrorMessage, errorMessage, form, router, errorActionUrl, ... |
| `apps/web/components/apps/exchange2013calendar/Setup.tsx` | setErrorMessage, router, form, t, errorMessage, ... |
| `apps/web/components/apps/exchange2016calendar/Setup.tsx` | Exchange2016CalendarSetup, form, t, router, setErrorMessage, ... |
| `apps/web/components/apps/exchangecalendar/Setup.tsx` | ExchangeSetup, authenticationMethod, form, errorMessage, t, ... |
| `apps/web/components/apps/ics-feedcalendar/Setup.tsx` | urls, ICSFeedSetup, setErrorActionUrl, router, setUrls, ... |
| `apps/web/components/apps/sendgrid/Setup.tsx` | testLoading, t, setTestLoading, SendgridSetup, router, ... |
| `apps/web/components/apps/wipemycalother/confirmDialog.tsx` | today, props, dateFormat, t, ConfirmDialog, ... |
| `apps/web/components/apps/wipemycalother/wipeMyCalActionButton.tsx` | wipeMyCalCredentials, IWipeMyCalActionButtonProps, isPending, credentialId, openDialog, ... |
| `apps/web/components/auth/BackupCode.tsx` | methods, TwoFactor, t |
| `apps/web/components/dialog/AddGuestsDialog.tsx` | setMultiEmailValue, utils, t, addGuestsMutation, ZAddGuestsInputSchema, ... |
| `apps/web/components/dialog/CancelBookingDialog.tsx` | bookingCancelledEventProps, utils, recurringEvent, seatReferenceUid, handleCanceled, ... |
| `apps/web/components/dialog/ChargeCardDialog.tsx` | t, setIsOpenDialog, bookingId, isOpenDialog, ChargeCardDialog, ... |
| `apps/web/components/dialog/EditLocationDialog.tsx` | locationFormMethods, t, selection, locationsQuery, teamId, ... |
| `apps/web/components/dialog/ReassignDialog.tsx` | setSearchTerm, isFetching, roundRobinManualReassignMutation.mutate, t, form, ... |
| `apps/web/components/dialog/RejectionReasonDialog.tsx` | setRejectionReason, t, handleConfirm, handleConfirm, RejectionReasonDialog, ... |
| `apps/web/components/dialog/ReportBookingDialog.tsx` | setIsOpenDialog, isPending, reasonOptions, props, onSubmit, ... |
| `apps/web/components/dialog/RescheduleDialog.tsx` | setIsOpenDialog, t, utils, rescheduleReason, isOpenDialog, ... |
| `apps/web/components/dialog/WrongAssignmentDialog.tsx` | BookingData, setIsOpenDialog, IWrongAssignmentDialog, isCheckingReport, handleSubmit, ... |
| `apps/web/components/error/error-page.tsx` | message, handleReset, error, ErrorPage, displayDebug, ... |
| `apps/web/components/security/DisableTwoFactorModal.tsx` | isDisabling, setIsDisabling, t, DisableTwoFactorAuthModal, form, ... |
| `apps/web/components/security/EnableTwoFactorModal.tsx` | setIsSubmitting, WithStep, totpCode, t, password, ... |
| `apps/web/components/security/TwoFactorModalHeader.tsx` | TwoFactorModalHeader |
| `apps/web/components/settings/DisableTwoFactorModal.tsx` | isDisabling, twoFactorLostAccess, setErrorMessage, errorMessage, setIsDisabling, ... |
| `apps/web/components/settings/EnableTwoFactorModal.tsx` | handleEnableRef, setSecret, setupDescriptions, step, setBackupCodes, ... |
| `apps/web/components/settings/SecondaryEmailConfirmModal.tsx` | t, SecondaryEmailConfirmModal |
| `apps/web/components/settings/SecondaryEmailModal.tsx` | formMethods, t, SecondaryEmailModal |
| `apps/web/components/settings/TravelScheduleModal.tsx` | startDate, endDate, isDateRangeOpen, resetValues, TravelScheduleModal, ... |
| `apps/web/components/ui/ModalContainer.tsx` | props, ModalContainer |
| `apps/web/components/ui/UsernameAvailability/PremiumTextfield.tsx` | stripeCustomer, setCurrentUsername, usernameFromStripe, user, isCurrentUsernamePremium, ... |
| `apps/web/components/ui/UsernameAvailability/UsernameTextfield.tsx` | onSuccessMutation, setInputUsernameValue, setUsernameIsAvailable, ActionButtons, debouncedUsername, ... |
| `apps/web/components/ui/UsernameAvailability/index.tsx` | UsernameAvailabilityComponent, otherProps, componentProps, isPremium, UsernameAvailability, ... |
| `apps/web/modules/apps/components/AdminAppsList.tsx` | appName, AdminAppsList, utils, handleModelClose, EditKeysModal, ... |
| `apps/web/modules/apps/components/AppCard.tsx` | t, InstallAppButtonChild |
| `apps/web/modules/auth/hooks/useLastUsed.tsx` | lastUsed, setLastUsed, useLastUsed, LoginType |
| `apps/web/modules/auth/login-view.tsx` | setErrorMessage, lastUsed, showSignupLink, formSchema, showSocialLogin, ... |
| `apps/web/modules/blocklist/components/BlockedEntriesTable.tsx` | rowSelection, handleDelete, confirmDelete, t, handleCloseDetailsSheet, ... |
| `apps/web/modules/blocklist/components/BookingReportDetailsModal.tsx` | T, isSubmitting, reasonMap, handleDismiss, onSubmit, ... |
| `apps/web/modules/blocklist/components/CreateBlocklistEntryModal.tsx` | reset, watchType, onSubmit, errors, handleClose, ... |
| `apps/web/modules/bookings/components/OverlayCalendar/OverlayCalendarContinueModal.test.tsx` | DialogContent, Dialog, DialogFooter |
| `apps/web/modules/bookings/components/OverlayCalendar/OverlayCalendarContinueModal.tsx` | t, OverlayCalendarContinueModal, props |
| `apps/web/modules/bookings/components/VerifyCodeDialog.tsx` | setHasVerified, verifyCode, digitClassName, value, setVerificationCode, ... |
| `apps/web/modules/data-table/components/DataTableToolbar.tsx` | ref, CTAComponent |
| `apps/web/modules/data-table/components/segment/DuplicateSegmentDialog.tsx` | setSegmentId, createSegment, utils, session, DuplicateSegmentDialog, ... |
| `apps/web/modules/data-table/components/segment/RenameSegmentDialog.tsx` | RenameSegmentDialog, form, t, handleSubmit, utils, ... |
| `apps/web/modules/data-table/components/segment/SaveFilterSegmentButton.tsx` | columnSizing, isOpen, canSaveSegment, selectedTeamId, sorting, ... |
| `apps/web/modules/event-types/components/CreateEventTypeDialog.tsx` | isPending, SubmitButton |
| `apps/web/modules/event-types/components/EventType.tsx` | EventType, animationParentRef |
| `apps/web/modules/event-types/components/EventTypeLayout.tsx` | isChildrenManagedEventType, deleteDialogOpen, embedLink, hasPermsToDelete, t, ... |
| `apps/web/modules/event-types/components/MultiplePrivateLinksController.tsx` | updateLinkSettings, latestUsageCount, usageCount, currentValue, selectedDate, ... |
| `apps/web/modules/event-types/components/dialogs/AssignmentWarningDialog.tsx` | leaveWithoutAssigningHosts, t, id, router, isOpenAssignmentWarnDialog, ... |
| `apps/web/modules/event-types/components/dialogs/DeleteDialog.tsx` | t, DeleteDialog |
| `apps/web/modules/event-types/components/locations/HostLocations.tsx` | LocationInputDialog, t, inputValue, props, selectValue, ... |
| `apps/web/modules/event-types/components/tabs/advanced/CustomEventTypeModal.tsx` | CustomEventTypeModal, customClassNames, props, defaultValue, event, ... |
| `apps/web/modules/event-types/components/tabs/webhooks/EventWebhooksTab.tsx` | shouldLockDisableProps, isChildrenManagedEventType, _opts, editWebhookMutation, setEditModalOpen, ... |
| `apps/web/modules/onboarding/components/InviteOptions.tsx` | t, InviteOptions |
| `apps/web/modules/schedules/components/NewScheduleButton.tsx` | register, t, form, NewScheduleButton, utils, ... |
| `apps/web/modules/settings/admin/locked-sms-view.tsx` | teamSlug, username, setSMSLockState, LockedSMSView, setTeamSlug, ... |
| `apps/web/modules/settings/components/TimezoneChangeDialog.tsx` | open, onMutationError, updateTimezone, handleInteractOutside, updateTimezone, ... |
| `apps/web/modules/settings/my-account/appearance-view.tsx` | lightModeError, isApartOfOrganization, resetBrandColorsThemeReset, hideBrandingValue, isBookerLayoutFormSubmitting, ... |
| `apps/web/modules/settings/my-account/components/CompanyEmailOrganizationBanner.tsx` | CompanyEmailOrganizationBanner, flags, handleDismiss, router, handleLearnMore, ... |
| `apps/web/modules/settings/my-account/components/MailIcon.tsx` | MailIcon |
| `apps/web/modules/settings/my-account/profile-view.tsx` | defaultValues, update, deleteMeWithoutPasswordMutation, session, onConfirm, ... |
| `apps/web/modules/settings/oauth/create/OAuthClientPreviewDialog.tsx` | copyToClipboard, handleOpenChange, t, nextOpen, handleOpenChange, ... |
| `apps/web/modules/settings/oauth/view/OAuthClientDetailsDialog.tsx` | status, canEdit, setIsDeleteConfirmOpen, logo, setLogo, ... |
| `apps/web/modules/settings/security/password-view.tsx` | isDisabled, PasswordView, isUser, setSessionTimeout, sessionMutation, ... |
| `apps/web/modules/shell/components/WelcomeToCalcomModal.tsx` | t, WelcomeToCalcomModal, LARGE, RING_STROKE, isOpen, ... |
| `apps/web/modules/shell/hooks/useWelcomeToCalcomModal.ts` | useWelcomeToCalcomModal, setIsOpen, setWelcomeToCalcomModal, isOpen, welcomeToCalcomModal, ... |
| `apps/web/modules/users/components/UserTable/BulkActions/DynamicLink.tsx` | dynamicLinkOfSelectedUsers, dynamicLinkVisible, T, users, isCopied, ... |
| `packages/app-store/giphy/components/SearchDialog.tsx` | t, isPending, searchGiphy, renderTab, setGifImage, ... |
| `packages/app-store/giphy/components/SelectGifInput.tsx` | props, ISelectGifInput, selectedGif, setShowDialog, showDialog, ... |
| `packages/app-store/office365video/components/AccountDialog.tsx` | props, AccountDialog |
| `packages/app-store/zapier/components/TemplateCard.tsx` | TemplateCard |
| `packages/coss-ui/src/components/alert.tsx` | alertVariants, Alert |
| `packages/coss-ui/src/components/button.tsx` | typeValue, defaultProps, Button |
| `packages/coss-ui/src/components/dialog.tsx` | props, DialogTrigger, DialogClose, DialogHeader |
| `packages/coss-ui/src/components/form.tsx` | Form |
| `packages/coss-ui/src/components/input-group.tsx` | InputGroupInput |
| `packages/features/apps/components/AppSetDefaultLinkDialog.tsx` | t, eventLocationTypeOptions, form, AppSetDefaultLinkDialog |
| `packages/features/calendars/components/NoAvailabilityDialog.tsx` | NoAvailabilityDialog, isOpenDialog, t, t, p, ... |
| `packages/features/eventtypes/components/dialogs/HostEditDialogs.tsx` | props, option, newPriority, setIsOpenDialog, isOpenDialog, ... |
| `packages/features/eventtypes/lib/types.ts` | PrivateLinkWithOptions |
| `packages/features/schedules/components/DateOverrideInputDialog.tsx` | DateOverrideInputDialog, setOpen, open |
| `packages/features/settings/SectionBottomActions.tsx` | SectionBottomActions |
| `packages/features/settings/ThemeLabel.tsx` | ThemeLabelProps, variant, register, value, label, ... |
| `packages/lib/checkIfItFallbackImage.ts` | checkIfItFallbackImage, fetchedImgSrc |
| `packages/lib/hooks/useCallbackRef.ts` | callbackRef, C, callback, useCallbackRef |
| `packages/lib/hooks/useCopy.ts` | noop, resetCopyStatus, useCopy, copyToClipboard, setIsCopied, ... |
| `packages/lib/hooks/useIsomorphicLayoutEffect.ts` | useIsomorphicLayoutEffect |
| `packages/platform/atoms/availability/AvailabilitySettings.tsx` | DeleteDialogButton, t |
| `packages/platform/atoms/connect/apple/AppleConnect.tsx` | isChecking, AppleConnect, checked, displayedLabel, isDisabled, ... |
| `packages/platform/atoms/create-schedule/CreateScheduleForm.tsx` | isCreateSchedulePending, toast, register, CreateScheduleForm, t, ... |
| `packages/platform/atoms/create-schedule/wrappers/CreateSchedulePlatformWrapper.tsx` | CreateSchedulePlatformWrapper, setIsDialogOpen, t, isDialogOpen |
| `packages/platform/atoms/event-types/__tests__/EventTypeListItem.test.tsx` | ConfirmationDialogContent |
| `packages/platform/atoms/hooks/connect/useConnect.ts` | useSaveCalendarCredentials, mutation |
| `packages/platform/atoms/hooks/schedules/useAtomCreateSchedule.ts` | useAtomCreateSchedule, queryClient |
| `packages/platform/atoms/src/components/ui/toaster.tsx` | toasts, Toaster |
| `packages/ui/components/address/fields.tsx` | className, addOnLeading, t, InputField, id, ... |
| `packages/ui/components/button/SplitButton.tsx` | forwardedRef, SplitButton |
| `packages/ui/components/command/Command.tsx` | CommandDialog |
| `packages/ui/components/disconnect-calendar-integration/DisconnectIntegration.tsx` | DisconnectIntegrationComponent, t |
| `packages/ui/components/form/inputs/Input.tsx` | ref, PasswordField, NumberInput, props, ref, ... |
| `packages/ui/components/image-uploader/BannerUploader.tsx` | onInputFile, setFile, t, BannerUploader, setCroppedAreaPixels, ... |
| `packages/ui/components/image-uploader/Common.tsx` | onLoad, options, ReadAsMethod, method, setFile, ... |
| `packages/ui/components/image-uploader/ImageUploader.tsx` | onInputFile, result, setCroppedAreaPixels, ImageUploader, showCroppedImage, ... |
| `packages/ui/components/navigation/tabs/HorizontalTabs.tsx` | navRef, lastScrolledActiveHrefRef, HorizontalTabs |
| `packages/ui/components/radio/Radio.tsx` | Group, props |

## Entry Points

- `apps/web/modules/event-types/components/MultiplePrivateLinksController.tsx::MultiplePrivateLinksController`
- `apps/web/modules/settings/my-account/profile-view.tsx::ProfileView`
- `apps/web/components/dialog/EditLocationDialog.tsx::EditLocationDialog`
- `apps/web/modules/auth/login-view.tsx::Login`
- `apps/web/modules/settings/oauth/view/OAuthClientDetailsDialog.tsx::OAuthClientDetailsDialog`

## Connected Communities

- **bookings/components +105 dirs** (75 cross-edges)
- **packages/lib +191 dirs** (44 cross-edges)
- **tabs/advanced +144 dirs** (22 cross-edges)
- **packages/lib +137 dirs** (13 cross-edges)
- **components/dialog +48 dirs** (12 cross-edges)
- **packages/lib +68 dirs** (8 cross-edges)
- **watchlist/operations +22 dirs** (8 cross-edges)
- **packages/lib +35 dirs** (7 cross-edges)
- **embed-core/src +14 dirs** (6 cross-edges)
- **src/components +13 dirs** (5 cross-edges)
- **src/components +11 dirs** (5 cross-edges)
- **bookings/components +28 dirs** (5 cross-edges)
- **. +39 dirs** (4 cross-edges)
- **atoms/availability +8 dirs** (3 cross-edges)
- **components/image-uploader** (3 cross-edges)
- **embed-core/src +10 dirs** (2 cross-edges)
- **bookings/components +42 dirs** (2 cross-edges)
- **packages/lib · checkWCAGContrastColor** (2 cross-edges)
- **packages/lib +33 dirs** (2 cross-edges)
- **components/filters +9 dirs** (2 cross-edges)
- **builders/CalendarEvent +14 dirs** (1 cross-edges)
- **lib/payment +12 dirs · GetAccountRecordsForRRSkip** (1 cross-edges)
- **packages/lib +7 dirs** (1 cross-edges)
- **components/locations +29 dirs** (1 cross-edges)
- **web · revalidateSettingsProfile** (1 cross-edges)
- **packages/lib · hasKeyInMetadata** (1 cross-edges)
- **hooks/connect · useCheck** (1 cross-edges)
- **_utils/oauth +18 dirs** (1 cross-edges)
- **webhooks/views +3 dirs** (1 cross-edges)
- **app-store +3 dirs · cancelAttendeeSeat** (1 cross-edges)
- **bookings/views +2 dirs** (1 cross-edges)
- **app-store +1 dirs · getMessageForOrganizer** (1 cross-edges)
- **packages/lib +30 dirs · add** (1 cross-edges)
- **lib/service +30 dirs** (1 cross-edges)
- **hooks +12 dirs** (1 cross-edges)
- **lib/handleNewBooking +47 dirs** (1 cross-edges)
- **components/dialog +1 dirs** (1 cross-edges)
- **. +5 dirs · contains** (1 cross-edges)
- **modules/shell +2 dirs · useTheme** (1 cross-edges)
- **users/validators +43 dirs** (1 cross-edges)
- **components/settings · isOverlapping** (1 cross-edges)
- **packages/lib · isLinkExpired** (1 cross-edges)
- **. +4 dirs · useTabsNavigations** (1 cross-edges)

## How to Explore

```
analyze(operation:"communities", id:"community-1022")
explore(operation:"context", task:"understand components/dialog +70 dirs", format:"gcx")
relations(operation:"usages", target:{symbol:"apps/web/modules/event-types/components/MultiplePrivateLinksController.tsx::MultiplePrivateLinksController"}, format:"gcx")
```

_`format: "gcx"` returns the [GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27% fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or the Go `github.com/gortexhq/gcx-go` package decode either._
