---
name: gortex-emails-templates-21-dirs
description: "Work in the emails/templates +21 dirs area — 579 symbols across 99 files (87% cohesion)"
---

# emails/templates +21 dirs

579 symbols | 99 files | 87% cohesion

## When to Use

Use this skill when working on files in:
- ``
- `.snaplet/transform.ts`
- `apps/web/app/api/email/route.ts`
- `apps/web/modules/auth/login-view.tsx`
- `apps/web/modules/bookings/components/AvailableTimes.tsx`
- `apps/web/modules/onboarding/components/OnboardingLayout.tsx`
- `apps/web/pages/_document.tsx`
- `external-call::stdlib:next/document`
- `packages/emails/lib/generateIcsFile.ts`
- `packages/emails/lib/sanitizeDisplayName.ts`
- `packages/emails/lib/types/booking-redirect-types.ts`
- `packages/emails/lib/types/email-types.ts`
- `packages/emails/oauth-email-service.ts`
- `packages/emails/src/components/BaseTable.tsx`
- `packages/emails/src/components/BookingConfirmationForm.tsx`
- `packages/emails/src/components/CallToActionTable.tsx`
- `packages/emails/src/renderEmail.ts`
- `packages/emails/src/templates/AttendeeAddGuestsEmail.tsx`
- `packages/emails/src/templates/AttendeeAwaitingPaymentEmail.tsx`
- `packages/emails/src/templates/AttendeeCancelledEmail.tsx`
- `packages/emails/src/templates/AttendeeCancelledSeatEmail.tsx`
- `packages/emails/src/templates/AttendeeDeclinedEmail.tsx`
- `packages/emails/src/templates/AttendeeLocationChangeEmail.tsx`
- `packages/emails/src/templates/AttendeeRescheduledEmail.tsx`
- `packages/emails/src/templates/AttendeeUpdatedEmail.tsx`
- `packages/emails/src/templates/AttendeeWasRequestedToRescheduleEmail.tsx`
- `packages/emails/src/templates/BookingRedirectEmailNotification.tsx`
- `packages/emails/src/templates/MonthlyDigestEmail.tsx`
- `packages/emails/src/templates/OrganizerAddAttendeeEmail.tsx`
- `packages/emails/src/templates/OrganizerAddGuestsEmail.tsx`
- `packages/emails/src/templates/OrganizerAttendeeCancelledSeatEmail.tsx`
- `packages/emails/src/templates/OrganizerCancelledEmail.tsx`
- `packages/emails/src/templates/OrganizerLocationChangeEmail.tsx`
- `packages/emails/src/templates/OrganizerReassignedEmail.tsx`
- `packages/emails/src/templates/OrganizerRequestEmailV2.tsx`
- `packages/emails/src/templates/OrganizerRequestReminderEmail.tsx`
- `packages/emails/src/templates/OrganizerRequestedToRescheduleEmail.tsx`
- `packages/emails/src/templates/OrganizerRescheduledEmail.tsx`
- `packages/emails/src/templates/VerifyEmailByCode.tsx`
- `packages/emails/templates/_base-email.ts`
- `packages/emails/templates/account-verify-email.ts`
- `packages/emails/templates/admin-oauth-client-notification.test.ts`
- `packages/emails/templates/admin-oauth-client-notification.ts`
- `packages/emails/templates/admin-organization-notification.ts`
- `packages/emails/templates/attendee-add-guests-email.ts`
- `packages/emails/templates/attendee-awaiting-payment-email.ts`
- `packages/emails/templates/attendee-cancelled-email.ts`
- `packages/emails/templates/attendee-cancelled-seat-email.ts`
- `packages/emails/templates/attendee-daily-video-download-recording-email.ts`
- `packages/emails/templates/attendee-daily-video-download-transcript-email.ts`
- `packages/emails/templates/attendee-declined-email.ts`
- `packages/emails/templates/attendee-location-change-email.ts`
- `packages/emails/templates/attendee-request-email.ts`
- `packages/emails/templates/attendee-rescheduled-email.ts`
- `packages/emails/templates/attendee-scheduled-email.ts`
- `packages/emails/templates/attendee-updated-email.ts`
- `packages/emails/templates/attendee-verify-email.ts`
- `packages/emails/templates/attendee-was-requested-to-reschedule-email.ts`
- `packages/emails/templates/booking-redirect-notification.ts`
- `packages/emails/templates/broken-integration-email.ts`
- `packages/emails/templates/change-account-email-verify.ts`
- `packages/emails/templates/disabled-app-email.ts`
- `packages/emails/templates/feedback-email.ts`
- `packages/emails/templates/forgot-password-email.ts`
- `packages/emails/templates/monthly-digest-email.ts`
- `packages/emails/templates/no-show-fee-charged-email.ts`
- `packages/emails/templates/oauth-client-approved-notification.test.ts`
- `packages/emails/templates/oauth-client-approved-notification.ts`
- `packages/emails/templates/oauth-client-rejected-notification.test.ts`
- `packages/emails/templates/oauth-client-rejected-notification.ts`
- `packages/emails/templates/org-auto-join-invite.ts`
- `packages/emails/templates/organization-admin-no-slots-email.ts`
- `packages/emails/templates/organization-creation-email.ts`
- `packages/emails/templates/organization-email-verification.ts`
- `packages/emails/templates/organizer-add-attendee-email.ts`
- `packages/emails/templates/organizer-add-guests-email.ts`
- `packages/emails/templates/organizer-attendee-cancelled-seat-email.ts`
- `packages/emails/templates/organizer-cancelled-email.ts`
- `packages/emails/templates/organizer-daily-video-download-recording-email.ts`
- `packages/emails/templates/organizer-daily-video-download-transcript-email.ts`
- `packages/emails/templates/organizer-location-change-email.ts`
- `packages/emails/templates/organizer-payment-refund-failed-email.ts`
- `packages/emails/templates/organizer-reassigned-email.ts`
- `packages/emails/templates/organizer-request-email.ts`
- `packages/emails/templates/organizer-request-reminder-email.ts`
- `packages/emails/templates/organizer-requested-to-reschedule-email.ts`
- `packages/emails/templates/organizer-rescheduled-email.ts`
- `packages/emails/templates/organizer-scheduled-email.ts`
- `packages/emails/templates/slug-replacement-email.ts`
- `packages/emails/templates/team-invite-email.ts`
- `packages/features/booking-audit/lib/service/BookingAuditViewerService.ts`
- `packages/features/bookings/lib/get-booking.ts`
- `packages/features/bookings/repositories/BookingRepository.ts`
- `packages/features/data-table/lib/utils.ts`
- `packages/lib/getReplyToEmail.ts`
- `packages/lib/getReplyToHeader.ts`
- `packages/lib/testEmails.ts`
- `packages/platform/atoms/booker/BookerPlatformWrapper.tsx`
- `packages/trpc/server/routers/viewer/oAuth/submitClientForReview.handler.ts`

## Key Files

| File | Symbols |
|------|---------|
| `` | from |
| `.snaplet/transform.ts` | public.TempOrgRedirect |
| `apps/web/app/api/email/route.ts` | t, getHandler, emailHtml, response |
| `apps/web/modules/auth/login-view.tsx` | cols, radius, width, rows, size, ... |
| `apps/web/modules/bookings/components/AvailableTimes.tsx` | AvailableTimesSkeleton |
| `apps/web/modules/onboarding/components/OnboardingLayout.tsx` | handleSignOut, childrenArray, handleSignOut, t, OnboardingLayout, ... |
| `apps/web/pages/_document.tsx` | isEmbedSnippetGeneratorPath, getLocaleModule, ctx, isEmbed, initialProps, ... |
| `external-call::stdlib:next/document` | next/document |
| `packages/emails/lib/generateIcsFile.ts` | generateIcsFile |
| `packages/emails/lib/sanitizeDisplayName.ts` | match, nameAndEmail, sanitizedName, sanitizeDisplayName |
| `packages/emails/lib/types/booking-redirect-types.ts` | IBookingRedirect |
| `packages/emails/lib/types/email-types.ts` | EmailVerifyCode, OrganizationCreation |
| `packages/emails/oauth-email-service.ts` | input, errorName, input, sendAdminOAuthClientNotification, prepare, ... |
| `packages/emails/src/components/BaseTable.tsx` | BaseTable |
| `packages/emails/src/components/BookingConfirmationForm.tsx` | props, BookingConfirmationForm |
| `packages/emails/src/components/CallToActionTable.tsx` | props, CallToActionTable |
| `packages/emails/src/renderEmail.ts` | ReactDOMServer, renderEmail, K, props, Component, ... |
| `packages/emails/src/templates/AttendeeAddGuestsEmail.tsx` | props, AttendeeAddGuestsEmail |
| `packages/emails/src/templates/AttendeeAwaitingPaymentEmail.tsx` | manageText, props, AttendeeAwaitingPaymentEmail, props, ManageLink |
| `packages/emails/src/templates/AttendeeCancelledEmail.tsx` | AttendeeCancelledEmail, props |
| `packages/emails/src/templates/AttendeeCancelledSeatEmail.tsx` | AttendeeCancelledSeatEmail, props |
| `packages/emails/src/templates/AttendeeDeclinedEmail.tsx` | AttendeeDeclinedEmail, props |
| `packages/emails/src/templates/AttendeeLocationChangeEmail.tsx` | props, AttendeeLocationChangeEmail |
| `packages/emails/src/templates/AttendeeRescheduledEmail.tsx` | props, AttendeeRescheduledEmail |
| `packages/emails/src/templates/AttendeeUpdatedEmail.tsx` | AttendeeUpdatedEmail, props |
| `packages/emails/src/templates/AttendeeWasRequestedToRescheduleEmail.tsx` | AttendeeWasRequestedToRescheduleEmail, props, t |
| `packages/emails/src/templates/BookingRedirectEmailNotification.tsx` | BookingRedirectEmailNotification, props |
| `packages/emails/src/templates/MonthlyDigestEmail.tsx` | MonthlyDigestEmailData |
| `packages/emails/src/templates/OrganizerAddAttendeeEmail.tsx` | props, OrganizerAddAttendeeEmail |
| `packages/emails/src/templates/OrganizerAddGuestsEmail.tsx` | OrganizerAddGuestsEmail, props |
| `packages/emails/src/templates/OrganizerAttendeeCancelledSeatEmail.tsx` | props, OrganizerAttendeeCancelledSeatEmail |
| `packages/emails/src/templates/OrganizerCancelledEmail.tsx` | subject, props, isRoundRobin, subtitle, t, ... |
| `packages/emails/src/templates/OrganizerLocationChangeEmail.tsx` | props, OrganizerLocationChangeEmail |
| `packages/emails/src/templates/OrganizerReassignedEmail.tsx` | subtitle, OrganizerReassignedEmail, isRoundRobin, t, props |
| `packages/emails/src/templates/OrganizerRequestEmailV2.tsx` | userId, token, uid, OrganizerRequestEmailV2, actionHref, ... |
| `packages/emails/src/templates/OrganizerRequestReminderEmail.tsx` | OrganizerRequestReminderEmail, props |
| `packages/emails/src/templates/OrganizerRequestedToRescheduleEmail.tsx` | OrganizerRequestedToRescheduleEmail, props |
| `packages/emails/src/templates/OrganizerRescheduledEmail.tsx` | OrganizerRescheduledEmail, props |
| `packages/emails/src/templates/VerifyEmailByCode.tsx` | VerifyEmailByCode, props |
| `packages/emails/templates/_base-email.ts` | featuresRepository, getFormattedRecipientTime, getNodeMailerPayload, sanitizedTo, payload, ... |
| `packages/emails/templates/account-verify-email.ts` | passwordEvent, emailSubjectKey, getNodeMailerPayload, EmailVerifyLink, AccountVerifyEmail, ... |
| `packages/emails/templates/admin-oauth-client-notification.test.ts` | key, vars, getPayload, t, TestAdminOAuthClientNotification |
| `packages/emails/templates/admin-oauth-client-notification.ts` | getNodeMailerPayload, input, constructor, getTextBody, input, ... |
| `packages/emails/templates/admin-organization-notification.ts` | OrganizationNotification, AdminOrganizationNotification, input, constructor, getNodeMailerPayload, ... |
| `packages/emails/templates/attendee-add-guests-email.ts` | AttendeeAddGuestsEmail, getNodeMailerPayload, getHtml |
| `packages/emails/templates/attendee-awaiting-payment-email.ts` | AttendeeAwaitingPaymentEmail, getNodeMailerPayload |
| `packages/emails/templates/attendee-cancelled-email.ts` | getHtml, attendee, calEvent, getNodeMailerPayload, AttendeeCancelledEmail |
| `packages/emails/templates/attendee-cancelled-seat-email.ts` | AttendeeCancelledSeatEmail, getNodeMailerPayload |
| `packages/emails/templates/attendee-daily-video-download-recording-email.ts` | getInviteeEnd, inviteeTimeFormat, t, format, getLocale, ... |
| `packages/emails/templates/attendee-daily-video-download-transcript-email.ts` | attendee, getTimezone, calEvent, getInviteeStart, attachments, ... |
| `packages/emails/templates/attendee-declined-email.ts` | getHtml, getNodeMailerPayload, AttendeeDeclinedEmail, calEvent, attendee |
| `packages/emails/templates/attendee-location-change-email.ts` | getNodeMailerPayload, AttendeeLocationChangeEmail |
| `packages/emails/templates/attendee-request-email.ts` | AttendeeRequestEmail, getNodeMailerPayload, toAddresses, calEvent, attendee, ... |
| `packages/emails/templates/attendee-rescheduled-email.ts` | calEvent, AttendeeRescheduledEmail, getNodeMailerPayload, attendee, getHtml |
| `packages/emails/templates/attendee-scheduled-email.ts` | getFormattedDate, getHtml, calEvent, t, attendee, ... |
| `packages/emails/templates/attendee-updated-email.ts` | attendee, AttendeeUpdatedEmail, getNodeMailerPayload, calEvent, getHtml |
| `packages/emails/templates/attendee-verify-email.ts` | footer, passwordEvent, verifyAccountInput, constructor, getTextBody, ... |
| `packages/emails/templates/attendee-was-requested-to-reschedule-email.ts` | constructor, toAddresses, getTextBody, AttendeeWasRequestedToRescheduleEmail, getWhen, ... |
| `packages/emails/templates/booking-redirect-notification.ts` | bookingRedirect, getNodeMailerPayload, constructor, bookingRedirect, BookingRedirectNotification |
| `packages/emails/templates/broken-integration-email.ts` | getNodeMailerPayload, getOrganizerEnd, t, constructor, format, ... |
| `packages/emails/templates/change-account-email-verify.ts` | changeEvent, constructor, getTextBody, ChangeOfEmailVerifyEmail, getNodeMailerPayload, ... |
| `packages/emails/templates/disabled-app-email.ts` | appName, getTextBody, title, t, t, ... |
| `packages/emails/templates/feedback-email.ts` | getNodeMailerPayload, FeedbackEmail, feedback, Feedback, feedback, ... |
| `packages/emails/templates/forgot-password-email.ts` | passwordEvent, ForgotPasswordEmail, getTextBody, constructor, passwordEvent, ... |
| `packages/emails/templates/monthly-digest-email.ts` | eventData, MonthlyDigestEmail, eventData, getNodeMailerPayload, constructor |
| `packages/emails/templates/no-show-fee-charged-email.ts` | NoShowFeeChargedEmail, getNodeMailerPayload |
| `packages/emails/templates/oauth-client-approved-notification.test.ts` | TestOAuthClientApprovedEmail, getPayload |
| `packages/emails/templates/oauth-client-approved-notification.ts` | OAuthClientApprovedEmail, OAuthClientApprovedNotification, getNodeMailerPayload, getTextBody, constructor, ... |
| `packages/emails/templates/oauth-client-rejected-notification.test.ts` | TestOAuthClientRejectedEmail, getPayload |
| `packages/emails/templates/oauth-client-rejected-notification.ts` | OAuthClientRejectedNotification, input, constructor, getTextBody, OAuthClientRejectedEmail, ... |
| `packages/emails/templates/org-auto-join-invite.ts` | OrgAutoJoinEmail, getNodeMailerPayload, orgAutoInviteEvent, orgAutoInviteEvent, constructor, ... |
| `packages/emails/templates/organization-admin-no-slots-email.ts` | getNodeMailerPayload, OrganizationAdminNoSlotsEmail, constructor, adminNoSlots, adminNoSlots, ... |
| `packages/emails/templates/organization-creation-email.ts` | OrganizationCreationEmail, getNodeMailerPayload, constructor, organizationCreationEvent, organizationCreationEvent |
| `packages/emails/templates/organization-email-verification.ts` | OrganizationEmailVerify, orgVerifyInput, getNodeMailerPayload, getTextBody, OrganizationEmailVerification, ... |
| `packages/emails/templates/organizer-add-attendee-email.ts` | getHtml, getNodeMailerPayload, toAddresses, OrganizerAddAttendeeEmail |
| `packages/emails/templates/organizer-add-guests-email.ts` | OrganizerAddGuestsEmail, getHtml, toAddresses, getNodeMailerPayload |
| `packages/emails/templates/organizer-attendee-cancelled-seat-email.ts` | toAddresses, getNodeMailerPayload, OrganizerCancelledEmail |
| `packages/emails/templates/organizer-cancelled-email.ts` | OrganizerCancelledEmail, toAddresses, getNodeMailerPayload, organizer, calEvent, ... |
| `packages/emails/templates/organizer-daily-video-download-recording-email.ts` | downloadLink, getOrganizerStart, calEvent, constructor, getLocale, ... |
| `packages/emails/templates/organizer-daily-video-download-transcript-email.ts` | getTimezone, transcriptDownloadLinks, OrganizerDailyVideoDownloadTranscriptEmail, getOrganizerStart, getNodeMailerPayload, ... |
| `packages/emails/templates/organizer-location-change-email.ts` | getNodeMailerPayload, toAddresses, OrganizerLocationChangeEmail |
| `packages/emails/templates/organizer-payment-refund-failed-email.ts` | getNodeMailerPayload, toAddresses |
| `packages/emails/templates/organizer-reassigned-email.ts` | getHtml, OrganizerReassignedEmail, reassigned, getNodeMailerPayload, calEvent, ... |
| `packages/emails/templates/organizer-request-email.ts` | title, OrganizerRequestEmail, getNodeMailerPayload, toAddresses, getTextBody, ... |
| `packages/emails/templates/organizer-request-reminder-email.ts` | toAddresses, getNodeMailerPayload, OrganizerRequestReminderEmail |
| `packages/emails/templates/organizer-requested-to-reschedule-email.ts` | metadata, constructor, OrganizerRequestedToRescheduleEmail, getNodeMailerPayload, metadata, ... |
| `packages/emails/templates/organizer-rescheduled-email.ts` | teamMember, attendee, OrganizerRescheduledEmail, getNodeMailerPayload, getHtml, ... |
| `packages/emails/templates/organizer-scheduled-email.ts` | constructor, teamMember, attendee, calEvent, extraInfo, ... |
| `packages/emails/templates/slug-replacement-email.ts` | slug, name, email, SlugReplacementEmail, getNodeMailerPayload, ... |
| `packages/emails/templates/team-invite-email.ts` | getNodeMailerPayload, teamInviteEvent, constructor, teamInviteEvent, TeamInviteEmail |
| `packages/features/booking-audit/lib/service/BookingAuditViewerService.ts` | userUuids, requirements, mergeDataRequirements, requirement, id, ... |
| `packages/features/bookings/lib/get-booking.ts` | BookingSelect |
| `packages/features/bookings/repositories/BookingRepository.ts` | sharedQuery, _findAllExistingBookingsForEventTypeBetween, bookingsSelect, currentBookingsAllUsersQueryThree, resultOne, ... |
| `packages/features/data-table/lib/utils.ts` | map, convertMapToFacetedValues |
| `packages/lib/getReplyToEmail.ts` | getReplyToEmail, excludeOrganizerEmail, calEvent |
| `packages/lib/getReplyToHeader.ts` | replyToEmail, additionalEmails, emailArray, excludeOrganizerEmail, calEvent, ... |
| `packages/lib/testEmails.ts` | setTestEmail, email |
| `packages/platform/atoms/booker/BookerPlatformWrapper.tsx` | data, onToggleCalendar, calendarsToLoad |
| `packages/trpc/server/routers/viewer/oAuth/submitClientForReview.handler.ts` | userId, websiteUrl, hashed, hashedSecret, submitClientForReviewHandler, ... |

## Connected Communities

- **packages/lib +191 dirs** (34 cross-edges)
- **lib/service +30 dirs** (18 cross-edges)
- **packages/lib +35 dirs** (7 cross-edges)
- **watchlist/operations +22 dirs** (7 cross-edges)
- **packages/lib +30 dirs · add** (7 cross-edges)
- **packages/lib · getRichDescriptionHTML** (4 cross-edges)
- **packages/lib +68 dirs** (4 cross-edges)
- **src/templates +18 dirs** (3 cross-edges)
- **lib/handleNewBooking +47 dirs** (2 cross-edges)
- **bookings/lib +25 dirs** (2 cross-edges)
- **web/playwright +3 dirs** (2 cross-edges)
- **features/flags +3 dirs** (1 cross-edges)
- **bookings/components +105 dirs** (1 cross-edges)
- **blocklist/components +22 dirs** (1 cross-edges)
- **users/validators +43 dirs** (1 cross-edges)
- **flags/operations +1 dirs** (1 cross-edges)
- **builders/CalendarEvent +14 dirs** (1 cross-edges)
- **emails · TeamInviteEmail** (1 cross-edges)
- **components/locations +29 dirs** (1 cross-edges)
- **emails/lib · generateIcsString** (1 cross-edges)
- **packages/lib +5 dirs · warn** (1 cross-edges)
- **giphy/api +30 dirs** (1 cross-edges)
- **server +23 dirs** (1 cross-edges)

## How to Explore

```
analyze(operation:"communities", id:"community-1048")
explore(operation:"context", task:"understand emails/templates +21 dirs", format:"gcx")
```

_`format: "gcx"` returns the [GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27% fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or the Go `github.com/gortexhq/gcx-go` package decode either._
