---
name: gortex-packages-lib-30-dirs-safestringify
description: "Work in the packages/lib +30 dirs · safeStringify area — 697 symbols across 44 files (69% cohesion)"
---

# packages/lib +30 dirs · safeStringify

697 symbols | 44 files | 69% cohesion

## When to Use

Use this skill when working on files in:
- ``
- `apps/api/v2/src/filters/calendar-service-exception.filter.ts`
- `external-call::stdlib:@sendgrid/client`
- `packages/app-store/_utils/oauth/OAuthManager.test.ts`
- `packages/app-store/_utils/oauth/OAuthManager.ts`
- `packages/app-store/_utils/oauth/getCurrentTokenObject.ts`
- `packages/app-store/_utils/oauth/updateTokenObject.ts`
- `packages/app-store/googlecalendar/lib/CalendarAuth.ts`
- `packages/app-store/googlecalendar/lib/CalendarService.ts`
- `packages/app-store/googlecalendar/lib/__mocks__/googleapis.ts`
- `packages/app-store/googlecalendar/lib/__tests__/utils.ts`
- `packages/app-store/larkcalendar/lib/AppAccessToken.ts`
- `packages/app-store/lyra/lib/VideoApiAdapter.ts`
- `packages/app-store/nextcloudtalk/lib/VideoApiAdapter.ts`
- `packages/app-store/office365calendar/lib/CalendarService.ts`
- `packages/app-store/office365video/lib/VideoApiAdapter.ts`
- `packages/app-store/pipedrive-crm/lib/CrmService.ts`
- `packages/app-store/salesforce/lib/CrmService.ts`
- `packages/app-store/salesforce/lib/enums.ts`
- `packages/app-store/salesforce/lib/utils/getDominantAccountId.ts`
- `packages/app-store/zoho-bigin/lib/CrmService.ts`
- `packages/app-store/zohocrm/lib/CrmService.ts`
- `packages/app-store/zoomvideo/lib/VideoApiAdapter.ts`
- `packages/features/auth/lib/next-auth-options.ts`
- `packages/features/bookings/lib/BookingEmailSmsHandler.ts`
- `packages/features/bookings/lib/EventManager.test.ts`
- `packages/features/bookings/lib/EventManager.ts`
- `packages/features/calendar-subscription/lib/sync/CalendarSyncService.ts`
- `packages/features/calendars/lib/CalendarManager.ts`
- `packages/features/credentials/repositories/CredentialRepository.ts`
- `packages/features/eventtypes/lib/getEventTypeById.integration-test.ts`
- `packages/features/oauth/services/OAuthService.ts`
- `packages/kysely/types.ts`
- `packages/lib/Sendgrid.ts`
- `packages/lib/delegationCredential.ts`
- `packages/lib/domainManager/deploymentServices/vercel.ts`
- `packages/lib/isOutOfBounds.timezone.test.ts`
- `packages/lib/isOutOfBounds.tsx`
- `packages/lib/piiFreeData.ts`
- `packages/lib/safeStringify.ts`
- `packages/lib/sync/services/SendgridService.ts`
- `packages/lib/triggerDevLogger.ts`
- `packages/testing/src/lib/bookingScenario/bookingScenario.ts`
- `packages/types/Credential.d.ts`

## Key Files

| File | Symbols |
|------|---------|
| `` | log |
| `apps/api/v2/src/filters/calendar-service-exception.filter.ts` | exception, response, ctx, catch, logger, ... |
| `external-call::stdlib:@sendgrid/client` | @sendgrid/client |
| `packages/app-store/_utils/oauth/OAuthManager.test.ts` | isAccessTokenUnusable, isTokenObjectUnusable |
| `packages/app-store/_utils/oauth/OAuthManager.ts` | ensureValidResourceOwner, CredentialSyncVariables, resourceOwner, isTokenExpiring, json, ... |
| `packages/app-store/_utils/oauth/getCurrentTokenObject.ts` | buildDummyTokenObjectForDelegationUserCredential, credential, delegationUserCredentialInDb, currentTokenObject, getCurrentTokenObject, ... |
| `packages/app-store/_utils/oauth/updateTokenObject.ts` | updateTokenObject |
| `packages/app-store/googlecalendar/lib/CalendarAuth.ts` | authManager.getCurrentTokenObject, getJwtClientWithRefreshedToken, authManager, redirect_uris, oAuthClient, ... |
| `packages/app-store/googlecalendar/lib/CalendarService.ts` | constructor, credential, credential, BuildCalendarService |
| `packages/app-store/googlecalendar/lib/__mocks__/googleapis.ts` | jwt, setLastCreatedJWT, MockJWT |
| `packages/app-store/googlecalendar/lib/__tests__/utils.ts` | mockJWTInstance, createMockJWTInstance |
| `packages/app-store/larkcalendar/lib/AppAccessToken.ts` | promiseCreator, delay, appKeys, times, appTicketNew, ... |
| `packages/app-store/lyra/lib/VideoApiAdapter.ts` | fetchLyraApi, response, _e, responseBody, auth, ... |
| `packages/app-store/nextcloudtalk/lib/VideoApiAdapter.ts` | nextcloudTalkHost, response, options, err, uid, ... |
| `packages/app-store/office365calendar/lib/CalendarService.ts` | invalidateTokenObject, expireAccessToken |
| `packages/app-store/office365video/lib/VideoApiAdapter.ts` | auth.updateTokenObject, tokenObject |
| `packages/app-store/pipedrive-crm/lib/CrmService.ts` | getAppOptions, token, constructor, json, endpoint, ... |
| `packages/app-store/salesforce/lib/CrmService.ts` | hasAttemptedRefresh, contactQuery, appOptions, SalesforceCRMService, matchResult, ... |
| `packages/app-store/salesforce/lib/enums.ts` | EVENT, ACCOUNT_OWNER, CONTACT, CONTACT_OWNER, LEAD_OWNER, ... |
| `packages/app-store/salesforce/lib/utils/getDominantAccountId.ts` | contact, iterateLength, contacts, accountId, log, ... |
| `packages/app-store/zoho-bigin/lib/CrmService.ts` | handleAttendeeNoShow |
| `packages/app-store/zohocrm/lib/CrmService.ts` | getAppOptions, handleAttendeeNoShow |
| `packages/app-store/zoomvideo/lib/VideoApiAdapter.ts` | userSettings, uid, err, fetchZoomApi, recurrence, ... |
| `packages/features/auth/lib/next-auth-options.ts` | hasValidLicense, calendsoSession, profileId, callbacks.session |
| `packages/features/bookings/lib/BookingEmailSmsHandler.ts` | attendees, additionalNotes, metadata, metadata, handleAddGuests, ... |
| `packages/features/bookings/lib/EventManager.test.ts` | buildDestinationCalendar, data |
| `packages/features/bookings/lib/EventManager.ts` | destinationServerUrl, destinationCalendars, eventCreated, getCredential, destination, ... |
| `packages/features/calendar-subscription/lib/sync/CalendarSyncService.ts` | handleEvents, calendarSubscriptionEvents, calEvents, selectedCalendar |
| `packages/features/calendars/lib/CalendarManager.ts` | calEvent, success, calendar, calEvent, externalCalendarId, ... |
| `packages/features/credentials/repositories/CredentialRepository.ts` | findUniqueByUserIdAndDelegationCredentialId, delegationUserCredentials |
| `packages/features/eventtypes/lib/getEventTypeById.integration-test.ts` | mockNoTranslations, identityFn, key |
| `packages/features/oauth/services/OAuthService.ts` | AuthorizeResult, OAuth2Client |
| `packages/kysely/types.ts` | DestinationCalendar |
| `packages/lib/Sendgrid.ts` | R, sendgridRequest, Sendgrid, allFields, customFieldsNames, ... |
| `packages/lib/delegationCredential.ts` | isInMemoryDelegationCredential |
| `packages/lib/domainManager/deploymentServices/vercel.ts` | errorMessage, errorMessage, handleDomainCreationError, error, errorMessage |
| `packages/lib/isOutOfBounds.timezone.test.ts` | testWhenNonBusinessDaysAreBooked, getDayJsTimeWithUtcOffset, testWhenNonBusinessDaysAreNotBooked, endDay2, endDay |
| `packages/lib/isOutOfBounds.tsx` | startOfIterationDay, rollingEndDay, endOfLastDayOfWindowInBookerTz, getRollingWindowEndDate, maxDaysToCheck, ... |
| `packages/lib/piiFreeData.ts` | booleanKeyStatus, credential, getPiiFreeDestinationCalendar, getPiiFreeCredential, val, ... |
| `packages/lib/safeStringify.ts` | safeStringify, obj, e |
| `packages/lib/sync/services/SendgridService.ts` | user.delete, webUser, contactId |
| `packages/lib/triggerDevLogger.ts` | subLogger, getSubLogger, args, debug, settings |
| `packages/testing/src/lib/bookingScenario/bookingScenario.ts` | bookingReference, credentialId, getMockBookingReference |
| `packages/types/Credential.d.ts` | CredentialForCalendarServiceWithEmail |

## Connected Communities

- **packages/lib +191 dirs** (32 cross-edges)
- **packages/lib +137 dirs** (21 cross-edges)
- **. +39 dirs** (19 cross-edges)
- **_utils/oauth +18 dirs** (18 cross-edges)
- **packages/lib +68 dirs** (16 cross-edges)
- **bookings/lib +25 dirs** (16 cross-edges)
- **atoms/hooks +32 dirs** (8 cross-edges)
- **lib/handleNewBooking +25 dirs** (7 cross-edges)
- **types +49 dirs** (6 cross-edges)
- **. +3 dirs · fetchWebexApi** (6 cross-edges)
- **lib/payment +12 dirs · GetAccountRecordsForRRSkip** (6 cross-edges)
- **packages/lib +5 dirs · warn** (6 cross-edges)
- **builders/CalendarEvent +14 dirs** (5 cross-edges)
- **users/validators +43 dirs** (4 cross-edges)
- **salesforce/lib · buildRecordUpdatePayload** (4 cross-edges)
- **packages/lib +35 dirs** (3 cross-edges)
- **embed-core/src +23 dirs** (3 cross-edges)
- **_utils/oauth +8 dirs** (3 cross-edges)
- **2024-08-13/services +3 dirs** (2 cross-edges)
- **v2/src · extractUserContext** (2 cross-edges)
- **src/templates +18 dirs** (2 cross-edges)
- **lib/bookingScenario +5 dirs** (2 cross-edges)
- **sms/attendee +20 dirs** (2 cross-edges)
- **packages/lib +3 dirs · updateEvent** (2 cross-edges)
- **packages/lib +7 dirs** (2 cross-edges)
- **features · rescheduleBooking** (2 cross-edges)
- **src/components +1 dirs · ManageLink** (2 cross-edges)
- **features · Memoize** (2 cross-edges)
- **lib/service +30 dirs** (1 cross-edges)
- **lib/modules +9 dirs** (1 cross-edges)
- **hubspot/lib +2 dirs** (1 cross-edges)
- **packages/lib +19 dirs** (1 cross-edges)
- **watchlist/operations +22 dirs** (1 cross-edges)
- **packages/lib +30 dirs · add** (1 cross-edges)
- **web/playwright +2 dirs** (1 cross-edges)
- **packages/lib +5 dirs · getAvailability** (1 cross-edges)
- **packages/lib +5 dirs · callbacks.signIn** (1 cross-edges)
- **zoomvideo/lib** (1 cross-edges)

## How to Explore

```
analyze(operation:"communities", id:"community-1668")
explore(operation:"context", task:"understand packages/lib +30 dirs · safeStringify", format:"gcx")
```

_`format: "gcx"` returns the [GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27% fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or the Go `github.com/gortexhq/gcx-go` package decode either._
