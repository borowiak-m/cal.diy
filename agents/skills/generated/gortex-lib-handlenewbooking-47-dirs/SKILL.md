---
name: gortex-lib-handlenewbooking-47-dirs
description: "Work in the lib/handleNewBooking +47 dirs area — 1022 symbols across 86 files (73% cohesion)"
---

# lib/handleNewBooking +47 dirs

1022 symbols | 86 files | 73% cohesion

## When to Use

Use this skill when working on files in:
- ``
- `apps/api/v2/src/lib/services/booking-emails-sms-service.ts`
- `apps/api/v2/src/modules/cal-unified-calendars/pipes/parse-connection-id.pipe.ts`
- `apps/web/app/api/cron/bookingReminder/route.ts`
- `apps/web/components/booking/CancelBooking.tsx`
- `apps/web/components/dialog/CancelBookingDialog.tsx`
- `apps/web/modules/embed/components/Embed.tsx`
- `packages/app-store/_utils/payments/getPaymentAppData.ts`
- `packages/app-store/delegationCredential.ts`
- `packages/app-store/locations.ts`
- `packages/emails/email-manager.ts`
- `packages/emails/lib/getICalUID.ts`
- `packages/features/CalendarEventBuilder.ts`
- `packages/features/booking-audit/lib/actions/LocationChangedAuditActionService.ts`
- `packages/features/bookings/di/BookingEmailSmsHandler.container.ts`
- `packages/features/bookings/lib/BookingEmailSmsHandler.ts`
- `packages/features/bookings/lib/EventManager.ts`
- `packages/features/bookings/lib/dto/types.d.ts`
- `packages/features/bookings/lib/getAllCredentialsForUsersOnEvent/getAllCredentials.ts`
- `packages/features/bookings/lib/getAllCredentialsForUsersOnEvent/refreshCredentials.ts`
- `packages/features/bookings/lib/getAssignmentReasonCategory.ts`
- `packages/features/bookings/lib/getCalEventResponses.ts`
- `packages/features/bookings/lib/getCalendarLinks.ts`
- `packages/features/bookings/lib/getLuckyUser.ts`
- `packages/features/bookings/lib/handleConfirmation.ts`
- `packages/features/bookings/lib/handleNewBooking/checkBookingAndDurationLimits.ts`
- `packages/features/bookings/lib/handleNewBooking/createBooking.ts`
- `packages/features/bookings/lib/handleNewBooking/ensureAvailableUsers.ts`
- `packages/features/bookings/lib/handleNewBooking/findBookingQuery.ts`
- `packages/features/bookings/lib/handleNewBooking/getBookingData.ts`
- `packages/features/bookings/lib/handleNewBooking/getEventType.ts`
- `packages/features/bookings/lib/handleNewBooking/getEventTypesFromDB.ts`
- `packages/features/bookings/lib/handleNewBooking/getLocationValuesForDb.ts`
- `packages/features/bookings/lib/handleNewBooking/getSeatedBooking.ts`
- `packages/features/bookings/lib/handleNewBooking/handleAppsStatus.ts`
- `packages/features/bookings/lib/handleNewBooking/loadAndValidateUsers.ts`
- `packages/features/bookings/lib/handleNewBooking/loadUsers.ts`
- `packages/features/bookings/lib/handleNewBooking/originalRescheduledBookingUtils.ts`
- `packages/features/bookings/lib/handleNewBooking/scheduleNoShowTriggers.ts`
- `packages/features/bookings/lib/handleNewBooking/types.ts`
- `packages/features/bookings/lib/handleNewBooking/validateEventLength.ts`
- `packages/features/bookings/lib/handlePayment.test.ts`
- `packages/features/bookings/lib/handlePayment.ts`
- `packages/features/bookings/lib/handleSeats/create/createNewSeat.ts`
- `packages/features/bookings/lib/handleSeats/handleSeats.ts`
- `packages/features/bookings/lib/handleSeats/reschedule/attendee/attendeeRescheduleSeatedBooking.ts`
- `packages/features/bookings/lib/handleSeats/reschedule/owner/moveSeatedBookingToNewTimeSlot.ts`
- `packages/features/bookings/lib/handleSeats/reschedule/owner/ownerRescheduleSeatedBooking.ts`
- `packages/features/bookings/lib/handleSeats/reschedule/rescheduleSeatedBooking.ts`
- `packages/features/bookings/lib/handleSeats/types.d.ts`
- `packages/features/bookings/lib/handleWebhookTrigger.ts`
- `packages/features/bookings/lib/payment/getBooking.ts`
- `packages/features/bookings/lib/service/RegularBookingService.ts`
- `packages/features/bookings/lib/tasker/types.ts`
- `packages/features/bookings/repositories/BookingRepository.ts`
- `packages/features/eventtypes/di/EventTypeService.container.ts`
- `packages/features/eventtypes/lib/defaultEvents.ts`
- `packages/features/eventtypes/repositories/eventTypeRepository.ts`
- `packages/features/eventtypes/service/EventTypeService.ts`
- `packages/features/notifications/telegram-booking-notify.test.ts`
- `packages/features/notifications/telegram-booking-notify.ts`
- `packages/features/tasker/tasks/analytics/handleAnalyticsEvents.ts`
- `packages/features/tasker/tasks/crm/lib/buildCalendarEvent.ts`
- `packages/features/users/repositories/UserRepository.ts`
- `packages/features/users/users.repository.interface.ts`
- `packages/features/users/users.repository.ts`
- `packages/features/webhooks/lib/dto/types.ts`
- `packages/features/webhooks/lib/getWebhooks.ts`
- `packages/features/webhooks/lib/interface/WebhookProducerService.ts`
- `packages/features/webhooks/lib/scheduleTrigger.ts`
- `packages/i18n/server.ts`
- `packages/lib/CalEventParser.ts`
- `packages/lib/buildCalEventFromBooking.ts`
- `packages/lib/isPrismaObj.ts`
- `packages/lib/isRecurringEvent.ts`
- `packages/lib/piiFreeData.ts`
- `packages/lib/test/builder.ts`
- `packages/lib/timeFormat.ts`
- `packages/prisma/zod-utils.ts`
- `packages/testing/src/lib/bookingScenario/bookingScenario.ts`
- `packages/testing/src/lib/bookingScenario/expects.ts`
- `packages/trpc/server/routers/loggedInViewer/addNotificationsSubscription.handler.ts`
- `packages/trpc/server/routers/loggedInViewer/connectAndJoin.handler.ts`
- `packages/trpc/server/routers/viewer/bookings/confirm.handler.ts`
- `packages/trpc/server/routers/viewer/webhook/testTrigger.handler.ts`
- `packages/types/Calendar.d.ts`

## Key Files

| File | Symbols |
|------|---------|
| `` | isNaN |
| `apps/api/v2/src/lib/services/booking-emails-sms-service.ts` | logger, constructor, BookingEmailSmsService |
| `apps/api/v2/src/modules/cal-unified-calendars/pipes/parse-connection-id.pipe.ts` | value, id, ParseConnectionIdPipe, transform |
| `apps/web/app/api/cron/bookingReminder/route.ts` | user, reminderIntervalMinutes, name, selectedDestinationCalendar, attendeesListPromises, ... |
| `apps/web/components/booking/CancelBooking.tsx` | Props |
| `apps/web/components/dialog/CancelBookingDialog.tsx` | ICancelBookingDialog |
| `apps/web/modules/embed/components/Embed.tsx` | gotoState, props, validQueryParams, onClick, openEmbedModal |
| `packages/app-store/_utils/payments/getPaymentAppData.ts` | PaymentAppData |
| `packages/app-store/delegationCredential.ts` | enrichUserWithDelegationCredentials, TUser |
| `packages/app-store/locations.ts` | translationFunction, eventLocationType, isDefault, getHumanReadableLocationValue, conferenceCredentialId, ... |
| `packages/emails/email-manager.ts` | sendScheduledEmailsAndSMS, sendRescheduledEmailsAndSMS |
| `packages/emails/lib/getICalUID.ts` | getICalUID, translator |
| `packages/features/CalendarEventBuilder.ts` | platformBookingUrl, withUid, videoCallReference, videoRef, uid, ... |
| `packages/features/booking-audit/lib/actions/LocationChangedAuditActionService.ts` | toLocation, fromLocation, getDisplayTitle, t, fields |
| `packages/features/bookings/di/BookingEmailSmsHandler.container.ts` | getBookingEmailSmsHandler |
| `packages/features/bookings/lib/BookingEmailSmsHandler.ts` | users, RequestedSideEffectsPayload, _handleRoundRobinRescheduled, copyEvent, isRescheduledByBooker, ... |
| `packages/features/bookings/lib/EventManager.ts` | booking, updateCalendarAttendees, event |
| `packages/features/bookings/lib/dto/types.d.ts` | BookingDataSchemaGetter |
| `packages/features/bookings/lib/getAllCredentialsForUsersOnEvent/getAllCredentials.ts` | teamCredentialsQuery, user, allCredentials, eventType, EventType, ... |
| `packages/features/bookings/lib/getAllCredentialsForUsersOnEvent/refreshCredentials.ts` | refreshCredentials |
| `packages/features/bookings/lib/getAssignmentReasonCategory.ts` | getAssignmentReasonCategory, assignmentReason |
| `packages/features/bookings/lib/getCalEventResponses.ts` | value, calEventResponses, calEventUserFieldsResponses, parsedBookingFields, getCalEventResponses, ... |
| `packages/features/bookings/lib/getCalendarLinks.ts` | RecurringEventOrPrismaJsonObject |
| `packages/features/bookings/lib/getLuckyUser.ts` | PartialBooking |
| `packages/features/bookings/lib/handleConfirmation.ts` | payload, updatedBooking, meetingUrl, unconfirmedRecurringBookings, updatedBookingsResult, ... |
| `packages/features/bookings/lib/handleNewBooking/checkBookingAndDurationLimits.ts` | EventType |
| `packages/features/bookings/lib/handleNewBooking/createBooking.ts` | ReqBodyWithEnd, Booking, createBooking, CreateBookingParams |
| `packages/features/bookings/lib/handleNewBooking/ensureAvailableUsers.ts` | ensureAvailableUsers |
| `packages/features/bookings/lib/handleNewBooking/findBookingQuery.ts` | findBookingQuery |
| `packages/features/bookings/lib/handleNewBooking/getBookingData.ts` | SmsReminderNumber, NoEmail, ReqAppsStatus, AwaitedBookingData, RescheduleReason, ... |
| `packages/features/bookings/lib/handleNewBooking/getEventType.ts` | getEventType |
| `packages/features/bookings/lib/handleNewBooking/getEventTypesFromDB.ts` | NewBookingEventType |
| `packages/features/bookings/lib/handleNewBooking/getLocationValuesForDb.ts` | getLocationValuesForDb |
| `packages/features/bookings/lib/handleNewBooking/getSeatedBooking.ts` | bookingSeatUid, getSeatedBooking |
| `packages/features/bookings/lib/handleNewBooking/handleAppsStatus.ts` | reqAppsStatus, resultStatus, resultStatus, results, mapResultsToAppsStatus, ... |
| `packages/features/bookings/lib/handleNewBooking/loadAndValidateUsers.ts` | EventType, loadAndValidateUsers |
| `packages/features/bookings/lib/handleNewBooking/loadUsers.ts` | EventType, LoadedUsers, OrganizerUser |
| `packages/features/bookings/lib/handleNewBooking/originalRescheduledBookingUtils.ts` | originalBooking, seatsEventType, BookingType, getOriginalRescheduledBooking, bookingRepo, ... |
| `packages/features/bookings/lib/handleNewBooking/scheduleNoShowTriggers.ts` | scheduleNoShowTriggers |
| `packages/features/bookings/lib/handleNewBooking/types.ts` | IEventTypePaymentCredentialType, IsFixedAwareUser, Invitee |
| `packages/features/bookings/lib/handleNewBooking/validateEventLength.ts` | validateEventLength |
| `packages/features/bookings/lib/handlePayment.test.ts` | paymentData, afterPayment, collectCard |
| `packages/features/bookings/lib/handlePayment.ts` | paymentCurrency, paymentData, key, totalAmount, e, ... |
| `packages/features/bookings/lib/handleSeats/create/createNewSeat.ts` | invitee, bookerEmail, attendeeLanguage, prismaClient, bookingAttendees, ... |
| `packages/features/bookings/lib/handleSeats/handleSeats.ts` | smsReminderNumber, eventTypeInfo, resultBooking, subscriberOptions, eventTypeId, ... |
| `packages/features/bookings/lib/handleSeats/reschedule/attendee/attendeeRescheduleSeatedBooking.ts` | seatAttendee, originalBookingReferences, filteredAttendees, newTimeSlotBooking, originalRescheduledBooking, ... |
| `packages/features/bookings/lib/handleSeats/reschedule/owner/moveSeatedBookingToNewTimeSlot.ts` | eventManager, reqAppsStatus, eventType, calendarResult, updatedEvent, ... |
| `packages/features/bookings/lib/handleSeats/reschedule/owner/ownerRescheduleSeatedBooking.ts` | ownerRescheduleSeatedBooking, evt, eventManager, loggerWithEventDetails, rescheduleSeatedBookingObject, ... |
| `packages/features/bookings/lib/handleSeats/reschedule/rescheduleSeatedBooking.ts` | credentials, originalRescheduledBooking, eventManager, videoReference, seatedBooking, ... |
| `packages/features/bookings/lib/handleSeats/types.d.ts` | HandleSeatsResultBooking, Invitee, NewSeatedBookingObject, RescheduleSeatedBookingObject, BookingSeat, ... |
| `packages/features/bookings/lib/handleWebhookTrigger.ts` | handleWebhookTrigger |
| `packages/features/bookings/lib/payment/getBooking.ts` | eventType, attendeesList, organizerOrganizationProfile, getBookerBaseUrl, evt, ... |
| `packages/features/bookings/lib/service/RegularBookingService.ts` | apps, contactOwnerFromReq, troubleshooterData, evt, isPlatformBooking, ... |
| `packages/features/bookings/lib/tasker/types.ts` | BookingEmailAndSmsSyncSendPayload |
| `packages/features/bookings/repositories/BookingRepository.ts` | uid, seatsEventType, findOriginalRescheduledBooking, getValidBookingFromEventTypeForAttendee |
| `packages/features/eventtypes/di/EventTypeService.container.ts` | getEventTypeService |
| `packages/features/eventtypes/lib/defaultEvents.ts` | DefaultEvent |
| `packages/features/eventtypes/repositories/eventTypeRepository.ts` | findByIdIncludeBrandingInfo |
| `packages/features/eventtypes/service/EventTypeService.ts` | EventTypeBrandingData, eventTypeId, data, prefetchedData, eventTypeRepository, ... |
| `packages/features/notifications/telegram-booking-notify.test.ts` | overrides, makePayload |
| `packages/features/notifications/telegram-booking-notify.ts` | token, chatId, send, BookingNotifyEvent, event, ... |
| `packages/features/tasker/tasks/analytics/handleAnalyticsEvents.ts` | dubCredential, err, handleAnalyticsEvents, dub_id |
| `packages/features/tasker/tasks/crm/lib/buildCalendarEvent.ts` | organizerT, attendeeList, booking, calendarEvent, bookerUrl, ... |
| `packages/features/users/repositories/UserRepository.ts` | create, hashedPassword, username, rest, creationSource, ... |
| `packages/features/users/users.repository.interface.ts` | IUsersRepository, updateLastActiveAt |
| `packages/features/users/users.repository.ts` | UsersRepository, err, user, user, err, ... |
| `packages/features/webhooks/lib/dto/types.ts` | EventPayloadType |
| `packages/features/webhooks/lib/getWebhooks.ts` | GetSubscriberOptions |
| `packages/features/webhooks/lib/interface/WebhookProducerService.ts` | queueBookingRequestedWebhook |
| `packages/features/webhooks/lib/scheduleTrigger.ts` | bookings, where, teamId, error, err, ... |
| `packages/i18n/server.ts` | resources, getTranslation, cachedInstance, _i18n, ns, ... |
| `packages/lib/CalEventParser.ts` | RichDescriptionCalEvent, getVideoCallUrlFromCalEvent, calEvent |
| `packages/lib/buildCalEventFromBooking.ts` | attendeesList, buildCalEventFromBooking, tOrganizer |
| `packages/lib/isPrismaObj.ts` | isPrismaObjOrUndefined, obj |
| `packages/lib/isRecurringEvent.ts` | recurringEvent, obj, parseRecurringEvent, isRecurringEvent, parsed, ... |
| `packages/lib/piiFreeData.ts` | eventType, getPiiFreeEventType |
| `packages/lib/test/builder.ts` | uid, booking, buildSubscriberEvent, buildBooking, booking |
| `packages/lib/timeFormat.ts` | getTimeFormatStringFromUserTimeFormat, timeFormat |
| `packages/prisma/zod-utils.ts` | fromEntries, entries, O, FromEntries, E, ... |
| `packages/testing/src/lib/bookingScenario/bookingScenario.ts` | getMockAppStatus, getMockFailingAppStatus, foundEntry, getMockPassingAppStatus, foundApp |
| `packages/testing/src/lib/bookingScenario/expects.ts` | references, actualBooking, booking, expectBookingToBeInDatabase, remainingBooking, ... |
| `packages/trpc/server/routers/loggedInViewer/addNotificationsSubscription.handler.ts` | addNotificationsSubscriptionHandler, parsedSubscription, existingSubscription, t, subscription, ... |
| `packages/trpc/server/routers/loggedInViewer/connectAndJoin.handler.ts` | instantMeetingToken, tOrganizer, videoCallReference, updatedBooking, videoCallData, ... |
| `packages/trpc/server/routers/viewer/bookings/confirm.handler.ts` | unconfirmedRecurringBookings, subscriberOptions, attendeesList, bookerUrl, webhookData, ... |
| `packages/trpc/server/routers/viewer/webhook/testTrigger.handler.ts` | webhook, validation, url, language, translation, ... |
| `packages/types/Calendar.d.ts` | AdditionalInformation, RecurringEvent, EntryPoint, AppsStatus |

## Entry Points

- `packages/features/bookings/lib/service/RegularBookingService.ts::handler`

## Connected Communities

- **packages/lib +191 dirs** (89 cross-edges)
- **packages/lib +68 dirs** (40 cross-edges)
- **. +39 dirs** (22 cross-edges)
- **packages/lib +30 dirs · safeStringify** (17 cross-edges)
- **components/locations +29 dirs** (12 cross-edges)
- **users/validators +43 dirs** (10 cross-edges)
- **lib/handleNewBooking +25 dirs** (10 cross-edges)
- **src/templates +18 dirs** (10 cross-edges)
- **packages/lib +137 dirs** (7 cross-edges)
- **sms/attendee +20 dirs** (5 cross-edges)
- **bookings/services +7 dirs** (5 cross-edges)
- **lib/service +30 dirs** (4 cross-edges)
- **bookings/lib +14 dirs** (4 cross-edges)
- **tabs/advanced +144 dirs** (3 cross-edges)
- **watchlist/operations +22 dirs** (3 cross-edges)
- **bookings/lib +25 dirs** (3 cross-edges)
- **packages/lib +35 dirs** (2 cross-edges)
- **packages/lib +12 dirs** (2 cross-edges)
- **atoms/controllers +5 dirs · verifyCodeUnAuthenticated** (2 cross-edges)
- **_utils/oauth +18 dirs** (2 cross-edges)
- **server +23 dirs** (2 cross-edges)
- **bookings/components +42 dirs** (2 cross-edges)
- **app-store +3 dirs · cancelAttendeeSeat** (2 cross-edges)
- **. +5 dirs · getEventName** (2 cross-edges)
- **features/tasker +2 dirs · editHandler** (2 cross-edges)
- **packages/lib +5 dirs · warn** (2 cross-edges)
- **atoms/hooks +32 dirs** (1 cross-edges)
- **di/containers +20 dirs** (1 cross-edges)
- **lib/handleNewBooking · getVideoCallDetails** (1 cross-edges)
- **app-store +3 dirs · checkInvalidAppCredentials** (1 cross-edges)
- **lib/actions +2 dirs · IAuditActionService** (1 cross-edges)
- **web/app +89 dirs** (1 cross-edges)
- **app-store +2 dirs · getUsersCredentialsIncludeServi…** (1 cross-edges)
- **app-store +5 dirs** (1 cross-edges)
- **lib/handleNewBooking · checkActiveBookingsLimitAndOffe…** (1 cross-edges)
- **bookings/components +28 dirs** (1 cross-edges)
- **lib/handleNewBooking +2 dirs · saveBooking** (1 cross-edges)
- **packages/lib +5 dirs · callbacks.signIn** (1 cross-edges)
- **viewer/bookings +5 dirs** (1 cross-edges)
- **lib/daily-webhook +5 dirs** (1 cross-edges)
- **packages/lib · hasKeyInMetadata** (1 cross-edges)
- **lib/payment +12 dirs · Payment** (1 cross-edges)
- **booking/actions +1 dirs** (1 cross-edges)
- **lib/modules +9 dirs** (1 cross-edges)
- **packages/lib +30 dirs · add** (1 cross-edges)
- **features · sendPayload** (1 cross-edges)
- **app-store +2 dirs · getNormalizedHostsWithDelegatio…** (1 cross-edges)
- **embed-core/src +23 dirs** (1 cross-edges)
- **membership/repositories · isLoggedInUserOrgAdminOfBooking…** (1 cross-edges)
- **features/form-builder · name.preprocess** (1 cross-edges)
- **webhooks/lib +1 dirs** (1 cross-edges)
- **. +3 dirs · validateUrlCore** (1 cross-edges)
- **Booker/utils +1 dirs · getPrefetchMonthCount** (1 cross-edges)
- **features · fireBookingEvents** (1 cross-edges)
- **lib/handleNewBooking · getRequiresConfirmationFlags** (1 cross-edges)
- **builders/CalendarEvent +14 dirs** (1 cross-edges)
- **web/playwright +24 dirs** (1 cross-edges)
- **features · getHideBranding** (1 cross-edges)
- **signup/utils +26 dirs** (1 cross-edges)
- **viewer/slots +7 dirs** (1 cross-edges)
- **giphy/api +30 dirs** (1 cross-edges)
- **eventtypes/lib +3 dirs** (1 cross-edges)
- **lib/handleNewBooking · getCustomInputsResponses** (1 cross-edges)
- **src/components +1 dirs · ManageLink** (1 cross-edges)
- **packages/lib · getBooking** (1 cross-edges)

## How to Explore

```
analyze(operation:"communities", id:"community-1245")
explore(operation:"context", task:"understand lib/handleNewBooking +47 dirs", format:"gcx")
relations(operation:"usages", target:{symbol:"packages/features/bookings/lib/service/RegularBookingService.ts::handler"}, format:"gcx")
```

_`format: "gcx"` returns the [GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27% fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or the Go `github.com/gortexhq/gcx-go` package decode either._
