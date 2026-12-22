---
name: gortex-tabs-advanced-144-dirs
description: "Work in the tabs/advanced +144 dirs area — 1981 symbols across 229 files (80% cohesion)"
---

# tabs/advanced +144 dirs

1981 symbols | 229 files | 80% cohesion

## When to Use

Use this skill when working on files in:
- ``
- `apps/api/v2/src/app.controller.ts`
- `apps/api/v2/src/platform/event-types/event-types_2024_04_15/inputs/enums/period-type.ts`
- `apps/web/app/(use-page-wrapper)/settings/(admin-layout)/admin/playground/layout.tsx`
- `apps/web/app/(use-page-wrapper)/settings/(admin-layout)/admin/playground/page.tsx`
- `apps/web/components/apps/alby/AlbyPaymentComponent.tsx`
- `apps/web/components/apps/installation/AccountsStepCard.tsx`
- `apps/web/components/apps/installation/EventTypeConferencingAppSettings.tsx`
- `apps/web/components/booking/CancelBooking.tsx`
- `apps/web/components/dialog/WrongAssignmentDialog.tsx`
- `apps/web/components/getting-started/steps-views/UserProfile.tsx`
- `apps/web/components/setup/AdminUser.tsx`
- `apps/web/components/ui/LinkIconButton.tsx`
- `apps/web/components/ui/SettingInputContainer.tsx`
- `apps/web/components/ui/form/DatePicker.tsx`
- `apps/web/modules/apps/components/AppCard.tsx`
- `apps/web/modules/auth/setup-view.tsx`
- `apps/web/modules/bookings/components/AvailableTimes.tsx`
- `apps/web/modules/bookings/components/AvailableTimesHeader.tsx`
- `apps/web/modules/bookings/components/OutOfOfficeInSlots.tsx`
- `apps/web/modules/bookings/components/event-meta/AvailableEventLocations.tsx`
- `apps/web/modules/bookings/components/event-meta/Locations.tsx`
- `apps/web/modules/bookings/components/event-meta/Title.tsx`
- `apps/web/modules/calendars/components/CalendarSwitch.tsx`
- `apps/web/modules/calendars/weeklyview/components/DateValues/index.tsx`
- `apps/web/modules/calendars/weeklyview/components/event/Empty.tsx`
- `apps/web/modules/calendars/weeklyview/components/event/Event.tsx`
- `apps/web/modules/calendars/weeklyview/components/spinner/Spinner.tsx`
- `apps/web/modules/data-table/components/DataTable.tsx`
- `apps/web/modules/data-table/components/DataTableToolbar.tsx`
- `apps/web/modules/data-table/components/filters/AddFilterButton.tsx`
- `apps/web/modules/data-table/components/filters/ColumnVisibilityButton.tsx`
- `apps/web/modules/data-table/components/filters/DateRangeFilter.tsx`
- `apps/web/modules/event-types/components/AddVerifiedEmail.tsx`
- `apps/web/modules/event-types/components/CheckedUserSelect.tsx`
- `apps/web/modules/event-types/components/MultiDropdownSelect.tsx`
- `apps/web/modules/event-types/components/locations/CalVideoSettings.tsx`
- `apps/web/modules/event-types/components/locations/DefaultLocationSettings.tsx`
- `apps/web/modules/event-types/components/locations/HostLocations.tsx`
- `apps/web/modules/event-types/components/locations/LocationInput.tsx`
- `apps/web/modules/event-types/components/locations/LocationSettingsContainer.tsx`
- `apps/web/modules/event-types/components/locations/Locations.tsx`
- `apps/web/modules/event-types/components/tabs/advanced/CustomEventTypeModal.tsx`
- `apps/web/modules/event-types/components/tabs/advanced/DisableAllEmailsSetting.tsx`
- `apps/web/modules/event-types/components/tabs/advanced/DisableReschedulingController.tsx`
- `apps/web/modules/event-types/components/tabs/advanced/EventAdvancedTab.tsx`
- `apps/web/modules/event-types/components/tabs/advanced/EventAdvancedWebWrapper.tsx`
- `apps/web/modules/event-types/components/tabs/advanced/FormBuilder.tsx`
- `apps/web/modules/event-types/components/tabs/advanced/RequiresConfirmationController.tsx`
- `apps/web/modules/event-types/components/tabs/availability/EventAvailabilityTab.tsx`
- `apps/web/modules/event-types/components/tabs/setup/EventSetupTab.tsx`
- `apps/web/modules/filters/components/TeamsFilter.tsx`
- `apps/web/modules/form-builder/components/Components.tsx`
- `apps/web/modules/onboarding/components/EmailInviteForm.tsx`
- `apps/web/modules/onboarding/components/onboarding-browser-view.tsx`
- `apps/web/modules/onboarding/components/onboarding-organization-browser-view.tsx`
- `apps/web/modules/onboarding/components/plan-icon.tsx`
- `apps/web/modules/settings/components/BookerLayoutSelector.tsx`
- `apps/web/modules/settings/my-account/components/CompanyEmailOrganizationBanner.tsx`
- `apps/web/modules/settings/my-account/general-view.tsx`
- `apps/web/modules/settings/oauth/create/OAuthClientCreateModal.tsx`
- `apps/web/modules/settings/oauth/view/OAuthClientFormFields.tsx`
- `apps/web/modules/shell/Kbar.tsx`
- `apps/web/modules/shell/Shell.tsx`
- `apps/web/modules/shell/SideBar.tsx`
- `apps/web/modules/shell/TopNav.tsx`
- `apps/web/modules/shell/navigation/Navigation.tsx`
- `apps/web/modules/shell/navigation/NavigationItem.tsx`
- `apps/web/modules/shell/navigation/useShouldDisplayNavigationItem.ts`
- `apps/web/modules/shell/useBottomNavItems.ts`
- `apps/web/modules/shell/user-dropdown/ProfileDropdown.tsx`
- `apps/web/modules/shell/user-dropdown/UserDropdown.test.tsx`
- `apps/web/modules/shell/user-dropdown/UserDropdown.tsx`
- `apps/web/modules/signup-view.tsx`
- `apps/web/modules/timezone/components/TimezoneSelect.test.tsx`
- `apps/web/modules/timezone/components/TimezoneSelect.tsx`
- `apps/web/modules/users/components/UserForm.tsx`
- `apps/web/modules/users/components/UserTable/BulkActions/EventTypesList.tsx`
- `apps/web/modules/users/components/UserTable/EditSheet/EditUserForm.tsx`
- `apps/web/modules/users/views/users-public-view.tsx`
- `apps/web/modules/webhooks/components/WebhookForm.tsx`
- `apps/web/playwright/login.2fa.e2e.ts`
- `external-call::stdlib:posthog-js`
- `packages/app-store-cli/src/components/Label.tsx`
- `packages/app-store/BookingPageTagManager.test.tsx`
- `packages/app-store/_components/AppCard.tsx`
- `packages/app-store/_components/OmniInstallAppButton.tsx`
- `packages/app-store/_components/crm/WriteToObjectSettings.tsx`
- `packages/app-store/alby/components/EventTypeAppSettingsInterface.tsx`
- `packages/app-store/databuddy/components/EventTypeAppSettingsInterface.tsx`
- `packages/app-store/fathom/components/EventTypeAppSettingsInterface.tsx`
- `packages/app-store/ga4/components/EventTypeAppSettingsInterface.tsx`
- `packages/app-store/gtm/components/EventTypeAppSettingsInterface.tsx`
- `packages/app-store/hitpay/components/EventTypeAppSettingsInterface.tsx`
- `packages/app-store/locations.ts`
- `packages/app-store/metapixel/components/EventTypeAppSettingsInterface.tsx`
- `packages/app-store/paypal/components/EventTypeAppSettingsInterface.tsx`
- `packages/app-store/paypal/lib/Paypal.ts`
- `packages/app-store/paypal/lib/currencyOptions.ts`
- `packages/app-store/plausible/components/EventTypeAppSettingsInterface.tsx`
- `packages/app-store/qr_code/components/EventTypeAppSettingsInterface.tsx`
- `packages/app-store/revolutpayment/components/EventTypeAppSettingsInterface.tsx`
- `packages/app-store/salesforce/components/components/WriteToObjectSettings.tsx`
- `packages/app-store/stripepayment/components/EventTypeAppSettingsInterface.tsx`
- `packages/app-store/stripepayment/lib/utils.ts`
- `packages/app-store/types.d.ts`
- `packages/coss-ui/src/components/command.tsx`
- `packages/coss-ui/src/components/popover.tsx`
- `packages/coss-ui/src/icons.tsx`
- `packages/embeds/embed-core/src/embed-iframe.ts`
- `packages/features/apps/components/AppSetDefaultLinkDialog.tsx`
- `packages/features/bookings/Booker/hooks/useBookingForm.ts`
- `packages/features/calendars/components/DatePicker.tsx`
- `packages/features/calendars/weeklyview/components/DefaultOutOfOfficeSlot.tsx`
- `packages/features/data-table/lib/dateRange.ts`
- `packages/features/eventtypes/components/AssignAllTeamMembers.tsx`
- `packages/features/eventtypes/components/CheckedTeamSelect.tsx`
- `packages/features/eventtypes/components/ChildrenEventTypeSelect.tsx`
- `packages/features/eventtypes/components/CreateEventTypeForm.tsx`
- `packages/features/eventtypes/components/LearnMoreLink.tsx`
- `packages/features/eventtypes/components/dialogs/HostEditDialogs.tsx`
- `packages/features/eventtypes/components/tabs/limits/EventLimitsTab.tsx`
- `packages/features/eventtypes/components/tabs/limits/MaxActiveBookingsPerBookerController.tsx`
- `packages/features/eventtypes/components/tabs/recurring/RecurringEventController.tsx`
- `packages/features/eventtypes/lib/types.ts`
- `packages/features/form-builder/useShouldBeDisabledDueToPrefill.test.ts`
- `packages/features/form-builder/widgets.tsx`
- `packages/features/form/components/CheckboxField.tsx`
- `packages/features/form/components/LocationSelect.tsx`
- `packages/features/form/components/Select.tsx`
- `packages/features/isValidEmail.ts`
- `packages/features/schedules/components/ScheduleComponent.tsx`
- `packages/features/settings/appDir/SettingsHeader.tsx`
- `packages/features/timezone/components/TimezoneSelectComponent.tsx`
- `packages/kysely/types.ts`
- `packages/lib/currencyConversions.ts`
- `packages/lib/hooks/useAsPath.ts`
- `packages/lib/hooks/useRefreshData.ts`
- `packages/lib/invertLogoOnDark.ts`
- `packages/lib/isKeyInObject.ts`
- `packages/lib/timezone.ts`
- `packages/lib/turndownService.ts`
- `packages/lib/weekday.ts`
- `packages/platform/atoms/availability/AvailabilitySettings.tsx`
- `packages/platform/atoms/availability/types.ts`
- `packages/platform/atoms/calendar-settings/wrappers/CalendarSettingsPlatformWrapper.tsx`
- `packages/platform/atoms/destination-calendar/wrappers/DestinationCalendarSettingsPlatformWrapper.tsx`
- `packages/platform/atoms/event-types/hooks/useGetVerifiedEmails.ts`
- `packages/platform/atoms/event-types/hooks/useTabsNavigations.tsx`
- `packages/platform/atoms/event-types/wrappers/EventAdvancedPlatformWrapper.tsx`
- `packages/platform/atoms/event-types/wrappers/EventSetupTabPlatformWrapper.tsx`
- `packages/platform/atoms/hooks/calendars/useUpdateDestinationCalendars.ts`
- `packages/platform/atoms/hooks/useConnectedCalendars.tsx`
- `packages/platform/atoms/hooks/useIsPlatform.ts`
- `packages/platform/atoms/selected-calendars/wrappers/SelectedCalendarsSettingsPlatformWrapper.tsx`
- `packages/platform/atoms/src/components/atoms-wrapper.tsx`
- `packages/platform/atoms/troubleshooter/sidebar/CalendarToggleContainer.tsx`
- `packages/platform/atoms/troubleshooter/wrappers/TroubleshooterPlatformWrapper.tsx`
- `packages/platform/examples/base/src/components/Navbar/index.tsx`
- `packages/platform/examples/base/src/pages/availability/index.tsx`
- `packages/platform/examples/base/src/pages/calendar-view.tsx`
- `packages/platform/examples/base/src/pages/calendars.tsx`
- `packages/platform/examples/base/src/pages/embed.tsx`
- `packages/platform/examples/base/src/pages/router.tsx`
- `packages/ui/classNames.ts`
- `packages/ui/components/__mocks__/UnpublishedEntity.tsx`
- `packages/ui/components/address/AddressInput.tsx`
- `packages/ui/components/address/Select.tsx`
- `packages/ui/components/address/fields.tsx`
- `packages/ui/components/app-list-card/AppListCard.tsx`
- `packages/ui/components/avatar/Avatar.tsx`
- `packages/ui/components/avatar/AvatarGroup.tsx`
- `packages/ui/components/badge/InfoBadge.tsx`
- `packages/ui/components/breadcrumb/Breadcrumb.tsx`
- `packages/ui/components/button/Button.tsx`
- `packages/ui/components/button/LinkIconButton.tsx`
- `packages/ui/components/buttonGroup/ButtonGroup.tsx`
- `packages/ui/components/calendar-switch/CalendarSwitch.tsx`
- `packages/ui/components/card/Card.tsx`
- `packages/ui/components/card/FormCard.tsx`
- `packages/ui/components/card/PanelCard.tsx`
- `packages/ui/components/command/Command.tsx`
- `packages/ui/components/credits/Credits.tsx`
- `packages/ui/components/dialog/Dialog.tsx`
- `packages/ui/components/dialog/dialog.test.tsx`
- `packages/ui/components/divider/Divider.tsx`
- `packages/ui/components/dropdown/Dropdown.tsx`
- `packages/ui/components/editor/Editor.tsx`
- `packages/ui/components/editor/plugins/CustomEnterKeyPlugin.test.tsx`
- `packages/ui/components/editor/plugins/PlainTextPlugin.tsx`
- `packages/ui/components/editor/plugins/customEnterKeyPlugin.tsx`
- `packages/ui/components/filter-select/index.tsx`
- `packages/ui/components/form/checkbox/MultiSelectCheckboxes.tsx`
- `packages/ui/components/form/date-range-picker/Calendar.tsx`
- `packages/ui/components/form/date-range-picker/DateRangePicker.tsx`
- `packages/ui/components/form/datepicker/DatePicker.tsx`
- `packages/ui/components/form/inputs/Input.tsx`
- `packages/ui/components/form/inputs/Label.tsx`
- `packages/ui/components/form/inputs/MultiOptionInput.tsx`
- `packages/ui/components/form/inputs/TextField.tsx`
- `packages/ui/components/form/select/Select.tsx`
- `packages/ui/components/form/select/components.tsx`
- `packages/ui/components/form/select/select.test.tsx`
- `packages/ui/components/form/select/selectTheme.ts`
- `packages/ui/components/form/select/types.ts`
- `packages/ui/components/form/step/Steps.tsx`
- `packages/ui/components/form/switch/SettingsToggle.tsx`
- `packages/ui/components/form/switch/Switch.tsx`
- `packages/ui/components/form/toggleGroup/BooleanToggleGroup.tsx`
- `packages/ui/components/form/toggleGroup/ToggleGroup.tsx`
- `packages/ui/components/form/wizard/WizardForm.tsx`
- `packages/ui/components/form/wizard/wizardForm.test.tsx`
- `packages/ui/components/icon/Icon.tsx`
- `packages/ui/components/list/List.tsx`
- `packages/ui/components/logo/Logo.tsx`
- `packages/ui/components/navigation/tabs/VerticalTabItem.tsx`
- `packages/ui/components/organization-banner/OrgBanner.tsx`
- `packages/ui/components/popover/AnimatedPopover.tsx`
- `packages/ui/components/progress-bar/ProgressBar.tsx`
- `packages/ui/components/radio/Radio.tsx`
- `packages/ui/components/radio/RadioAreaGroup.tsx`
- `packages/ui/components/scrollable/ScrollableArea.tsx`
- `packages/ui/components/section/section.tsx`
- `packages/ui/components/sheet/Sheet.tsx`
- `packages/ui/components/skeleton/Skeleton.tsx`
- `packages/ui/components/table/Table.tsx`
- `packages/ui/components/test-setup.tsx`
- `packages/ui/components/tooltip/Tooltip.tsx`
- `packages/ui/components/top-banner/TopBanner.tsx`

## Key Files

| File | Symbols |
|------|---------|
| `` | focus, of |
| `apps/api/v2/src/app.controller.ts` | Controller |
| `apps/api/v2/src/platform/event-types/event-types_2024_04_15/inputs/enums/period-type.ts` | PeriodType, UNLIMITED, ROLLING, RANGE |
| `apps/web/app/(use-page-wrapper)/settings/(admin-layout)/admin/playground/layout.tsx` | pathname, isPlaygroundRoot, PlaygroundLayout |
| `apps/web/app/(use-page-wrapper)/settings/(admin-layout)/admin/playground/page.tsx` | t, Page |
| `apps/web/components/apps/alby/AlbyPaymentComponent.tsx` | payment, AlbyPaymentComponent, props, parsedData, paymentRequest, ... |
| `apps/web/components/apps/installation/AccountsStepCard.tsx` | AccountsStepCard, selected, t, AccountSelectorProps, setSelected, ... |
| `apps/web/components/apps/installation/EventTypeConferencingAppSettings.tsx` | formMethods, t, LocationsWrapper, prefillLocation |
| `apps/web/components/booking/CancelBooking.tsx` | setAcknowledgeCancellationNoShowFee, cancellationReason, getAppMetadata, bookingCancelledEventProps, handleSelectChange, ... |
| `apps/web/components/dialog/WrongAssignmentDialog.tsx` | renderTeamSelect, showTeamSelector, renderEmailInput, whoShouldHaveReceivedItLabel, renderTeamSelect, ... |
| `apps/web/components/getting-started/steps-views/UserProfile.tsx` | imageSrc, utils, updateProfileHandler, mutation, setFirstRender, ... |
| `apps/web/components/setup/AdminUser.tsx` | onSubmit, formMethods, onError, props, longWebsiteUrl, ... |
| `apps/web/components/ui/LinkIconButton.tsx` | LinkIconButtonProps, LinkIconButton, props |
| `apps/web/components/ui/SettingInputContainer.tsx` | SettingInputContainer |
| `apps/web/components/ui/form/DatePicker.tsx` | DatePicker |
| `apps/web/modules/apps/components/AppCard.tsx` | e, props.onClick, props.onClick, e |
| `apps/web/modules/auth/setup-view.tsx` | steps.content, setIsPending, nav |
| `apps/web/modules/bookings/components/AvailableTimes.tsx` | time, oooAllDay, AvailableTimes, oooBeforeSlots, reason, ... |
| `apps/web/modules/bookings/components/AvailableTimesHeader.tsx` | isToday, t, isColumnView, layout, AvailableTimesHeader, ... |
| `apps/web/modules/bookings/components/OutOfOfficeInSlots.tsx` | searchParams, emoji, className, notes, toUser, ... |
| `apps/web/modules/bookings/components/event-meta/AvailableEventLocations.tsx` | isPlatform, AvailableEventLocations, filteredLocations, RenderLocationTooltip, isPlatform, ... |
| `apps/web/modules/bookings/components/event-meta/Locations.tsx` | getLocationToDisplay, icon, EventLocations, eventLocationType, translatedLocation, ... |
| `apps/web/modules/bookings/components/event-meta/Title.tsx` | El, EventTitle |
| `apps/web/modules/calendars/components/CalendarSwitch.tsx` | props, type, delegationCredentialId, utils, checkedInternal, ... |
| `apps/web/modules/calendars/weeklyview/components/DateValues/index.tsx` | showTimezone, timezone, date, formatDate, DateValues, ... |
| `apps/web/modules/calendars/weeklyview/components/event/Empty.tsx` | CustomCell |
| `apps/web/modules/calendars/weeklyview/components/event/Event.tsx` | Event, options, timeFormat, dayOfWeek, getStatusColorClass, ... |
| `apps/web/modules/calendars/weeklyview/components/spinner/Spinner.tsx` | Spinner |
| `apps/web/modules/data-table/components/DataTable.tsx` | TData, columnSizingVars, TableHeadLabel, DataTable, rowVirtualizer, ... |
| `apps/web/modules/data-table/components/DataTableToolbar.tsx` | ref, DataTableToolbar |
| `apps/web/modules/data-table/components/filters/AddFilterButton.tsx` | setOpen, activeFilters, open, addFilter, AddFilterButtonComponent, ... |
| `apps/web/modules/data-table/components/filters/ColumnVisibilityButton.tsx` | t, open, TData, setOpen, ColumnVisibilityButtonComponent, ... |
| `apps/web/modules/data-table/components/filters/DateRangeFilter.tsx` | preset, range, showPresets, open, givenTimeZone, ... |
| `apps/web/modules/event-types/components/AddVerifiedEmail.tsx` | refetchVerifiedEmails, t, AddVerifiedEmail, handleVerifyEmail, setIsEmailVerificationModalVisible, ... |
| `apps/web/modules/event-types/components/CheckedUserSelect.tsx` | t, animationRef, CheckedUserSelect |
| `apps/web/modules/event-types/components/MultiDropdownSelect.tsx` | MultiDropdownSelect |
| `apps/web/modules/event-types/components/locations/CalVideoSettings.tsx` | hasTeamPlan, parent, t, CalVideoSettings, isPlatform, ... |
| `apps/web/modules/event-types/components/locations/DefaultLocationSettings.tsx` | control, eventLocationType, getValues, updateLocationField, formState, ... |
| `apps/web/modules/event-types/components/locations/HostLocations.tsx` | inputValue, address, OptionWithIcon, locationType, phoneNumber, ... |
| `apps/web/modules/event-types/components/locations/LocationInput.tsx` | defaultValue, props, label, disableLocationProp, customClassNames, ... |
| `apps/web/modules/event-types/components/locations/LocationSettingsContainer.tsx` | LocationSettingsContainer |
| `apps/web/modules/event-types/components/locations/Locations.tsx` | locationOptions, seatsEnabled, selectedNewOption, defaultInitialLocation, setShowEmptyLocationSelect, ... |
| `apps/web/modules/event-types/components/tabs/advanced/CustomEventTypeModal.tsx` | previewText, CustomEventTypeModalForm, setValue, event, placeHolder_, ... |
| `apps/web/modules/event-types/components/tabs/advanced/DisableAllEmailsSetting.tsx` | setDialogOpen, setConfirmText, confirmText, DisableAllEmailsSetting, title, ... |
| `apps/web/modules/event-types/components/tabs/advanced/DisableReschedulingController.tsx` | setMinimumRescheduleNoticeValue, setShouldShowRadioButtons, radioGroupOnValueChangeRef, valueToSet, handler, ... |
| `apps/web/modules/event-types/components/tabs/advanced/EventAdvancedTab.tsx` | _isLocked, setMultiplePrivateLinksVisible, customReplyToEmailLocked, _field, selectedSecondaryEmailId, ... |
| `apps/web/modules/event-types/components/tabs/advanced/EventAdvancedWebWrapper.tsx` | connectedCalendarsQuery, verifiedEmails, EventAdvancedWebWrapper |
| `apps/web/modules/event-types/components/tabs/advanced/FormBuilder.tsx` | variantFields, variantName, VariantFields, setFirstRender, variantNames, ... |
| `apps/web/modules/event-types/components/tabs/advanced/RequiresConfirmationController.tsx` | options, defaultValue, formMethods, requiresConfirmationForFreeEmail, RequiresConfirmationController, ... |
| `apps/web/modules/event-types/components/tabs/availability/EventAvailabilityTab.tsx` | formMethods, schedules, getValues, isPending, t, ... |
| `apps/web/modules/event-types/components/tabs/setup/EventSetupTab.tsx` | team, _field, multipleDurationOptions, t, isManagedEventType, ... |
| `apps/web/modules/filters/components/TeamsFilter.tsx` | FilterCheckboxFieldsContainer |
| `apps/web/modules/form-builder/components/Components.tsx` | didUserProvideLabel, number.factory, didUserProvideLabel, props, label, ... |
| `apps/web/modules/onboarding/components/EmailInviteForm.tsx` | register, t, setValue, watch, EmailInviteForm |
| `apps/web/modules/onboarding/components/onboarding-browser-view.tsx` | displayUrl, t, events, OnboardingBrowserView, containerVariants, ... |
| `apps/web/modules/onboarding/components/onboarding-organization-browser-view.tsx` | events, containerRef, containerVariants, pathname, displayUrl, ... |
| `apps/web/modules/onboarding/components/plan-icon.tsx` | radius, y, ringSize, PlanIcon, renderSmallUserIcon, ... |
| `apps/web/modules/settings/components/BookerLayoutSelector.tsx` | getValues, control, t, BookerLayoutSelector, shouldShowUserSettings |
| `apps/web/modules/settings/my-account/components/CompanyEmailOrganizationBanner.tsx` | handleLearnMore, redirectPath, handleDismiss |
| `apps/web/modules/settings/my-account/general-view.tsx` | isRequireBookerEmailVerificationChecked, setIsAllowSEOIndexingChecked, watchedTzSchedules, weekStartOptions, setIsAllowDynamicBookingChecked, ... |
| `apps/web/modules/settings/oauth/create/OAuthClientCreateModal.tsx` | OAuthClientCreateFormValues, OAuthClientCreateDialogProps |
| `apps/web/modules/settings/oauth/view/OAuthClientFormFields.tsx` | isFormDisabled, allowUploadingLogo, websiteUrlValidation, t, redirectUriValidation, ... |
| `apps/web/modules/shell/Kbar.tsx` | query, getTooltipContent, KBarTrigger |
| `apps/web/modules/shell/Shell.tsx` | props, isLocaleReady, router, ShellMain |
| `apps/web/modules/shell/SideBar.tsx` | sidebarStylingAttributes, publicPageUrl, isLocaleReady, bottomNavItems, t, ... |
| `apps/web/modules/shell/TopNav.tsx` | t, isEmbed, TopNav |
| `apps/web/modules/shell/navigation/Navigation.tsx` | isCurrent |
| `apps/web/modules/shell/navigation/NavigationItem.tsx` | isLocaleReady, defaultIsCurrent, NavigationItemType, shouldDisplayNavigationItem, shouldDisplayNavigationItem, ... |
| `apps/web/modules/shell/navigation/useShouldDisplayNavigationItem.ts` | item, useShouldDisplayNavigationItem, flags |
| `apps/web/modules/shell/useBottomNavItems.ts` | onClick, utils, t, useBottomNavItems |
| `apps/web/modules/shell/user-dropdown/ProfileDropdown.tsx` | currentOption, ProfileDropdown, sessionData, setMenuOpen, options, ... |
| `apps/web/modules/shell/user-dropdown/UserDropdown.test.tsx` | Icon, MenuItem, MenuSeparator |
| `apps/web/modules/shell/user-dropdown/UserDropdown.tsx` | setMenuOpen, Beacon, isPending, handleHelpClick, menuOpen, ... |
| `apps/web/modules/signup-view.tsx` | accountUnderReview, register, domain, searchParams, watch, ... |
| `apps/web/modules/timezone/components/TimezoneSelect.test.tsx` | renderSelect, openMenu, newProps |
| `apps/web/modules/timezone/components/TimezoneSelect.tsx` | props, TimezoneSelect, combinedData, isPending, data, ... |
| `apps/web/modules/users/components/UserForm.tsx` | weekStartOptions, t, identityProviderOptions, UserForm, form, ... |
| `apps/web/modules/users/components/UserTable/BulkActions/EventTypesList.tsx` | ListItem |
| `apps/web/modules/users/components/UserTable/EditSheet/EditUserForm.tsx` | isOwner, membershipOptions, mutationLoading, EditForm, utils, ... |
| `apps/web/modules/users/views/users-public-view.tsx` | isBioEmpty, isEmbed, eventTypeListItemEmbedStyles, users, _redirect, ... |
| `apps/web/modules/webhooks/components/WebhookForm.tsx` | showVariables, hasUrl, translatedTriggerOptions, getWebhookVariables, hasTime, ... |
| `apps/web/playwright/login.2fa.e2e.ts` | page, removeOtpInput |
| `external-call::stdlib:posthog-js` | posthog-js |
| `packages/app-store-cli/src/components/Label.tsx` | Label |
| `packages/app-store/BookingPageTagManager.test.tsx` | default |
| `packages/app-store/_components/AppCard.tsx` | AppCard, isPlatform, t, LockedIcon, managedDisabled, ... |
| `packages/app-store/_components/OmniInstallAppButton.tsx` | mutation, OmniInstallAppButton, t |
| `packages/app-store/_components/crm/WriteToObjectSettings.tsx` | t, whenToWriteOptions, cancelEditing, editingData, checkboxFieldValueOptions, ... |
| `packages/app-store/alby/components/EventTypeAppSettingsInterface.tsx` | EventTypeAppSettingsInterface, price, selectedCurrency, recurringEventDefined, currency, ... |
| `packages/app-store/databuddy/components/EventTypeAppSettingsInterface.tsx` | client_id, databuddy_api, databuddy_script, EventTypeAppSettingsInterface |
| `packages/app-store/fathom/components/EventTypeAppSettingsInterface.tsx` | EventTypeAppSettingsInterface, trackingId |
| `packages/app-store/ga4/components/EventTypeAppSettingsInterface.tsx` | trackingId, EventTypeAppSettingsInterface |
| `packages/app-store/gtm/components/EventTypeAppSettingsInterface.tsx` | EventTypeAppSettingsInterface, trackingId |
| `packages/app-store/hitpay/components/EventTypeAppSettingsInterface.tsx` | setSelectedCurrency, currency, recurringEventDefined, disableDecimalPlace, selectedCurrency, ... |
| `packages/app-store/locations.ts` | eventLocationType, defaultValueVariable, DefaultEventLocationType, locationKey, EventLocationType, ... |
| `packages/app-store/metapixel/components/EventTypeAppSettingsInterface.tsx` | trackingEvent, trackingId, EventOption, eventOptions, currentOption, ... |
| `packages/app-store/paypal/components/EventTypeAppSettingsInterface.tsx` | setCurrencySymbol, currency, paymentOptionSelectValue, recurringEventDefined, currencySymbol, ... |
| `packages/app-store/paypal/lib/Paypal.ts` | Link |
| `packages/app-store/paypal/lib/currencyOptions.ts` | currencyCode, isAcceptedCurrencyCode |
| `packages/app-store/plausible/components/EventTypeAppSettingsInterface.tsx` | trackingId, EventTypeAppSettingsInterface, plausibleUrl |
| `packages/app-store/qr_code/components/EventTypeAppSettingsInterface.tsx` | t, additionalParameters, setAdditionalParameters, QRCode, eventTypeURL, ... |
| `packages/app-store/revolutpayment/components/EventTypeAppSettingsInterface.tsx` | t, setCurrencySymbol, price, refundDayOptions, setSelectedCurrency, ... |
| `packages/app-store/salesforce/components/components/WriteToObjectSettings.tsx` | setWhenToWriteSelectedOption, WriteToObjectSettings, editingData, saveEditing, whenToWriteSelectedOption, ... |
| `packages/app-store/stripepayment/components/EventTypeAppSettingsInterface.tsx` | autoChargeNoShowFeeIfCancelled, setSelectedCurrency, paymentOption, seatsEnabled, getCurrencySymbol, ... |
| `packages/app-store/stripepayment/lib/utils.ts` | getPremiumPlanPriceValue |
| `packages/app-store/types.d.ts` | EventTypeAppSettingsComponent |
| `packages/coss-ui/src/components/command.tsx` | Command, CommandItem, CommandGroup, CommandList |
| `packages/coss-ui/src/components/popover.tsx` | props, PopoverTrigger |
| `packages/coss-ui/src/icons.tsx` | WrappedIcon |
| `packages/embeds/embed-core/src/embed-iframe.ts` | setStyles, styles, useEmbedStyles, elementName |
| `packages/features/apps/components/AppSetDefaultLinkDialog.tsx` | LocationTypeSetLinkDialogFormProps |
| `packages/features/bookings/Booker/hooks/useBookingForm.ts` | BookingFormValues |
| `packages/features/calendars/components/DatePicker.tsx` | bookingData, newMonth, t, Day, i18n, ... |
| `packages/features/calendars/weeklyview/components/DefaultOutOfOfficeSlot.tsx` | toUser, showNotePublicly, isHoliday, t, className, ... |
| `packages/features/data-table/lib/dateRange.ts` | val, getDefaultEndDate, getDateRangeFromPreset, getDefaultStartDate, preset, ... |
| `packages/features/eventtypes/components/AssignAllTeamMembers.tsx` | AssignAllTeamMembers, t, setValue |
| `packages/features/eventtypes/components/CheckedTeamSelect.tsx` | handleSelectChange, setPriorityDialogOpen, currentOption, t, priority, ... |
| `packages/features/eventtypes/components/ChildrenEventTypeSelect.tsx` | t, ChildrenEventTypeSelect, animationRef |
| `packages/features/eventtypes/components/CreateEventTypeForm.tsx` | isPlatform, firstRender, t, setFirstRender, CreateEventTypeForm, ... |
| `packages/features/eventtypes/components/LearnMoreLink.tsx` | text, LearnMoreLink |
| `packages/features/eventtypes/components/dialogs/HostEditDialogs.tsx` | setNewWeight, getValues, t, setWeight, options, ... |
| `packages/features/eventtypes/components/tabs/limits/EventLimitsTab.tsx` | durationLimitsLocked, hasTeamLimits, IntervalLimitItem, periodDaysWatch, shouldLockDisableProps, ... |
| `packages/features/eventtypes/components/tabs/limits/MaxActiveBookingsPerBookerController.tsx` | setMaxActiveBookingsPerBookerToggle, isRecurringEvent, MaxActiveBookingsPerBookerController, formMethods, maxActiveBookingsPerBookerToggle, ... |
| `packages/features/eventtypes/components/tabs/recurring/RecurringEventController.tsx` | recurringEventState, recurringLocked, t, recurringEventFreqOptions, hasBookingLimitPerBooker, ... |
| `packages/features/eventtypes/lib/types.ts` | EventTypeSetup, EventLocation, Host, CustomInputParsed, AvailabilityOption, ... |
| `packages/features/form-builder/useShouldBeDisabledDueToPrefill.test.ts` | formState, FormState |
| `packages/features/form-builder/widgets.tsx` | NumberWidget |
| `packages/features/form/components/CheckboxField.tsx` | Props |
| `packages/features/form/components/LocationSelect.tsx` | GroupOptionType, isPlatform, LocationOption, isPlatform, getIconFromValue, ... |
| `packages/features/form/components/Select.tsx` | isMulti, hiddenInputValue, mounted, SelectWithValidation, Select, ... |
| `packages/features/isValidEmail.ts` | isValidEmail, email |
| `packages/features/schedules/components/ScheduleComponent.tsx` | fields, TFieldValues, append, TFieldValues, watchDayRange, ... |
| `packages/features/settings/appDir/SettingsHeader.tsx` | Header, t |
| `packages/features/timezone/components/TimezoneSelectComponent.tsx` | state, setAdditionalTimezones, option, data, state, ... |
| `packages/kysely/types.ts` | Avatar, PeriodType |
| `packages/lib/currencyConversions.ts` | convertFromSmallestToPresentableCurrencyUnit, amount, currency, convertToSmallestCurrencyUnit, currency, ... |
| `packages/lib/hooks/useAsPath.ts` | useAsPath, pathname, searchParams, asPath |
| `packages/lib/hooks/useRefreshData.ts` | useRefreshData, refreshData, router, asPath |
| `packages/lib/invertLogoOnDark.ts` | invertLogoOnDark, url, opposite |
| `packages/lib/isKeyInObject.ts` | k, o, isKeyInObject, T |
| `packages/lib/timezone.ts` | addTimezonesToDropdown, timezones |
| `packages/lib/turndownService.ts` | turndown, result, html |
| `packages/lib/weekday.ts` | normalizedLocale, weekdayNames, nameOfDay, day, format, ... |
| `packages/platform/atoms/availability/AvailabilitySettings.tsx` | SmallScreenSideBar |
| `packages/platform/atoms/availability/types.ts` | WeekdayFormat |
| `packages/platform/atoms/calendar-settings/wrappers/CalendarSettingsPlatformWrapper.tsx` | CalendarSettingsPlatformWrapper |
| `packages/platform/atoms/destination-calendar/wrappers/DestinationCalendarSettingsPlatformWrapper.tsx` | calendars, isUpdatingCalendar, updateDestinationCalendars, DestinationCalendarSettingsPlatformWrapper |
| `packages/platform/atoms/event-types/hooks/useGetVerifiedEmails.ts` | accessToken, teamId, isInit, pathname, useGetVerifiedEmails |
| `packages/platform/atoms/event-types/hooks/useTabsNavigations.tsx` | getNavigationProps |
| `packages/platform/atoms/event-types/wrappers/EventAdvancedPlatformWrapper.tsx` | isPending, connectedCalendarsQuery, verifiedEmails, EventAdvancedPlatformWrapper, props, ... |
| `packages/platform/atoms/event-types/wrappers/EventSetupTabPlatformWrapper.tsx` | props, EventSetupTabPlatformWrapper |
| `packages/platform/atoms/hooks/calendars/useUpdateDestinationCalendars.ts` | useUpdateDestinationCalendars, updatedDestinationCalendar, queryClient |
| `packages/platform/atoms/hooks/useConnectedCalendars.tsx` | useConnectedCalendars, isInit, props, calendars |
| `packages/platform/atoms/hooks/useIsPlatform.ts` | useIsPlatform, context |
| `packages/platform/atoms/selected-calendars/wrappers/SelectedCalendarsSettingsPlatformWrapper.tsx` | t, query, SelectedCalendarsSettingsHeading, SelectedCalendarsSettingsPlatformWrapper, t |
| `packages/platform/atoms/src/components/atoms-wrapper.tsx` | options, AtomsWrapper |
| `packages/platform/atoms/troubleshooter/sidebar/CalendarToggleContainer.tsx` | CalendarToggleContainer, calendars |
| `packages/platform/atoms/troubleshooter/wrappers/TroubleshooterPlatformWrapper.tsx` | TroubleshooterComponent, isMobile, isTablet |
| `packages/platform/examples/base/src/components/Navbar/index.tsx` | Navbar |
| `packages/platform/examples/base/src/pages/availability/index.tsx` | props, Availability |
| `packages/platform/examples/base/src/pages/calendar-view.tsx` | CalendarViewAtom, props |
| `packages/platform/examples/base/src/pages/calendars.tsx` | props, Calendars |
| `packages/platform/examples/base/src/pages/embed.tsx` | Embed, props |
| `packages/platform/examples/base/src/pages/router.tsx` | props, Router |
| `packages/ui/classNames.ts` | classes, classNames |
| `packages/ui/components/__mocks__/UnpublishedEntity.tsx` | UnpublishedEntity |
| `packages/ui/components/address/AddressInput.tsx` | AddressInput |
| `packages/ui/components/address/Select.tsx` | Select, Option, UnstyledSelect, SelectProps, InputComponent, ... |
| `packages/ui/components/address/fields.tsx` | Label, Input, props, t, labelProps, ... |
| `packages/ui/components/app-list-card/AppListCard.tsx` | isTemplate, title, logo, t, children, ... |
| `packages/ui/components/avatar/Avatar.tsx` | avatarClass, avatarClasses, size, imageSrc, Avatar, ... |
| `packages/ui/components/avatar/AvatarGroup.tsx` | AvatarGroupProps, truncateAfter, AvatarGroup, LENGTH, numTruncatedAvatars, ... |
| `packages/ui/components/badge/InfoBadge.tsx` | InfoBadge |
| `packages/ui/components/breadcrumb/Breadcrumb.tsx` | BreadcrumbItem |
| `packages/ui/components/button/Button.tsx` | EndIcon, isLink, type, forwardedRef, passThroughProps, ... |
| `packages/ui/components/button/LinkIconButton.tsx` | props, LinkIconButton |
| `packages/ui/components/buttonGroup/ButtonGroup.tsx` | firstButton, radius, style, size, ButtonGroup |
| `packages/ui/components/calendar-switch/CalendarSwitch.tsx` | translations, children, ICalendarSwitchProps, isLoading, name, ... |
| `packages/ui/components/card/Card.tsx` | cvaCardTypeByVariant, LinkComponent, Card |
| `packages/ui/components/card/FormCard.tsx` | toggleFormCard, FormCard, isCollapsed, toggleFormCard, setIsCollapsed |
| `packages/ui/components/card/PanelCard.tsx` | toggleCollapse, toggleCollapse, setIsCollapsed, PanelCard, contentId, ... |
| `packages/ui/components/command/Command.tsx` | CommandShortcut |
| `packages/ui/components/credits/Credits.tsx` | hasMounted, setHasMounted, Credits |
| `packages/ui/components/dialog/Dialog.tsx` | props, t, DialogClose, props, buttonProps, ... |
| `packages/ui/components/dialog/dialog.test.tsx` | props, TestDialog |
| `packages/ui/components/divider/Divider.tsx` | Divider |
| `packages/ui/components/dropdown/Dropdown.tsx` | isLink, linkProps, ButtonOrLink, _ref |
| `packages/ui/components/editor/Editor.tsx` | editable, plainText, Editor, props |
| `packages/ui/components/editor/plugins/CustomEnterKeyPlugin.test.tsx` | TestEditor |
| `packages/ui/components/editor/plugins/PlainTextPlugin.tsx` | editor, PlainTextPlugin |
| `packages/ui/components/editor/plugins/customEnterKeyPlugin.tsx` | CustomEnterKeyPlugin, editor |
| `packages/ui/components/filter-select/index.tsx` | FilterSelect, selectedOption |
| `packages/ui/components/form/checkbox/MultiSelectCheckboxes.tsx` | Option, MultiSelectionCheckboxesProps |
| `packages/ui/components/form/date-range-picker/Calendar.tsx` | Calendar |
| `packages/ui/components/form/date-range-picker/DateRangePicker.tsx` | handleDayMouseLeave, hoverRangeModifier, setHoveredDate, hoveredDate, DatePickerWithRange, ... |
| `packages/ui/components/form/datepicker/DatePicker.tsx` | fromDate, DatePicker, newDate, handleDayClick, calendar |
| `packages/ui/components/form/inputs/Input.tsx` | TextAreaInput, isPasswordVisible, t, props, passThrough, ... |
| `packages/ui/components/form/inputs/Label.tsx` | Label, restProps, props, className |
| `packages/ui/components/form/inputs/MultiOptionInput.tsx` | options, moveDown, control, addOption, index, ... |
| `packages/ui/components/form/inputs/TextField.tsx` | labelSrOnly, type, addOnClassname, noLabel, disabled, ... |
| `packages/ui/components/form/select/Select.tsx` | state, option, singleValue, passThrough, menuList, ... |
| `packages/ui/components/form/select/components.tsx` | ControlComponent, controlProps, Option, InputComponent, dataTestId, ... |
| `packages/ui/components/form/select/select.test.tsx` | newProps, renderSelectWithForm |
| `packages/ui/components/form/select/selectTheme.ts` | getReactSelectProps, Option, Group, IsMulti |
| `packages/ui/components/form/select/types.ts` | SelectProps |
| `packages/ui/components/form/step/Steps.tsx` | StepsProps, disableNavigation, stepLabel, StepWithNav, navigateToStep, ... |
| `packages/ui/components/form/switch/SettingsToggle.tsx` | animateRef, SettingsToggle |
| `packages/ui/components/form/switch/Switch.tsx` | size, label, id, Switch, props, ... |
| `packages/ui/components/form/toggleGroup/BooleanToggleGroup.tsx` | t, props, boolean, yesNo, label, ... |
| `packages/ui/components/form/toggleGroup/ToggleGroup.tsx` | ToggleGroup, OptionalTooltipWrapper, uncontrolledValue, setUncontrolledValue, isControlled |
| `packages/ui/components/form/wizard/WizardForm.tsx` | isFirstStep, currentStep, currentStepisPending, WizardForm, maxSteps, ... |
| `packages/ui/components/form/wizard/wizardForm.test.tsx` | renderComponent, extraProps |
| `packages/ui/components/icon/Icon.tsx` | Icon |
| `packages/ui/components/list/List.tsx` | TComponent, TComponent, props, ListProps, elementType, ... |
| `packages/ui/components/logo/Logo.tsx` | Logo |
| `packages/ui/components/navigation/tabs/VerticalTabItem.tsx` | VerticalTabItem, t, isCurrent |
| `packages/ui/components/organization-banner/OrgBanner.tsx` | OrgBanner, imageSrc, props, height, alt, ... |
| `packages/ui/components/popover/AnimatedPopover.tsx` | handleResize, x, align, setOpen, setAlign, ... |
| `packages/ui/components/progress-bar/ProgressBar.tsx` | clampedPercentage, progressBarStyles, ProgressBar |
| `packages/ui/components/radio/Radio.tsx` | props, Radio, Indicator, Label, RadioField, ... |
| `packages/ui/components/radio/RadioAreaGroup.tsx` | id, radioAreaId, RadioArea |
| `packages/ui/components/scrollable/ScrollableArea.tsx` | isOverflowingY, setIsOverflowingY, ScrollableArea, scrollableRef |
| `packages/ui/components/section/section.tsx` | animateRef, SubSectionContent, Title, Root, Icon, ... |
| `packages/ui/components/sheet/Sheet.tsx` | SheetFooter |
| `packages/ui/components/skeleton/Skeleton.tsx` | isLocaleReady, Component, Skeleton, T |
| `packages/ui/components/table/Table.tsx` | Cell |
| `packages/ui/components/test-setup.tsx` | AnimatePresence |
| `packages/ui/components/tooltip/Tooltip.tsx` | Content, trigger, Tooltip |
| `packages/ui/components/top-banner/TopBanner.tsx` | actions, renderDefaultIconByVariant, defaultIcon, TopBannerProps, props, ... |

## Entry Points

- `apps/web/modules/event-types/components/tabs/advanced/EventAdvancedTab.tsx::EventAdvancedTab`
- `packages/features/eventtypes/components/tabs/limits/EventLimitsTab.tsx::EventLimitsTab`
- `apps/web/modules/signup-view.tsx::Signup`
- `apps/web/modules/event-types/components/tabs/setup/EventSetupTab.tsx::EventSetupTab`
- `packages/app-store/stripepayment/components/EventTypeAppSettingsInterface.tsx::EventTypeAppSettingsInterface`

## Connected Communities

- **packages/lib +191 dirs** (106 cross-edges)
- **bookings/components +105 dirs** (96 cross-edges)
- **users/validators +43 dirs** (18 cross-edges)
- **packages/lib +35 dirs** (16 cross-edges)
- **packages/lib +33 dirs** (12 cross-edges)
- **watchlist/operations +22 dirs** (11 cross-edges)
- **bookings/components +42 dirs** (9 cross-edges)
- **packages/lib +68 dirs** (9 cross-edges)
- **platform/atoms · ConferencingAppsViewPlatformWra…** (6 cross-edges)
- **lib/service +30 dirs** (6 cross-edges)
- **src/components +13 dirs** (6 cross-edges)
- **server +23 dirs** (6 cross-edges)
- **lib/payment +12 dirs · GetAccountRecordsForRRSkip** (5 cross-edges)
- **components/dialog +48 dirs** (5 cross-edges)
- **components/filters +9 dirs** (4 cross-edges)
- **src/templates +18 dirs** (4 cross-edges)
- **app-store · CrmFieldType** (4 cross-edges)
- **components/locations +29 dirs** (3 cross-edges)
- **packages/lib +3 dirs · RecurringBookings** (3 cross-edges)
- **hooks +12 dirs** (3 cross-edges)
- **packages/lib +6 dirs** (3 cross-edges)
- **lib/handleNewBooking +47 dirs** (3 cross-edges)
- **web/playwright +24 dirs** (3 cross-edges)
- **packages/lib +30 dirs · add** (3 cross-edges)
- **app-store +35 dirs** (3 cross-edges)
- **packages/lib +137 dirs** (3 cross-edges)
- **. +5 dirs · getEventName** (3 cross-edges)
- **. +13 dirs** (2 cross-edges)
- **embed-core/src · useEmbedNonStylesConfig** (2 cross-edges)
- **modules/shell +2 dirs · useTheme** (2 cross-edges)
- **apps/installation +3 dirs** (2 cross-edges)
- **packages/lib · checkWCAGContrastColor** (2 cross-edges)
- **packages/lib +7 dirs** (2 cross-edges)
- **embed-core/src +5 dirs** (2 cross-edges)
- **weeklyview/components +3 dirs** (2 cross-edges)
- **components/components · cancelEditing** (2 cross-edges)
- **src/components +11 dirs** (2 cross-edges)
- **atoms/hooks +32 dirs** (2 cross-edges)
- **_components/crm** (2 cross-edges)
- **embed-core/src +10 dirs** (1 cross-edges)
- **packages/lib · formatWeekday** (1 cross-edges)
- **_utils/oauth +18 dirs** (1 cross-edges)
- **form/date-range-picker · handleDayClick** (1 cross-edges)
- **Booker/hooks +4 dirs** (1 cross-edges)
- **event-types/components +1 dirs · generateHashedLink** (1 cross-edges)
- **troubleshooter/components +2 dirs** (1 cross-edges)
- **hooks · fromEntriesWithDuplicateKeys** (1 cross-edges)
- **embed-core/src +7 dirs** (1 cross-edges)
- **data-table/hooks · getAdjustedColumnSizing** (1 cross-edges)
- **bookings/components +2 dirs · filterBySearchText** (1 cross-edges)
- **. +1 dirs · verifier.verifyFieldAddition** (1 cross-edges)
- **builders/CalendarEvent +14 dirs** (1 cross-edges)
- **UserTable/EditSheet +1 dirs · EditModeFooter** (1 cross-edges)
- **embed-core/src +23 dirs** (1 cross-edges)
- **. +4 dirs · padStart** (1 cross-edges)
- **. +1 dirs · getWeekdayNames** (1 cross-edges)
- **webhooks/lib · customTemplate** (1 cross-edges)
- **busyTimes/services +3 dirs** (1 cross-edges)
- **form/wizard · useWizardState** (1 cross-edges)
- **bookings/components +6 dirs** (1 cross-edges)
- **data-table/hooks +1 dirs** (1 cross-edges)
- **app-store · useAddAppMutation** (1 cross-edges)
- **bookings/lib +25 dirs** (1 cross-edges)
- **components/dialog +70 dirs** (1 cross-edges)
- **. +5 dirs · contains** (1 cross-edges)
- **packages/lib · hasExpiryTimePassed** (1 cross-edges)
- **web/modules +3 dirs** (1 cross-edges)
- **. +9 dirs** (1 cross-edges)
- **signup/utils +26 dirs** (1 cross-edges)
- **packages/lib +12 dirs** (1 cross-edges)

## How to Explore

```
analyze(operation:"communities", id:"community-2087")
explore(operation:"context", task:"understand tabs/advanced +144 dirs", format:"gcx")
relations(operation:"usages", target:{symbol:"apps/web/modules/event-types/components/tabs/advanced/EventAdvancedTab.tsx::EventAdvancedTab"}, format:"gcx")
```

_`format: "gcx"` returns the [GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27% fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or the Go `github.com/gortexhq/gcx-go` package decode either._
