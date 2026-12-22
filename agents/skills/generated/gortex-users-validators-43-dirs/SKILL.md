---
name: gortex-users-validators-43-dirs
description: "Work in the users/validators +43 dirs area — 385 symbols across 53 files (56% cohesion)"
---

# users/validators +43 dirs

385 symbols | 53 files | 56% cohesion

## When to Use

Use this skill when working on files in:
- ``
- `apps/api/v2/src/bootstrap.ts`
- `apps/api/v2/src/modules/auth/guards/optional-api-auth/optional-api-auth.guard.ts`
- `apps/api/v2/src/modules/cal-unified-calendars/controllers/cal-unified-calendars.controller.ts`
- `apps/api/v2/src/modules/users/validators/localeValidator.ts`
- `apps/api/v2/src/modules/users/validators/themeValidator.ts`
- `apps/api/v2/src/modules/users/validators/timeFormatValidator.ts`
- `apps/api/v2/src/modules/users/validators/weekdayValidator.ts`
- `apps/api/v2/src/platform/bookings/2024-08-13/services/input.service.ts`
- `apps/web/components/phone-input/PhoneInput.test.ts`
- `apps/web/instrumentation-client.ts`
- `apps/web/modules/apps/components/AllApps.tsx`
- `apps/web/modules/data-table/components/filters/MultiSelectFilterOptions.tsx`
- `apps/web/modules/embed/components/Embed.tsx`
- `apps/web/modules/event-types/components/tabs/advanced/CustomEventTypeModal.tsx`
- `apps/web/modules/event-types/components/tabs/availability/EventAvailabilityTab.tsx`
- `apps/web/modules/filters/components/TeamsFilter.tsx`
- `apps/web/modules/form-builder/components/Components.tsx`
- `apps/web/playwright/booking-confirm-reject.e2e.ts`
- `apps/web/playwright/embed-code-generator.e2e.ts`
- `apps/web/playwright/fixtures/users.ts`
- `apps/web/playwright/lib/testUtils.ts`
- `packages/app-store-cli/src/build.ts`
- `packages/app-store-cli/src/utils/getAppName.ts`
- `packages/app-store-cli/src/validateCreateAppFlags.ts`
- `packages/app-store/revolutpayment/__tests__/reconcile.test.ts`
- `packages/app-store/salesforce/lib/__tests__/salesforceMock.ts`
- `packages/app-store/zoho-bigin/api/callback.ts`
- `packages/app-store/zohocrm/api/callback.ts`
- `packages/embeds/embed-core/playwright/lib/testUtils.ts`
- `packages/embeds/embed-core/test/__mocks__/windowMatchMedia.ts`
- `packages/features/bookings/lib/EventManager.ts`
- `packages/features/bookings/lib/handleNewBooking/validateEventLength.ts`
- `packages/features/eventtypes/lib/eventNaming.ts`
- `packages/features/form-builder/schema.ts`
- `packages/features/webhooks/lib/__tests__/consumer/WebhookTaskConsumer.test.ts`
- `packages/features/webhooks/lib/integrationTemplate.tsx`
- `packages/i18n/next-i18next.config.test.ts`
- `packages/lib/auth/isPasswordValid.ts`
- `packages/lib/isProblematicTimezone.ts`
- `packages/lib/validateBookerLayouts.ts`
- `packages/platform/atoms/event-types/hooks/usePlatformTabsNavigations.tsx`
- `packages/platform/atoms/event-types/wrappers/EventTeamAssignmentTabPlatformWrapper.tsx`
- `packages/platform/atoms/event-types/wrappers/EventTypePlatformWrapper.tsx`
- `packages/platform/atoms/hooks/useVerifyCode.ts`
- `packages/platform/types/event-types/event-types_2024_06_14/inputs/booker-layouts.input.ts`
- `packages/platform/types/event-types/event-types_2024_06_14/inputs/booking-fields.input.ts`
- `packages/prisma/zod-utils.ts`
- `packages/testing/src/lib/bookingScenario/expects.ts`
- `packages/ui/components/editor/plugins/ToolbarPlugin.test.tsx`
- `packages/ui/components/editor/plugins/ToolbarPlugin.tsx`
- `packages/ui/components/editor/types.ts`
- `packages/ui/components/file-uploader/FileUploader.tsx`

## Key Files

| File | Symbols |
|------|---------|
| `` | parseFromString, blur, includes, match |
| `apps/api/v2/src/bootstrap.ts` | request, extractor, headerVersion |
| `apps/api/v2/src/modules/auth/guards/optional-api-auth/optional-api-auth.guard.ts` | error, onlyClientIdProvided, user, noAuthProvided, handleRequest, ... |
| `apps/api/v2/src/modules/cal-unified-calendars/controllers/cal-unified-calendars.controller.ts` | timeMax, userId, data, listConnectionEvents, timeMin, ... |
| `apps/api/v2/src/modules/users/validators/localeValidator.ts` | defaultMessage, validate, locale, LocaleValidator, localeValues |
| `apps/api/v2/src/modules/users/validators/themeValidator.ts` | theme, validate, themeValues, defaultMessage, ThemeValidator |
| `apps/api/v2/src/modules/users/validators/timeFormatValidator.ts` | TimeFormatValidator, timeFormatValues, validate, defaultMessage, timeFormat |
| `apps/api/v2/src/modules/users/validators/weekdayValidator.ts` | validate, weekday, defaultMessage, WeekdayValidator, weekdays |
| `apps/api/v2/src/platform/bookings/2024-08-13/services/input.service.ts` | inputBookingLocation, eventTypeLocations, dbEventType, allowedIntegrations, allowedLocationTypes, ... |
| `apps/web/components/phone-input/PhoneInput.test.ts` | countMaskDigits, mask |
| `apps/web/instrumentation-client.ts` | beforeSend, event |
| `apps/web/modules/apps/components/AllApps.tsx` | appsContainerRef, filteredApps, AllApps, enableAnimation, selectedCategory, ... |
| `apps/web/modules/data-table/components/filters/MultiSelectFilterOptions.tsx` | updateFilter, MultiSelectFilterOptions |
| `apps/web/modules/embed/components/Embed.tsx` | updatedDatesAndTimes, selectedSlots, slot, handleSlotClick, selectedDatesAndTimesForEvent, ... |
| `apps/web/modules/event-types/components/tabs/advanced/CustomEventTypeModal.tsx` | value, validate, validationResult |
| `apps/web/modules/event-types/components/tabs/availability/EventAvailabilityTab.tsx` | dayNum, dayNum, filterDays, filterDays |
| `apps/web/modules/filters/components/TeamsFilter.tsx` | pushItemToKey, t, users, getCheckedOptionsNames, teams, ... |
| `apps/web/modules/form-builder/components/Components.tsx` | checkbox.factory |
| `apps/web/playwright/booking-confirm-reject.e2e.ts` | fn, isRetryable, delayMs, T, errorMessage, ... |
| `apps/web/playwright/embed-code-generator.e2e.ts` | message |
| `apps/web/playwright/fixtures/users.ts` | errorMessage, delayMs, fn, isRetryable, error, ... |
| `apps/web/playwright/lib/testUtils.ts` | expectSlotNotAllowedToBook, page |
| `packages/app-store-cli/src/build.ts` | app, app, isCalendarApp, isCrmApp |
| `packages/app-store-cli/src/utils/getAppName.ts` | candidatePath, dirName, getAppName, isValidAppName, candidatePath |
| `packages/app-store-cli/src/validateCreateAppFlags.ts` | validateCreateAppFlags |
| `packages/app-store/revolutpayment/__tests__/reconcile.test.ts` | args, sql, ids, countCalls, count, ... |
| `packages/app-store/salesforce/lib/__tests__/salesforceMock.ts` | websiteLikeMatch, emailsMatch, handleQuery, emailMatch, emails, ... |
| `packages/app-store/zoho-bigin/api/callback.ts` | accountsServer, isAuthorizedAccountsServerUrl, authorizedAccountServers |
| `packages/app-store/zohocrm/api/callback.ts` | accountsServer, isAuthorizedAccountsServerUrl, authorizedAccountServers |
| `packages/embeds/embed-core/playwright/lib/testUtils.ts` | assertNoRequestIsBlocked, page |
| `packages/embeds/embed-core/test/__mocks__/windowMatchMedia.ts` | mockWindowMatchMedia, query, fakeDeviceMatchesMediaQuery, queryType |
| `packages/features/bookings/lib/EventManager.ts` | isCalendarResult, result |
| `packages/features/bookings/lib/handleNewBooking/validateEventLength.ts` | reqEventLength, validEventLengths, _validateEventLength |
| `packages/features/eventtypes/lib/eventNaming.ts` | matches, validVariables, bookingFields, customInputVariables, validateCustomEventName, ... |
| `packages/features/form-builder/schema.ts` | fields, domainLike, url.superRefine, variantInResponse, value, ... |
| `packages/features/webhooks/lib/__tests__/consumer/WebhookTaskConsumer.test.ts` | triggerEvents, createMockFetcher |
| `packages/features/webhooks/lib/integrationTemplate.tsx` | ind, props, hasTemplateIntegration |
| `packages/i18n/next-i18next.config.test.ts` | value, tokens |
| `packages/lib/auth/isPasswordValid.ts` | errors, num, min, low, strict, ... |
| `packages/lib/isProblematicTimezone.ts` | problematicTimezones, tz, isProblematicTimezone |
| `packages/lib/validateBookerLayouts.ts` | settings, enabledLayoutsDoesntContainUnknownLayout, validateBookerLayouts, defaultLayoutIsInEnabledLayouts, atLeastOneLayoutIsEnabled, ... |
| `packages/platform/atoms/event-types/hooks/usePlatformTabsNavigations.tsx` | currentTab, getNavigation, setUrl, usePlatformTabsNavigations, _availability, ... |
| `packages/platform/atoms/event-types/wrappers/EventTeamAssignmentTabPlatformWrapper.tsx` | _props, EventTeamAssignmentTabPlatformWrapper |
| `packages/platform/atoms/event-types/wrappers/EventTypePlatformWrapper.tsx` | callbacksRef, destinationCalendar, err, currentTab, tabsNavigation, ... |
| `packages/platform/atoms/hooks/useVerifyCode.ts` | err, verifyCodeWithSessionNotRequiredMutation.onError, err, verifyCodeWithSessionRequiredMutation.onError |
| `packages/platform/types/event-types/event-types_2024_06_14/inputs/booker-layouts.input.ts` | args, defaultMessage, validate, DefaultLayoutEnabledValidator, object, ... |
| `packages/platform/types/event-types/event-types_2024_06_14/inputs/booking-fields.input.ts` | slugs, bookingFields, InputBookingFieldValidator_2024_06_14, type, slug, ... |
| `packages/prisma/zod-utils.ts` | min, strict, password, num, isPasswordValid, ... |
| `packages/testing/src/lib/bookingScenario/expects.ts` | expectSMSWorkflowToBeNotTriggered, messageWithIncludedString, allSMS |
| `packages/ui/components/editor/plugins/ToolbarPlugin.test.tsx` | Button |
| `packages/ui/components/editor/plugins/ToolbarPlugin.tsx` | toolbarRef, ToolbarPlugin, formatParagraph, formatLargeHeading, formatNumberedList, ... |
| `packages/ui/components/editor/types.ts` | TextEditorProps |
| `packages/ui/components/file-uploader/FileUploader.tsx` | validateFile, file, extensionsString |

## Entry Points

- `packages/app-store/salesforce/lib/__tests__/salesforceMock.ts::handleQuery`

## Connected Communities

- **packages/lib +191 dirs** (42 cross-edges)
- **packages/lib +68 dirs** (10 cross-edges)
- **packages/lib +35 dirs** (6 cross-edges)
- **bookings/components +105 dirs** (5 cross-edges)
- **lib/service +30 dirs** (4 cross-edges)
- **components/locations +29 dirs** (3 cross-edges)
- **. +4 dirs · useTabsNavigations** (3 cross-edges)
- **watchlist/operations +22 dirs** (3 cross-edges)
- **packages/lib +30 dirs · add** (2 cross-edges)
- **platform/atoms · ConferencingAppsViewPlatformWra…** (2 cross-edges)
- **packages/lib +33 dirs** (2 cross-edges)
- **packages/lib +12 dirs** (2 cross-edges)
- **embed-core/src +23 dirs** (2 cross-edges)
- **builders/CalendarEvent +14 dirs** (1 cross-edges)
- **src/modules · getCalendarClientByCredentialId** (1 cross-edges)
- **src/templates +18 dirs** (1 cross-edges)
- **2024-08-13/services +21 dirs** (1 cross-edges)
- **web/playwright +24 dirs** (1 cross-edges)
- **apps/components +3 dirs** (1 cross-edges)
- **types +49 dirs** (1 cross-edges)
- **bookings/components +42 dirs** (1 cross-edges)
- **server +23 dirs** (1 cross-edges)
- **form-builder/utils** (1 cross-edges)
- **src/components +13 dirs** (1 cross-edges)
- **editor/plugins · FloatingLinkEditor** (1 cross-edges)
- **. +1 dirs · getWeekdayNames** (1 cross-edges)
- **event-types/components +1 dirs · EventTypeWeb** (1 cross-edges)
- **lib/handleNewBooking +25 dirs** (1 cross-edges)
- **web/lib +27 dirs** (1 cross-edges)
- **event-types/wrappers · onSuccess** (1 cross-edges)
- **components/filters +9 dirs** (1 cross-edges)
- **guards/permissions +8 dirs** (1 cross-edges)
- **atoms/hooks +32 dirs** (1 cross-edges)

## How to Explore

```
analyze(operation:"communities", id:"community-721")
explore(operation:"context", task:"understand users/validators +43 dirs", format:"gcx")
relations(operation:"usages", target:{symbol:"packages/app-store/salesforce/lib/__tests__/salesforceMock.ts::handleQuery"}, format:"gcx")
```

_`format: "gcx"` returns the [GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27% fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or the Go `github.com/gortexhq/gcx-go` package decode either._
