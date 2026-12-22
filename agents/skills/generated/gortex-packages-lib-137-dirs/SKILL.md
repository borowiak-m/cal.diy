---
name: gortex-packages-lib-137-dirs
description: "Work in the packages/lib +137 dirs area — 1626 symbols across 211 files (80% cohesion)"
---

# packages/lib +137 dirs

1626 symbols | 211 files | 80% cohesion

## When to Use

Use this skill when working on files in:
- ``
- `apps/api/v2/src/modules/api-keys/outputs/refresh-api-key.output.ts`
- `apps/api/v2/src/modules/auth/guards/or-guard/or.guard.ts`
- `apps/api/v2/src/modules/organizations/index/organizations.repository.ts`
- `apps/api/v2/src/modules/stripe/utils/stripeDataSchemas.ts`
- `apps/api/v2/src/platform/event-types/event-types_2024_06_14/outputs/create-phone-call.output.ts`
- `apps/api/v2/src/vercel-webhook.controller.e2e-spec.ts`
- `apps/api/v2/test/mocks/ics-calendar-service-mock.ts`
- `apps/web/app/SpeculationRules.tsx`
- `apps/web/components/GTM.tsx`
- `apps/web/components/apps/btcpayserver/Setup.tsx`
- `apps/web/components/security/TwoFactorAuthAPI.ts`
- `apps/web/components/settings/TwoFactorAuthAPI.ts`
- `apps/web/components/ui/UsernameAvailability/PremiumTextfield.tsx`
- `apps/web/components/ui/UsernameAvailability/UsernameTextfield.tsx`
- `apps/web/cron-tester.ts`
- `apps/web/lib/daily-webhook/tests/recorded-daily-video.test.ts`
- `apps/web/lib/pages/auth/verify-email.ts`
- `apps/web/modules/auth/forgot-password/[id]/forgot-password-single-view.tsx`
- `apps/web/modules/auth/forgot-password/forgot-password-view.tsx`
- `apps/web/modules/bookings/components/__mocks__/LargeCalendar.tsx`
- `apps/web/modules/calendars/components/CalendarSwitch.tsx`
- `apps/web/modules/event-types/components/CreateEventTypeDialog.tsx`
- `apps/web/modules/schedules/hooks/useApiV2AvailableSlots.ts`
- `apps/web/modules/shell/navigation/NavigationItem.tsx`
- `apps/web/pages/api/integrations/stripepayment/webhook.ts`
- `apps/web/pages/api/stripe/webhook.ts`
- `apps/web/playwright/embed-code-generator.e2e.ts`
- `apps/web/playwright/fixtures/users.ts`
- `apps/web/playwright/lib/teardown.ts`
- `apps/web/playwright/payment-apps.e2e.ts`
- `apps/web/server/lib/auth/verify-email-change/getServerSideProps.tsx`
- `example-apps/credential-sync/lib/integrations.ts`
- `example-apps/credential-sync/pages/api/getToken.ts`
- `example-apps/credential-sync/pages/api/setTokenInCalCom.ts`
- `example-apps/credential-sync/pages/index.tsx`
- `external-call::stdlib:axios`
- `packages/app-store/_utils/getAppKeysFromSlug.ts`
- `packages/app-store/_utils/getInstalledAppPath.ts`
- `packages/app-store/_utils/getParsedAppKeysFromSlug.ts`
- `packages/app-store/_utils/oauth/AxiosLikeResponseToFetchResponse.ts`
- `packages/app-store/_utils/oauth/OAuthManager.test.ts`
- `packages/app-store/_utils/oauth/createOAuthAppCredential.ts`
- `packages/app-store/_utils/oauth/decodeOAuthState.ts`
- `packages/app-store/_utils/oauth/encodeOAuthState.ts`
- `packages/app-store/_utils/oauth/refreshOAuthTokens.ts`
- `packages/app-store/_utils/paid-apps.ts`
- `packages/app-store/applecalendar/api/add.ts`
- `packages/app-store/basecamp3/api/add.ts`
- `packages/app-store/basecamp3/api/callback.ts`
- `packages/app-store/basecamp3/api/projectMutation.ts`
- `packages/app-store/basecamp3/api/projects.ts`
- `packages/app-store/basecamp3/components/EventTypeAppSettingsInterface.tsx`
- `packages/app-store/basecamp3/lib/CalendarService.ts`
- `packages/app-store/basecamp3/lib/getBasecampKeys.ts`
- `packages/app-store/basecamp3/lib/helpers.ts`
- `packages/app-store/basecamp3/lib/types.ts`
- `packages/app-store/btcpayserver/lib/PaymentService.ts`
- `packages/app-store/caldavcalendar/api/add.ts`
- `packages/app-store/caldavcalendar/lib/CalendarService.ts`
- `packages/app-store/closecom/api/_getAdd.ts`
- `packages/app-store/closecom/api/callback.ts`
- `packages/app-store/dub/api/add.ts`
- `packages/app-store/dub/api/callback.ts`
- `packages/app-store/dub/lib/AnalyticsService.ts`
- `packages/app-store/dub/lib/type.ts`
- `packages/app-store/exchange2013calendar/api/add.ts`
- `packages/app-store/exchange2013calendar/lib/CalendarService.ts`
- `packages/app-store/exchange2016calendar/api/add.ts`
- `packages/app-store/exchange2016calendar/lib/CalendarService.ts`
- `packages/app-store/exchangecalendar/api/_getAdd.ts`
- `packages/app-store/exchangecalendar/api/_postAdd.ts`
- `packages/app-store/exchangecalendar/lib/CalendarService.ts`
- `packages/app-store/feishucalendar/api/add.ts`
- `packages/app-store/feishucalendar/api/callback.ts`
- `packages/app-store/feishucalendar/common.ts`
- `packages/app-store/feishucalendar/lib/AppAccessToken.ts`
- `packages/app-store/feishucalendar/lib/BotService.ts`
- `packages/app-store/feishucalendar/types/FeishuCalendar.ts`
- `packages/app-store/giphy/components/SearchDialog.tsx`
- `packages/app-store/googlecalendar/api/add.ts`
- `packages/app-store/googlecalendar/api/callback.ts`
- `packages/app-store/googlecalendar/lib/getGoogleAppKeys.ts`
- `packages/app-store/hubspot/api/add.ts`
- `packages/app-store/hubspot/api/callback.ts`
- `packages/app-store/hubspot/lib/CrmService.ts`
- `packages/app-store/huddle01video/api/add.ts`
- `packages/app-store/huddle01video/api/callback.ts`
- `packages/app-store/huddle01video/lib/VideoApiAdapter.ts`
- `packages/app-store/huddle01video/utils/storage.ts`
- `packages/app-store/ics-feedcalendar/api/add.ts`
- `packages/app-store/intercom/api/add.ts`
- `packages/app-store/intercom/api/callback.ts`
- `packages/app-store/intercom/api/get.ts`
- `packages/app-store/intercom/api/initialize.ts`
- `packages/app-store/jelly/api/add.ts`
- `packages/app-store/jelly/api/callback.ts`
- `packages/app-store/jelly/lib/VideoApiAdapter.ts`
- `packages/app-store/jitsivideo/lib/VideoApiAdapter.ts`
- `packages/app-store/larkcalendar/api/add.ts`
- `packages/app-store/larkcalendar/api/callback.ts`
- `packages/app-store/larkcalendar/lib/AppAccessToken.ts`
- `packages/app-store/larkcalendar/lib/BotService.ts`
- `packages/app-store/larkcalendar/types/LarkCalendar.ts`
- `packages/app-store/lyra/api/add.ts`
- `packages/app-store/lyra/api/callback.ts`
- `packages/app-store/lyra/lib/VideoApiAdapter.ts`
- `packages/app-store/lyra/lib/getLyraAppKeys.ts`
- `packages/app-store/make/pages/setup/_getServerSideProps.tsx`
- `packages/app-store/nextcloudtalk/api/add.ts`
- `packages/app-store/nextcloudtalk/api/callback.ts`
- `packages/app-store/nextcloudtalk/lib/VideoApiAdapter.ts`
- `packages/app-store/office365calendar/api/add.ts`
- `packages/app-store/office365calendar/api/callback.ts`
- `packages/app-store/office365calendar/lib/CalendarService.ts`
- `packages/app-store/office365calendar/lib/__tests__/CalendarService.test.ts`
- `packages/app-store/office365video/api/add.ts`
- `packages/app-store/office365video/api/callback.ts`
- `packages/app-store/paypal/pages/setup/_getStaticProps.tsx`
- `packages/app-store/pipedrive-crm/api/add.ts`
- `packages/app-store/pipedrive-crm/api/callback.ts`
- `packages/app-store/pipedrive-crm/lib/CrmService.ts`
- `packages/app-store/pipedrive-crm/lib/getPipedriveAppKeys.ts`
- `packages/app-store/revolutpayment/__tests__/PaymentService.test.ts`
- `packages/app-store/revolutpayment/__tests__/webhook.test.ts`
- `packages/app-store/revolutpayment/api/webhook.ts`
- `packages/app-store/salesforce/api/add.ts`
- `packages/app-store/salesforce/api/callback.ts`
- `packages/app-store/salesforce/api/user-sync.ts`
- `packages/app-store/salesforce/lib/CrmService.ts`
- `packages/app-store/salesforce/lib/getSalesforceAppKeys.ts`
- `packages/app-store/salesforce/lib/getSalesforceTokenLifetime.ts`
- `packages/app-store/sendgrid/api/_postAdd.ts`
- `packages/app-store/stripepayment/api/__tests__/portal.test.ts`
- `packages/app-store/stripepayment/api/callback.ts`
- `packages/app-store/stripepayment/api/portal.ts`
- `packages/app-store/stripepayment/lib/services/base/BillingPortalService.ts`
- `packages/app-store/stripepayment/lib/services/factory/BillingPortalServiceFactory.ts`
- `packages/app-store/tandemvideo/api/add.ts`
- `packages/app-store/tandemvideo/api/callback.ts`
- `packages/app-store/tandemvideo/lib/VideoApiAdapter.ts`
- `packages/app-store/tests/__mocks__/OAuthManager.ts`
- `packages/app-store/vital/api/callback.ts`
- `packages/app-store/vital/api/save.ts`
- `packages/app-store/vital/api/token.ts`
- `packages/app-store/vital/api/webhook.ts`
- `packages/app-store/vital/components/AppConfiguration.tsx`
- `packages/app-store/vital/components/InstallAppButton.tsx`
- `packages/app-store/vital/lib/client.ts`
- `packages/app-store/webex/api/add.ts`
- `packages/app-store/webex/api/callback.ts`
- `packages/app-store/webex/lib/VideoApiAdapter.ts`
- `packages/app-store/webex/lib/getWebexAppKeys.ts`
- `packages/app-store/zoho-bigin/api/add.ts`
- `packages/app-store/zoho-bigin/api/callback.ts`
- `packages/app-store/zoho-bigin/lib/CrmService.ts`
- `packages/app-store/zohocalendar/api/add.ts`
- `packages/app-store/zohocalendar/api/callback.ts`
- `packages/app-store/zohocalendar/lib/CalendarService.ts`
- `packages/app-store/zohocalendar/types/ZohoCalendar.ts`
- `packages/app-store/zohocrm/api/_getAdd.ts`
- `packages/app-store/zohocrm/api/callback.ts`
- `packages/app-store/zoomvideo/api/add.ts`
- `packages/app-store/zoomvideo/api/callback.ts`
- `packages/app-store/zoomvideo/lib/VideoApiAdapter.ts`
- `packages/app-store/zoomvideo/lib/getZoomAppKeys.ts`
- `packages/emails/src/templates/OrganizerRequestEmail.tsx`
- `packages/embeds/embed-core/src/lib/utils.ts`
- `packages/features/auth/lib/getServerSession.test.ts`
- `packages/features/auth/signup/lib/fetchSignup.test.ts`
- `packages/features/auth/signup/username.ts`
- `packages/features/auth/signup/utils/prefillAvatar.ts`
- `packages/features/booking-audit/lib/service/EnrichmentDataStore.ts`
- `packages/features/bookingReport/repositories/PrismaBookingReportRepository.ts`
- `packages/features/bookings/repositories/BookingPaymentRepository.interface.ts`
- `packages/features/calendar-subscription/lib/sync/CalendarSyncService.ts`
- `packages/features/credentials/repositories/CredentialRepository.ts`
- `packages/features/credentials/services/CredentialDataService.ts`
- `packages/features/host/repositories/HostLocationRepository.ts`
- `packages/features/selectedCalendar/repositories/SelectedCalendarRepository.ts`
- `packages/features/url-shortener/providers/SinkClient.ts`
- `packages/features/users/repositories/UserRepository.ts`
- `packages/lib/CloseCom.ts`
- `packages/lib/connectedCalendar.ts`
- `packages/lib/crypto.ts`
- `packages/lib/domainManager/deploymentServices/vercel.ts`
- `packages/lib/errors.ts`
- `packages/lib/fetch-wrapper.ts`
- `packages/lib/fetchUsername.ts`
- `packages/lib/fetchWithTimeout.ts`
- `packages/lib/getAdditionalEmailHeaders.ts`
- `packages/lib/getIP.test.ts`
- `packages/lib/getSafeRedirectUrl.ts`
- `packages/lib/http-error.ts`
- `packages/lib/server/defaultResponder.ts`
- `packages/lib/server/serviceAccountKey.ts`
- `packages/platform/atoms/lib/http.ts`
- `packages/platform/atoms/prisma-types/index.ts`
- `packages/platform/examples/base/src/pages/_app.tsx`
- `packages/platform/examples/base/src/pages/api/get-users.ts`
- `packages/platform/examples/base/src/pages/api/managed-user.ts`
- `packages/platform/examples/base/src/pages/api/oauth2-user.ts`
- `packages/platform/examples/base/src/pages/api/refresh.ts`
- `packages/testing/src/lib/bookingScenario/bookingScenario.ts`
- `packages/testing/src/lib/bookingScenario/expects.ts`
- `packages/trpc/server/onErrorHandler.ts`
- `packages/trpc/server/routers/publicViewer/submitRating.handler.ts`
- `packages/trpc/server/routers/viewer/admin/removeTwoFactor.handler.ts`
- `packages/trpc/server/routers/viewer/apiKeys/edit.handler.ts`
- `packages/trpc/server/routers/viewer/googleWorkspace/googleWorkspace.handler.ts`
- `packages/types/next.d.ts`

## Key Files

| File | Symbols |
|------|---------|
| `` | stringify, info |
| `apps/api/v2/src/modules/api-keys/outputs/refresh-api-key.output.ts` | Type |
| `apps/api/v2/src/modules/auth/guards/or-guard/or.guard.ts` | Or, guards |
| `apps/api/v2/src/modules/organizations/index/organizations.repository.ts` | update, organizationId, data |
| `apps/api/v2/src/modules/stripe/utils/stripeDataSchemas.ts` | StripeData |
| `apps/api/v2/src/platform/event-types/event-types_2024_06_14/outputs/create-phone-call.output.ts` | CreatePhoneCallOutput, status, data |
| `apps/api/v2/src/vercel-webhook.controller.e2e-spec.ts` | generateSignature, text, payload |
| `apps/api/v2/test/mocks/ics-calendar-service-mock.ts` | IcsCalendarServiceMock, listCalendars |
| `apps/web/app/SpeculationRules.tsx` | speculationRules, SpeculationRules |
| `apps/web/components/GTM.tsx` | newCacheData, cachedData, res, data, country, ... |
| `apps/web/components/apps/btcpayserver/Setup.tsx` | configureBTCPayWebhook, data, webhookResponse, endpoint, serverUrl, ... |
| `apps/web/components/security/TwoFactorAuthAPI.ts` | TwoFactorAuthAPI.enable, code, TwoFactorAuthAPI.disable, code, password, ... |
| `apps/web/components/settings/TwoFactorAuthAPI.ts` | TwoFactorAuthAPI.enable, TwoFactorAuthAPI.setup, password, code, code, ... |
| `apps/web/components/ui/UsernameAvailability/PremiumTextfield.tsx` | username, updateUsername.onSuccess, data, checkUsername |
| `apps/web/components/ui/UsernameAvailability/UsernameTextfield.tsx` | updateUsernameMutation.onSuccess, checkUsername, data, username |
| `apps/web/cron-tester.ts` | json, res, endpoint, fetchCron, apiKey |
| `apps/web/lib/daily-webhook/tests/recorded-daily-video.test.ts` | createNextRequest, nextRequest, init, mockReq, NextResponse.json, ... |
| `apps/web/lib/pages/auth/verify-email.ts` | existingUser, oldEmail, res, user, existingSecondaryUser, ... |
| `apps/web/modules/auth/forgot-password/[id]/forgot-password-single-view.tsx` | submitChangePassword, json, res |
| `apps/web/modules/auth/forgot-password/forgot-password-view.tsx` | json, submitForgotPasswordRequest, reason, res |
| `apps/web/modules/bookings/components/__mocks__/LargeCalendar.tsx` | LargeCalendar |
| `apps/web/modules/calendars/components/CalendarSwitch.tsx` | body, res, mutation.mutationFn, res |
| `apps/web/modules/event-types/components/CreateEventTypeDialog.tsx` | eventType, onSuccessMutation |
| `apps/web/modules/schedules/hooks/useApiV2AvailableSlots.ts` | availableSlots.queryFn |
| `apps/web/modules/shell/navigation/NavigationItem.tsx` | setPersistedExpansion, expanded |
| `apps/web/pages/api/integrations/stripepayment/webhook.ts` | res, handler, _req |
| `apps/web/pages/api/stripe/webhook.ts` | handler, _req, res |
| `apps/web/playwright/embed-code-generator.e2e.ts` | code, code, result, result, assertThatCodeIsValidVanillaJsCode, ... |
| `apps/web/playwright/fixtures/users.ts` | id, confirmPendingPayment, page, url, params, ... |
| `apps/web/playwright/lib/teardown.ts` | deleteAllPaymentCredentialsByEmail, email |
| `apps/web/playwright/payment-apps.e2e.ts` | appSlug, ensureAppEnabled, originalEnabled, app |
| `apps/web/server/lib/auth/verify-email-change/getServerSideProps.tsx` | params, response, parsed, data, context, ... |
| `example-apps/credential-sync/lib/integrations.ts` | data, generateZoomAccessToken, url, refresh_token, keys, ... |
| `example-apps/credential-sync/pages/api/getToken.ts` | handler, req, e, accessToken, calcomUserId, ... |
| `example-apps/credential-sync/pages/api/setTokenInCalCom.ts` | req, res, userId, handler, e, ... |
| `example-apps/credential-sync/pages/index.tsx` | data, appSlug, searchParams, setData, updateToken, ... |
| `external-call::stdlib:axios` | axios |
| `packages/app-store/_utils/getAppKeysFromSlug.ts` | slug, getAppKeysFromSlug, app |
| `packages/app-store/_utils/getInstalledAppPath.ts` | getInstalledAppPath, parsedVariant, locationSearch |
| `packages/app-store/_utils/getParsedAppKeysFromSlug.ts` | slug, appKeys, schema, getParsedAppKeysFromSlug, T |
| `packages/app-store/_utils/oauth/AxiosLikeResponseToFetchResponse.ts` | constructor, axiomResponse, json |
| `packages/app-store/_utils/oauth/OAuthManager.test.ts` | response, response, jsonRes, response, auth.isTokenObjectUnusable, ... |
| `packages/app-store/_utils/oauth/createOAuthAppCredential.ts` | key, appData, state, req, userId, ... |
| `packages/app-store/_utils/oauth/decodeOAuthState.ts` | appSlug, state, decodeOAuthState, expected, userId, ... |
| `packages/app-store/_utils/oauth/encodeOAuthState.ts` | req, state, userId, encodeOAuthState |
| `packages/app-store/_utils/oauth/refreshOAuthTokens.ts` | userId, appSlug, response, response, refreshFunction, ... |
| `packages/app-store/_utils/paid-apps.ts` | withStripeCallback, callback, appSlug, checkoutSession, checkoutId |
| `packages/app-store/applecalendar/api/add.ts` | res, dav, user, credentialExistsWithInputPassword, reason, ... |
| `packages/app-store/basecamp3/api/add.ts` | query, handler, url, params, client_id, ... |
| `packages/app-store/basecamp3/api/callback.ts` | errorMessage, body, req, res, tokenResponseBody, ... |
| `packages/app-store/basecamp3/api/projectMutation.ts` | parsed, req, basecampUserId, handler, user_agent, ... |
| `packages/app-store/basecamp3/api/projects.ts` | userId, credential, credentialKey, url, projects, ... |
| `packages/app-store/basecamp3/components/EventTypeAppSettingsInterface.tsx` | selectedProject, options, Basecamp3Project, setSelectedProject, setProjects, ... |
| `packages/app-store/basecamp3/lib/CalendarService.ts` | refreshAccessToken, newCredentialKey, credentialToken, err |
| `packages/app-store/basecamp3/lib/getBasecampKeys.ts` | getBasecampKeys, appKeys |
| `packages/app-store/basecamp3/lib/helpers.ts` | newCredential, credentialKey, refreshAccessToken, clientSecret, clientId, ... |
| `packages/app-store/basecamp3/lib/types.ts` | BasecampToken |
| `packages/app-store/btcpayserver/lib/PaymentService.ts` | username, bookerName, url, bookerPhoneNumber, headers, ... |
| `packages/app-store/caldavcalendar/api/add.ts` | handler, user, parsedUrl, req, res, ... |
| `packages/app-store/caldavcalendar/lib/CalendarService.ts` | BuildCalendarService, credential |
| `packages/app-store/closecom/api/_getAdd.ts` | res, req, handler, client_id, params, ... |
| `packages/app-store/closecom/api/callback.ts` | code, refresh_token, client_secret, state, response, ... |
| `packages/app-store/dub/api/add.ts` | redirect_uris, oauthUrl, req, loggedInUser, res, ... |
| `packages/app-store/dub/api/callback.ts` | code, client_id, handler, errorMessage, redirect_uris, ... |
| `packages/app-store/dub/lib/AnalyticsService.ts` | constructor, client_secret, client_secret, initClient, dubClient, ... |
| `packages/app-store/dub/lib/type.ts` | DubOAuthToken |
| `packages/app-store/exchange2013calendar/api/add.ts` | req, body, user, postHandler, data, ... |
| `packages/app-store/exchange2013calendar/lib/CalendarService.ts` | BuildCalendarService, credential |
| `packages/app-store/exchange2016calendar/api/add.ts` | user, reason, body, dav, postHandler, ... |
| `packages/app-store/exchange2016calendar/lib/CalendarService.ts` | BuildCalendarService, credential |
| `packages/app-store/exchangecalendar/api/_getAdd.ts` | handler, res, req |
| `packages/app-store/exchangecalendar/api/_postAdd.ts` | getHandler, service, res, req, body, ... |
| `packages/app-store/exchangecalendar/lib/CalendarService.ts` | BuildCalendarService, credential |
| `packages/app-store/feishucalendar/api/add.ts` | state, getHandler, query, app_id, url, ... |
| `packages/app-store/feishucalendar/api/callback.ts` | primaryCalendarResponse, currentCredential, key, response, req, ... |
| `packages/app-store/feishucalendar/common.ts` | getAppKeys |
| `packages/app-store/feishucalendar/lib/AppAccessToken.ts` | appKeys, newExpireDate, fetchAppAccessToken, newAppAccessToken, expireDate, ... |
| `packages/app-store/feishucalendar/lib/BotService.ts` | tenantKey, resp, error, responseBody, tenantAccessToken, ... |
| `packages/app-store/feishucalendar/types/FeishuCalendar.ts` | FeishuAuthCredentials, FeishuAppKeys |
| `packages/app-store/giphy/components/SearchDialog.tsx` | keyword, handleFormSubmit, json, res, json, ... |
| `packages/app-store/googlecalendar/api/add.ts` | client_secret, oAuth2Client, client_id, redirect_uri, req, ... |
| `packages/app-store/googlecalendar/api/callback.ts` | res, oAuth2Client, grantedScopes, gcalCredential, calendar, ... |
| `packages/app-store/googlecalendar/lib/getGoogleAppKeys.ts` | getGoogleAppKeys |
| `packages/app-store/hubspot/api/add.ts` | handler, res, appKeys, url, redirectUri, ... |
| `packages/app-store/hubspot/api/callback.ts` | clientId, req, handler, HubspotToken, code, ... |
| `packages/app-store/hubspot/lib/CrmService.ts` | token, hubspotRefreshToken, refreshToken, e, refreshAccessToken |
| `packages/app-store/huddle01video/api/add.ts` | req, handler, url, query, params, ... |
| `packages/app-store/huddle01video/api/callback.ts` | handler, res, userId, identityToken, session, ... |
| `packages/app-store/huddle01video/lib/VideoApiAdapter.ts` | headers, res, data, data, e, ... |
| `packages/app-store/huddle01video/utils/storage.ts` | identityToken, getHuddle01Credential, userId, credential, storeHuddle01Credential, ... |
| `packages/app-store/ics-feedcalendar/api/add.ts` | e, data, dav, req, urls, ... |
| `packages/app-store/intercom/api/add.ts` | appKeys, params, res, authUrl, clientId, ... |
| `packages/app-store/intercom/api/callback.ts` | admin, responseBody, appKeys, clientSecret, handler, ... |
| `packages/app-store/intercom/api/get.ts` | handler, res, hostname, origin, calLink, ... |
| `packages/app-store/intercom/api/initialize.ts` | canvasData, res, handler, req, card_creation_options, ... |
| `packages/app-store/jelly/api/add.ts` | url, appKeys, getJellyAppKeys, user, state, ... |
| `packages/app-store/jelly/api/callback.ts` | e, res, req, result, client_secret, ... |
| `packages/app-store/jelly/lib/VideoApiAdapter.ts` | keys, jellyLinkData, JellyToken, access_token, jellyLink, ... |
| `packages/app-store/jitsivideo/lib/VideoApiAdapter.ts` | createMeeting, hostUrl, meetingID, meetingPattern, eventData, ... |
| `packages/app-store/larkcalendar/api/add.ts` | params, req, query, app_secret, state, ... |
| `packages/app-store/larkcalendar/api/callback.ts` | primaryCalendar, key, currentCredential, error, primaryCalendarResponse, ... |
| `packages/app-store/larkcalendar/lib/AppAccessToken.ts` | appAccessToken, appTicket, expireDate, newExpireDate, app_ticket, ... |
| `packages/app-store/larkcalendar/lib/BotService.ts` | tenantKey, tenantAccessToken, appAccessToken, sendPostMsg, message, ... |
| `packages/app-store/larkcalendar/types/LarkCalendar.ts` | LarkAuthCredentials |
| `packages/app-store/lyra/api/add.ts` | params, url, handler, req, query, ... |
| `packages/app-store/lyra/api/callback.ts` | handler, _e, client_secret, res, client_id, ... |
| `packages/app-store/lyra/lib/VideoApiAdapter.ts` | auth.fetchNewTokenObject, client_id, response, auth.updateTokenObject, auth.isAccessTokenUnusable, ... |
| `packages/app-store/lyra/lib/getLyraAppKeys.ts` | getLyraAppKeys, appKeys |
| `packages/app-store/make/pages/setup/_getServerSideProps.tsx` | inviteLink, ctx, appKeys, getServerSideProps, notFound |
| `packages/app-store/nextcloudtalk/api/add.ts` | req, user, state, client_secret, query, ... |
| `packages/app-store/nextcloudtalk/api/callback.ts` | client_id, errorMessage, code, client_secret, responseBody, ... |
| `packages/app-store/nextcloudtalk/lib/VideoApiAdapter.ts` | tokenResponse, createMeeting, credential, clientCredentials, eventData, ... |
| `packages/app-store/office365calendar/api/add.ts` | state, params, appKeys, query, handler, ... |
| `packages/app-store/office365calendar/api/callback.ts` | errorMessage, graphUser, error, code, calBody, ... |
| `packages/app-store/office365calendar/lib/CalendarService.ts` | errorDescription, errorBody, response, delegationCredentialClientSecret, handleErrorJsonOffice365Calendar, ... |
| `packages/app-store/office365calendar/lib/__tests__/CalendarService.test.ts` | mockCalendarView |
| `packages/app-store/office365video/api/add.ts` | appKeys, res, req, state, params, ... |
| `packages/app-store/office365video/api/callback.ts` | responseBody, existingCredentialOfficeVideo, appKeys, res, body, ... |
| `packages/app-store/paypal/pages/setup/_getStaticProps.tsx` | ctx, appKeys, clientId, getStaticProps, secretKey |
| `packages/app-store/pipedrive-crm/api/add.ts` | redirectUri, res, handler, appKeys, scopes, ... |
| `packages/app-store/pipedrive-crm/api/callback.ts` | redirectUri, res, client_secret, errorBody, req, ... |
| `packages/app-store/pipedrive-crm/lib/CrmService.ts` | authHeader, client_secret, fetchNewTokenObject, client_id |
| `packages/app-store/pipedrive-crm/lib/getPipedriveAppKeys.ts` | getPipedriveAppKeys, appKeys |
| `packages/app-store/revolutpayment/__tests__/PaymentService.test.ts` | text, json |
| `packages/app-store/revolutpayment/__tests__/webhook.test.ts` | json, res, req, headers, method, ... |
| `packages/app-store/revolutpayment/api/webhook.ts` | req, rawPayload, handler, error, res, ... |
| `packages/app-store/salesforce/api/add.ts` | consumerKey, req, res, handler, appKeys, ... |
| `packages/app-store/salesforce/api/callback.ts` | res, code, conn, salesforceTokenInfo, appKeys, ... |
| `packages/app-store/salesforce/api/user-sync.ts` | timestamp, handler, res, storedSfdcOrgId, changedFields, ... |
| `packages/app-store/salesforce/lib/CrmService.ts` | refreshFn, err, callback, result, conn |
| `packages/app-store/salesforce/lib/getSalesforceAppKeys.ts` | getSalesforceAppKeys |
| `packages/app-store/salesforce/lib/getSalesforceTokenLifetime.ts` | getSalesforceTokenLifetime, consumer_key, tokenLifetime, consumer_secret, data, ... |
| `packages/app-store/sendgrid/api/_postAdd.ts` | reason, session, encrypted, req, data, ... |
| `packages/app-store/stripepayment/api/__tests__/portal.test.ts` | RequestWithSession |
| `packages/app-store/stripepayment/api/callback.ts` | error_description, response, query, state, data, ... |
| `packages/app-store/stripepayment/api/portal.ts` | req, validateAuthentication, RequestWithSession, userId, returnTo, ... |
| `packages/app-store/stripepayment/lib/services/base/BillingPortalService.ts` | safeRedirectUrl, buildReturnUrl, defaultUrl, returnTo |
| `packages/app-store/stripepayment/lib/services/factory/BillingPortalServiceFactory.ts` | createUserService, BillingPortalServiceFactory |
| `packages/app-store/tandemvideo/api/add.ts` | res, baseUrl, redirect_uri, handler, query, ... |
| `packages/app-store/tandemvideo/api/callback.ts` | appKeys, responseBody, req, handler, clientSecret, ... |
| `packages/app-store/tandemvideo/lib/VideoApiAdapter.ts` | result, refreshAccessToken, refreshToken, responseBody |
| `packages/app-store/tests/__mocks__/OAuthManager.ts` | res, fn, oAuthManagerRequestFullMock |
| `packages/app-store/vital/api/callback.ts` | handler, req, res, userWithMetadata, e |
| `packages/app-store/vital/api/save.ts` | userWithMetadata, handler, res, userMetadata, body, ... |
| `packages/app-store/vital/api/token.ts` | vitalClient, token, userVital, handler, e, ... |
| `packages/app-store/vital/api/webhook.ts` | err, req, sig, vitalSettings, event, ... |
| `packages/app-store/vital/components/AppConfiguration.tsx` | getVitalsConfig, response, response, saveSettings, selectedParam, ... |
| `packages/app-store/vital/components/InstallAppButton.tsx` | res, getLinkToken |
| `packages/app-store/vital/lib/client.ts` | initVitalClient, appKeys, VitalEnv |
| `packages/app-store/webex/api/add.ts` | req, query, client_id, params, url, ... |
| `packages/app-store/webex/api/callback.ts` | code, handler, e, errorMessage, userId, ... |
| `packages/app-store/webex/lib/VideoApiAdapter.ts` | _response, responseBody, responseClone, responseString, response, ... |
| `packages/app-store/webex/lib/getWebexAppKeys.ts` | appKeys, getWebexAppKeys |
| `packages/app-store/zoho-bigin/api/add.ts` | handler, appKeys, authUrl, redirectUri, clientId, ... |
| `packages/app-store/zoho-bigin/api/callback.ts` | req, handler, code, accountsServer, appKeys, ... |
| `packages/app-store/zoho-bigin/lib/CrmService.ts` | credentialKey, appKeys, clientId, grantType, accountsUrl, ... |
| `packages/app-store/zohocalendar/api/add.ts` | client_id, params, req, state, getHandler, ... |
| `packages/app-store/zohocalendar/api/callback.ts` | calendarResponse, location, appKeys, res, server_location, ... |
| `packages/app-store/zohocalendar/lib/CalendarService.ts` | query, res, err, refreshAccessToken, token, ... |
| `packages/app-store/zohocalendar/types/ZohoCalendar.ts` | ZohoAuthCredentials |
| `packages/app-store/zohocrm/api/_getAdd.ts` | handler, res, params, state, clientId, ... |
| `packages/app-store/zohocrm/api/callback.ts` | state, redirectUri, res, url, appKeys, ... |
| `packages/app-store/zoomvideo/api/add.ts` | params, req, state, query, client_id, ... |
| `packages/app-store/zoomvideo/api/callback.ts` | handler, responseBody, e, redirectUri, client_id, ... |
| `packages/app-store/zoomvideo/lib/VideoApiAdapter.ts` | clientCredentials, client_secret, auth.updateTokenObject, client_id, newTokenObject, ... |
| `packages/app-store/zoomvideo/lib/getZoomAppKeys.ts` | getZoomAppKeys, appKeys |
| `packages/emails/src/templates/OrganizerRequestEmail.tsx` | actionHref, props, token, OrganizerRequestEmail, seedData |
| `packages/embeds/embed-core/src/lib/utils.ts` | response, headlessRouterApiUrl, submitResponseAndGetRoutingResult, headlessRouterUrlObject, result, ... |
| `packages/features/auth/lib/getServerSession.test.ts` | MockNextApiRequest, method, createMockRequest, req |
| `packages/features/auth/signup/lib/fetchSignup.test.ts` | status, createJsonResponse, json |
| `packages/features/auth/signup/username.ts` | RequestWithUsernameStatus, CustomNextApiHandler |
| `packages/features/auth/signup/utils/prefillAvatar.ts` | getImageUrlAvatarAPI, error, info, timeout, email, ... |
| `packages/features/booking-audit/lib/service/EnrichmentDataStore.ts` | attendee, StoredAttendee, credential, user, user, ... |
| `packages/features/bookingReport/repositories/PrismaBookingReportRepository.ts` | updateSystemReportStatus, params, linkWatchlistToReport, params |
| `packages/features/bookings/repositories/BookingPaymentRepository.interface.ts` | createPaymentRecord |
| `packages/features/calendar-subscription/lib/sync/CalendarSyncService.ts` | payload, buildMetadataFromCalendarEvent, event |
| `packages/features/credentials/repositories/CredentialRepository.ts` | filteredKey, key, findByAppIdAndKeyValue, credential, updateCredentialById |
| `packages/features/credentials/services/CredentialDataService.ts` | data, buildCredentialCreateData, aad, encryptedKey, CredentialCreateData |
| `packages/features/host/repositories/HostLocationRepository.ts` | linkCredential |
| `packages/features/selectedCalendar/repositories/SelectedCalendarRepository.ts` | calendar, findFirstOrThrow |
| `packages/features/url-shortener/providers/SinkClient.ts` | SinkLinkResponse, options, errorText, error, isConfigured, ... |
| `packages/features/users/repositories/UserRepository.ts` | findByUuids, findByEmailAndTeamId |
| `packages/lib/CloseCom.ts` | status |
| `packages/lib/connectedCalendar.ts` | credentialId, renewSelectedCalendarCredentialId, selectedCalendars, selectedCalendarWhereUnique |
| `packages/lib/crypto.ts` | symmetricEncrypt |
| `packages/lib/domainManager/deploymentServices/vercel.ts` | assertVercelEnvVars, domain, domain, response, createDomain, ... |
| `packages/lib/errors.ts` | Type, responseText, handleErrorsJson, response |
| `packages/lib/fetch-wrapper.ts` | U, config, U, path, err, ... |
| `packages/lib/fetchUsername.ts` | data, ResponseUsernameApi, response, fetchUsername, username, ... |
| `packages/lib/fetchWithTimeout.ts` | url, controller, options, response, timeout, ... |
| `packages/lib/getAdditionalEmailHeaders.ts` | EmailHostHeaders, getAdditionalEmailHeaders |
| `packages/lib/getIP.test.ts` | buildNextApiRequest, headers |
| `packages/lib/getSafeRedirectUrl.ts` | url, getSafeRedirectUrl, urlParsed |
| `packages/lib/http-error.ts` | method, request, url, data, fromRequest, ... |
| `packages/lib/server/defaultResponder.ts` | TracedRequest, Handle |
| `packages/lib/server/serviceAccountKey.ts` | ServiceAccountKey, serviceAccountKey, rest, sensitiveData, EncryptedServiceAccountKey, ... |
| `packages/platform/atoms/lib/http.ts` | response, refreshTokens, refreshUrl, setAuthorizationHeader, res, ... |
| `packages/platform/atoms/prisma-types/index.ts` | JsonObject |
| `packages/platform/examples/base/src/pages/_app.tsx` | TUser |
| `packages/platform/examples/base/src/pages/api/get-users.ts` | Data |
| `packages/platform/examples/base/src/pages/api/managed-user.ts` | managedUserResponseFour, userId, createOrgMembershipAdmin, orgId, createUserWithDefaultSchedule, ... |
| `packages/platform/examples/base/src/pages/api/oauth2-user.ts` | me, exchangeResponseBody, createOAuthUser, oAuthUser, body, ... |
| `packages/platform/examples/base/src/pages/api/refresh.ts` | newRefreshToken, newAccessToken, authHeader, localUser, newRefreshToken, ... |
| `packages/testing/src/lib/bookingScenario/bookingScenario.ts` | allSelectedSlots, addSelectedSlotsToDb, selectedSlots |
| `packages/testing/src/lib/bookingScenario/expects.ts` | message, message |
| `packages/trpc/server/onErrorHandler.ts` | OnErrorOptions |
| `packages/trpc/server/routers/publicViewer/submitRating.handler.ts` | rating, submitRatingHandler, comment, bookingUid |
| `packages/trpc/server/routers/viewer/admin/removeTwoFactor.handler.ts` | removeTwoFactorHandler, userId |
| `packages/trpc/server/routers/viewer/apiKeys/edit.handler.ts` | editHandler, id, updatedApiKey, data |
| `packages/trpc/server/routers/viewer/googleWorkspace/googleWorkspace.handler.ts` | getUsersFromGWorkspace, hasExistingCredentials, credentials, data, oAuth2Client, ... |
| `packages/types/next.d.ts` | NextApiRequest |

## Entry Points

- `packages/app-store/googlecalendar/api/callback.ts::getHandler`
- `packages/app-store/office365calendar/api/callback.ts::handler`

## Connected Communities

- **. +39 dirs** (21 cross-edges)
- **bookings/lib +25 dirs** (19 cross-edges)
- **lib/handleNewBooking +25 dirs** (19 cross-edges)
- **packages/lib +191 dirs** (17 cross-edges)
- **packages/lib +30 dirs · add** (16 cross-edges)
- **_utils/oauth +18 dirs** (14 cross-edges)
- **packages/lib +5 dirs · callbacks.signIn** (12 cross-edges)
- **packages/lib +30 dirs · safeStringify** (9 cross-edges)
- **types +49 dirs** (5 cross-edges)
- **users/validators +43 dirs** (4 cross-edges)
- **components/dialog +48 dirs** (4 cross-edges)
- **embed-core/src +23 dirs** (4 cross-edges)
- **embed-core/src +14 dirs** (4 cross-edges)
- **builders/CalendarEvent +14 dirs** (4 cross-edges)
- **packages/lib +33 dirs** (3 cross-edges)
- **. +5 dirs · getEventName** (3 cross-edges)
- **giphy/api +30 dirs** (3 cross-edges)
- **hitpay/lib +3 dirs** (3 cross-edges)
- **atoms/hooks +32 dirs** (3 cross-edges)
- **app-store/_utils +48 dirs** (3 cross-edges)
- **packages/lib +35 dirs** (3 cross-edges)
- **src/templates +18 dirs** (2 cross-edges)
- **lib/service +30 dirs** (2 cross-edges)
- **packages/lib +68 dirs** (2 cross-edges)
- **web/app +89 dirs** (2 cross-edges)
- **selected-calendars/__tests__ +4 dirs** (2 cross-edges)
- **server +23 dirs** (2 cross-edges)
- **embed-core/src +7 dirs** (2 cross-edges)
- **. +3 dirs · fetchWebexApi** (1 cross-edges)
- **. +13 dirs** (1 cross-edges)
- **crypto · encryptSecret** (1 cross-edges)
- **watchlist/operations +22 dirs** (1 cross-edges)
- **office365calendar/lib · getAzureUserId** (1 cross-edges)
- **app-store/btcpayserver** (1 cross-edges)
- **selectedCalendar/repositories · updateById** (1 cross-edges)
- **lib/payment +12 dirs · GetAccountRecordsForRRSkip** (1 cross-edges)
- **pages/setup +1 dirs** (1 cross-edges)
- **onboarding/lib** (1 cross-edges)
- **app-store +3 dirs · cancelAttendeeSeat** (1 cross-edges)
- **packages/lib +7 dirs** (1 cross-edges)
- **lib/handleNewBooking +47 dirs** (1 cross-edges)
- **packages/lib +19 dirs** (1 cross-edges)
- **modules/credentials +2 dirs** (1 cross-edges)
- **modules/credentials +10 dirs** (1 cross-edges)
- **cron/selected-calendars +2 dirs** (1 cross-edges)
- **app-store/_utils +2 dirs · setDefaultConferencingApp** (1 cross-edges)
- **calendars/services +2 dirs** (1 cross-edges)
- **components/locations +29 dirs** (1 cross-edges)
- **_utils/oauth +8 dirs** (1 cross-edges)

## How to Explore

```
analyze(operation:"communities", id:"community-900")
explore(operation:"context", task:"understand packages/lib +137 dirs", format:"gcx")
relations(operation:"usages", target:{symbol:"packages/app-store/googlecalendar/api/callback.ts::getHandler"}, format:"gcx")
```

_`format: "gcx"` returns the [GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27% fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or the Go `github.com/gortexhq/gcx-go` package decode either._
