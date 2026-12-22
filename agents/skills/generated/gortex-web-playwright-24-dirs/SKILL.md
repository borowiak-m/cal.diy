---
name: gortex-web-playwright-24-dirs
description: "Work in the web/playwright +24 dirs area — 696 symbols across 56 files (91% cohesion)"
---

# web/playwright +24 dirs

696 symbols | 56 files | 91% cohesion

## When to Use

Use this skill when working on files in:
- ``
- `apps/api/v2/src/modules/stripe/controllers/stripe.controller.ts`
- `apps/api/v2/src/modules/stripe/outputs/stripe.output.ts`
- `apps/api/v2/src/modules/stripe/stripe.service.ts`
- `apps/web/modules/bookings/lib/bookingSheetKeyboardHandler.ts`
- `apps/web/modules/embed/components/Embed.tsx`
- `apps/web/modules/event-types/components/tabs/apps/EventAppsTab.tsx`
- `apps/web/playwright/apps/conferencing/types.ts`
- `apps/web/playwright/availability.e2e.ts`
- `apps/web/playwright/booking-phone-autofill.e2e.ts`
- `apps/web/playwright/booking-seats.e2e.ts`
- `apps/web/playwright/change-password.e2e.ts`
- `apps/web/playwright/change-username.e2e.ts`
- `apps/web/playwright/embed-code-generator.e2e.ts`
- `apps/web/playwright/event-types.e2e.ts`
- `apps/web/playwright/filter-helpers.ts`
- `apps/web/playwright/fixtures/apps.ts`
- `apps/web/playwright/fixtures/bookings.ts`
- `apps/web/playwright/fixtures/embeds.ts`
- `apps/web/playwright/fixtures/eventTypes.ts`
- `apps/web/playwright/fixtures/regularBookings.ts`
- `apps/web/playwright/fixtures/users.ts`
- `apps/web/playwright/fixtures/webhooks.ts`
- `apps/web/playwright/hash-my-url.e2e.ts`
- `apps/web/playwright/lib/chart-helpers.ts`
- `apps/web/playwright/lib/fixtures.ts`
- `apps/web/playwright/lib/loadJSON.ts`
- `apps/web/playwright/lib/localize.ts`
- `apps/web/playwright/lib/pageObject.ts`
- `apps/web/playwright/lib/testUtils.ts`
- `apps/web/playwright/locale.e2e.ts`
- `apps/web/playwright/login.2fa.e2e.ts`
- `apps/web/playwright/login.e2e.ts`
- `apps/web/playwright/manage-booking-questions.e2e.ts`
- `apps/web/playwright/oauth/oauth-client-helpers.ts`
- `apps/web/playwright/oauth/oauth-client-owner-crud.e2e.ts`
- `apps/web/playwright/onboarding.e2e.ts`
- `apps/web/playwright/out-of-office.e2e.ts`
- `apps/web/playwright/payment-apps.e2e.ts`
- `apps/web/playwright/profile.e2e.ts`
- `apps/web/playwright/reschedule.e2e.ts`
- `apps/web/playwright/webhook.e2e.ts`
- `packages/app-store/googlecalendar/tests/testUtils.ts`
- `packages/embeds/embed-core/playwright/lib/testUtils.ts`
- `packages/embeds/embed-core/playwright/tests/action-based.e2e.ts`
- `packages/embeds/embed-core/src/embed.test.ts`
- `packages/features/bookings/lib/handleNewBooking/checkBookingAndDurationLimits.ts`
- `packages/features/form-builder/testUtils.ts`
- `packages/lib/test/builder.ts`
- `packages/platform/atoms/create-schedule/CreateScheduleForm.tsx`
- `packages/platform/atoms/event-types/wrappers/CreateEventTypePlatformWrapper.tsx`
- `packages/platform/atoms/hooks/event-types/private/useCreateEventType.ts`
- `packages/trpc/server/routers/viewer/eventTypes/getActiveOnOptions.handler.ts`
- `packages/ui/components/form/select/select.test.tsx`
- `packages/ui/components/toast/toast.test.tsx`
- `playwright.config.ts`

## Key Files

| File | Symbols |
|------|---------|
| `` | click, hasAttribute, fill |
| `apps/api/v2/src/modules/stripe/controllers/stripe.controller.ts` | user, check |
| `apps/api/v2/src/modules/stripe/outputs/stripe.output.ts` | StripCredentialsCheckOutputResponseDto, status |
| `apps/api/v2/src/modules/stripe/stripe.service.ts` | stripeKey, stripeKeyObject, credentials, validateStripeCredentials, stripeCredentials, ... |
| `apps/web/modules/bookings/lib/bookingSheetKeyboardHandler.ts` | createBookingSheetKeydownHandler, config, target, isEditableTarget, BookingSheetKeyboardConfig |
| `apps/web/modules/embed/components/Embed.tsx` | goto, newSearchParams, close, resetState, newQuery |
| `apps/web/modules/event-types/components/tabs/apps/EventAppsTab.tsx` | EventType |
| `apps/web/playwright/apps/conferencing/types.ts` | TApp |
| `apps/web/playwright/availability.e2e.ts` | action, action |
| `apps/web/playwright/booking-phone-autofill.e2e.ts` | addPhoneQuestion, name, page, label, requiredCheckbox, ... |
| `apps/web/playwright/booking-seats.e2e.ts` | action |
| `apps/web/playwright/change-password.e2e.ts` | action |
| `apps/web/playwright/change-username.e2e.ts` | action |
| `apps/web/playwright/embed-code-generator.e2e.ts` | page, page, embedType, expectToContainValidPreviewIframe, chooseEmbedType, ... |
| `apps/web/playwright/event-types.e2e.ts` | inputText, locationOptionText, fillLocation, checkDisplayLocation, page, ... |
| `apps/web/playwright/filter-helpers.ts` | page, newName, renameSegment, newName, duplicateSegment, ... |
| `apps/web/playwright/fixtures/apps.ts` | goBackToAppsPage, eventType, installAnalyticsApp, app, app, ... |
| `apps/web/playwright/fixtures/bookings.ts` | get |
| `apps/web/playwright/fixtures/embeds.ts` | store, callback, eventStore, e |
| `apps/web/playwright/fixtures/eventTypes.ts` | goToAvailabilityPage, goToEventType, tabName, eventType, checkAvailabilityTab, ... |
| `apps/web/playwright/fixtures/regularBookings.ts` | pageName, UserFixture, toggleAITranslation, loginUserWithTeam, checkRequiresConfirmation, ... |
| `apps/web/playwright/fixtures/users.ts` | postcalCodeIsVisible, login, makePaymentUsingStripe, index, params, ... |
| `apps/web/playwright/fixtures/webhooks.ts` | webhookReceiver, createTeamReceiver, teamId, webhookReceiver, createReceiver, ... |
| `apps/web/playwright/hash-my-url.e2e.ts` | action, action, action, action |
| `apps/web/playwright/lib/chart-helpers.ts` | startTime, results, timeout, chartId, waitForAllChartsToLoad, ... |
| `apps/web/playwright/lib/fixtures.ts` | toBeEmbedCalLink, Matchers, test |
| `apps/web/playwright/lib/loadJSON.ts` | loadJSON, file |
| `apps/web/playwright/lib/localize.ts` | localeMap, locale, localize, localeModule |
| `apps/web/playwright/lib/pageObject.ts` | selectParentWithOptions, selectInteractions.chooseOption |
| `apps/web/playwright/lib/testUtils.ts` | incrementMonth, port, bookEventOnThisPage, page, firstAvailableDay, ... |
| `apps/web/playwright/locale.e2e.ts` | action, action |
| `apps/web/playwright/login.2fa.e2e.ts` | token, fillOtp |
| `apps/web/playwright/login.e2e.ts` | userDropdownDisclose |
| `apps/web/playwright/manage-booking-questions.e2e.ts` | addQuestionAndSave, previewUrlObj, questionName, action, editorInput, ... |
| `apps/web/playwright/oauth/oauth-client-helpers.ts` | CreateOAuthClientResult, clientId, fileName, page, uploadOAuthClientLogo, ... |
| `apps/web/playwright/oauth/oauth-client-owner-crud.e2e.ts` | page, fileName, responsePromise, page, updateResponsePromise, ... |
| `apps/web/playwright/onboarding.e2e.ts` | testOnboarding, identityProvider |
| `apps/web/playwright/out-of-office.e2e.ts` | page, fromDate, fromDate, toDate, month, ... |
| `apps/web/playwright/payment-apps.e2e.ts` | page, goToAppsTab, action, eventTypeId |
| `apps/web/playwright/profile.e2e.ts` | createSecondaryEmail, emailDomain, email, user, action, ... |
| `apps/web/playwright/reschedule.e2e.ts` | confirmBooking, authedPage, authedContext, action, bookingUid |
| `apps/web/playwright/webhook.e2e.ts` | action, action |
| `packages/app-store/googlecalendar/tests/testUtils.ts` | value, gCalReference, bookingUid, refreshedCredential, variableName, ... |
| `packages/embeds/embed-core/playwright/lib/testUtils.ts` | responseObj, username, page, bookFirstEvent, embedIframe, ... |
| `packages/embeds/embed-core/playwright/tests/action-based.e2e.ts` | expectPrerenderedIframe, embedButtonLocator, bookFirstFreeUserEventThroughEmbed, calNamespace, booking, ... |
| `packages/embeds/embed-core/src/embed.test.ts` | getAttribute, expectCalModalBoxToBeInDocument, ExpectedModalBoxAttrs, modalBox, expectedAttrs, ... |
| `packages/features/bookings/lib/handleNewBooking/checkBookingAndDurationLimits.ts` | InputProps |
| `packages/features/form-builder/testUtils.ts` | dialog.makeFieldOptional, checkbox, checkbox, dialog.makeFieldRequired, dialog.selectFieldType, ... |
| `packages/lib/test/builder.ts` | buildEventType, eventType |
| `packages/platform/atoms/create-schedule/CreateScheduleForm.tsx` | ActionButtonsClassNames |
| `packages/platform/atoms/event-types/wrappers/CreateEventTypePlatformWrapper.tsx` | CreateEventTypeProps |
| `packages/platform/atoms/hooks/event-types/private/useCreateEventType.ts` | UseCreateEventTypeProps |
| `packages/trpc/server/routers/viewer/eventTypes/getActiveOnOptions.handler.ts` | EventTypeGroup |
| `packages/ui/components/form/select/select.test.tsx` | option, element, optionText, selectOption |
| `packages/ui/components/toast/toast.test.tsx` | testToastComponent, toastId, toastTestId, message, onCloseMock, ... |
| `playwright.config.ts` | iframe, backgroundAfter, expectedUrlDetails, searchParams, frameElement, ... |

## Connected Communities

- **packages/lib +191 dirs** (20 cross-edges)
- **users/validators +43 dirs** (15 cross-edges)
- **packages/lib +68 dirs** (5 cross-edges)
- **packages/lib +137 dirs** (5 cross-edges)
- **watchlist/operations +22 dirs** (5 cross-edges)
- **playwright/oauth · expectOAuthClientDetails** (4 cross-edges)
- **components/locations +29 dirs** (3 cross-edges)
- **embed-core/src +10 dirs** (2 cross-edges)
- **builders/CalendarEvent +14 dirs** (2 cross-edges)
- **embed-core/src +14 dirs** (2 cross-edges)
- **calendars/services +7 dirs** (1 cross-edges)
- **server +23 dirs** (1 cross-edges)
- **packages/lib +35 dirs** (1 cross-edges)
- **app/api +8 dirs** (1 cross-edges)
- **. +39 dirs** (1 cross-edges)
- **2024-08-13/services +21 dirs** (1 cross-edges)
- **tabs/advanced +144 dirs** (1 cross-edges)
- **web/playwright · expectWebhookToBeCalled** (1 cross-edges)
- **types +49 dirs** (1 cross-edges)
- **embed-core/src +23 dirs** (1 cross-edges)
- **cron/selected-calendars +2 dirs** (1 cross-edges)

## How to Explore

```
analyze(operation:"communities", id:"community-729")
explore(operation:"context", task:"understand web/playwright +24 dirs", format:"gcx")
```

_`format: "gcx"` returns the [GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27% fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or the Go `github.com/gortexhq/gcx-go` package decode either._
