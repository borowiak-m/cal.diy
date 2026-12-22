---
name: gortex-lib-service-30-dirs
description: "Work in the lib/service +30 dirs area — 341 symbols across 41 files (66% cohesion)"
---

# lib/service +30 dirs

341 symbols | 41 files | 66% cohesion

## When to Use

Use this skill when working on files in:
- ``
- `apps/web/app/api/cron/calendar-subscriptions-cleanup/__tests__/route.test.ts`
- `apps/web/app/api/cron/calendar-subscriptions/__tests__/route.test.ts`
- `apps/web/app/api/link/__tests__/route.test.ts`
- `apps/web/app/api/verify-booking-token/__tests__/route.test.ts`
- `apps/web/app/api/webhooks/calendar-subscription/[provider]/__tests__/route.test.ts`
- `apps/web/app/notFoundClient.tsx`
- `apps/web/components/getting-started/steps-views/UserSettings.tsx`
- `apps/web/components/phone-input/PhoneInput.tsx`
- `apps/web/modules/auth/verify-view.tsx`
- `apps/web/modules/booking-audit/components/BookingHistory.tsx`
- `apps/web/modules/bookings/components/BookingList.tsx`
- `apps/web/modules/onboarding/components/RoleSelector.tsx`
- `apps/web/modules/onboarding/components/onboarding-invite-browser-view.tsx`
- `apps/web/modules/onboarding/store/onboarding-store.ts`
- `packages/app-store/_utils/getAppCategoryTitle.ts`
- `packages/app-store/salesforce/lib/CrmService.ts`
- `packages/emails/src/templates/OrgAutoInviteEmail.tsx`
- `packages/features/bookings/Booker/store.ts`
- `packages/features/bookings/lib/getBookingResponsesSchema.ts`
- `packages/features/data-table/lib/utils.ts`
- `packages/features/di/watchlist/containers/SpamCheckService.container.ts`
- `packages/features/di/watchlist/containers/watchlist.ts`
- `packages/features/membership/repositories/MembershipRepository.ts`
- `packages/features/users/repositories/UserRepository.ts`
- `packages/features/watchlist/lib/dto/mappers.ts`
- `packages/features/watchlist/lib/facade/WatchlistFeature.ts`
- `packages/features/watchlist/lib/interface/IBlockingService.ts`
- `packages/features/watchlist/lib/interface/IWatchlistRepositories.ts`
- `packages/features/watchlist/lib/interface/IWatchlistService.ts`
- `packages/features/watchlist/lib/service/AdminWatchlistOperationsService.ts`
- `packages/features/watchlist/lib/service/GlobalBlockingService.ts`
- `packages/features/watchlist/lib/service/OrganizationBlockingService.ts`
- `packages/features/watchlist/lib/service/OrganizationWatchlistQueryService.ts`
- `packages/features/watchlist/lib/service/SpamCheckService.ts`
- `packages/features/watchlist/lib/service/WatchlistAuditService.ts`
- `packages/features/watchlist/lib/service/WatchlistService.ts`
- `packages/features/watchlist/lib/types.ts`
- `packages/features/watchlist/lib/utils/normalization.ts`
- `packages/ui/components/editor/plugins/AddVariablesDropdown.tsx`
- `scripts/seed-utils.ts`

## Key Files

| File | Symbols |
|------|---------|
| `` | toLowerCase |
| `apps/web/app/api/cron/calendar-subscriptions-cleanup/__tests__/route.test.ts` | key, value, set, key, key, ... |
| `apps/web/app/api/cron/calendar-subscriptions/__tests__/route.test.ts` | key, get, key, has, value, ... |
| `apps/web/app/api/link/__tests__/route.test.ts` | name, headers.get |
| `apps/web/app/api/verify-booking-token/__tests__/route.test.ts` | headers.get, name |
| `apps/web/app/api/webhooks/calendar-subscription/[provider]/__tests__/route.test.ts` | key, key, key, set, has, ... |
| `apps/web/app/notFoundClient.tsx` | isSubpage, t, pathname, links, url, ... |
| `apps/web/components/getting-started/steps-views/UserSettings.tsx` | onSubmit, errors, nextStep, handleSubmit, register, ... |
| `apps/web/components/phone-input/PhoneInput.tsx` | refactorMeWithoutEffect, data, navCountry |
| `apps/web/modules/auth/verify-view.tsx` | sendVerificationLogin, t, email, username |
| `apps/web/modules/booking-audit/components/BookingHistory.tsx` | useBookingLogsFilters, actorOptions, t, translatedTitle, doesMatchActionDisplayTitle, ... |
| `apps/web/modules/bookings/components/BookingList.tsx` | BookingList, t |
| `apps/web/modules/onboarding/components/RoleSelector.tsx` | RoleSelectorProps |
| `apps/web/modules/onboarding/components/onboarding-invite-browser-view.tsx` | displayName, allInvites, isMigrated, rawInviterName, i, ... |
| `apps/web/modules/onboarding/store/onboarding-store.ts` | OrganizationBrand, TeamBrand, isOversizedImage, OnboardingState, persistedState, ... |
| `packages/app-store/_utils/getAppCategoryTitle.ts` | variant, returnLowerCase, title, getAppCategoryTitle |
| `packages/app-store/salesforce/lib/CrmService.ts` | records, log, validRules, applyFieldRules |
| `packages/emails/src/templates/OrgAutoInviteEmail.tsx` | OrgAutoInviteEmail, props |
| `packages/features/bookings/Booker/store.ts` | CountryCode |
| `packages/features/bookings/lib/getBookingResponsesSchema.ts` | bookerEmail, doesEmailMatchEntry, domain, bookerEmailLower, entry |
| `packages/features/data-table/lib/utils.ts` | cellValue, textFilter, filterValue |
| `packages/features/di/watchlist/containers/SpamCheckService.container.ts` | getSpamCheckService, globalBlockingService, organizationBlockingService |
| `packages/features/di/watchlist/containers/watchlist.ts` | getOrganizationBlockingService, getGlobalBlockingService |
| `packages/features/membership/repositories/MembershipRepository.ts` | membership, user, hasAcceptedMembershipByEmail |
| `packages/features/users/repositories/UserRepository.ts` | findByEmail, user |
| `packages/features/watchlist/lib/dto/mappers.ts` | type, value, sanitizeWatchlistValue |
| `packages/features/watchlist/lib/facade/WatchlistFeature.ts` | WatchlistFeature, container, watchlistLogger, orgRepo, auditRepo, ... |
| `packages/features/watchlist/lib/interface/IBlockingService.ts` | BlockingResult, IBlockingService, BulkBlockingResult |
| `packages/features/watchlist/lib/interface/IWatchlistRepositories.ts` | findBlockingEntriesForEmailsAndDomains |
| `packages/features/watchlist/lib/interface/IWatchlistService.ts` | IWatchlistService, createEntry, deleteEntry, listAllSystemEntries, updateEntry, ... |
| `packages/features/watchlist/lib/service/AdminWatchlistOperationsService.ts` | Deps |
| `packages/features/watchlist/lib/service/GlobalBlockingService.ts` | entry, blockingEntries, domain, blocked, areBlocked, ... |
| `packages/features/watchlist/lib/service/OrganizationBlockingService.ts` | pattern, isDomainBlocked, OrganizationBlockingService, blockingEntries, organizationId, ... |
| `packages/features/watchlist/lib/service/OrganizationWatchlistQueryService.ts` | deps, constructor |
| `packages/features/watchlist/lib/service/SpamCheckService.ts` | startCheck, globalBlockingService, waitForCheck, orgResult, constructor, ... |
| `packages/features/watchlist/lib/service/WatchlistAuditService.ts` | constructor, WatchlistAuditService, filters, id, getAuditHistory, ... |
| `packages/features/watchlist/lib/service/WatchlistService.ts` | orgId, constructor, isGlobal, getEntry, data, ... |
| `packages/features/watchlist/lib/types.ts` | UpdateWatchlistEntryData, CreateWatchlistInput, UpdateWatchlistInput, CreateWatchlistEntryData |
| `packages/features/watchlist/lib/utils/normalization.ts` | baseDomain, domainMatchesWatchlistEntry, extractDomainFromEmail, watchlistValue, getWildcardPatternsForDomain, ... |
| `packages/ui/components/editor/plugins/AddVariablesDropdown.tsx` | handleOnOpen, isMobile, IAddVariablesDropdown, dropdownContainerRef, open, ... |
| `scripts/seed-utils.ts` | shuffledOptions, member, mockAttributes, option, existingAttributes, ... |

## Connected Communities

- **packages/lib +191 dirs** (23 cross-edges)
- **users/validators +43 dirs** (15 cross-edges)
- **packages/lib +33 dirs** (11 cross-edges)
- **watchlist/operations +22 dirs** (8 cross-edges)
- **packages/lib +68 dirs** (8 cross-edges)
- **server +23 dirs** (6 cross-edges)
- **bookings/components +105 dirs** (6 cross-edges)
- **packages/lib +30 dirs · add** (5 cross-edges)
- **packages/lib +35 dirs** (5 cross-edges)
- **src/templates +18 dirs** (4 cross-edges)
- **builders/CalendarEvent +14 dirs** (4 cross-edges)
- **emails/templates +21 dirs** (3 cross-edges)
- **atoms/hooks +32 dirs** (3 cross-edges)
- **embed-core/src +23 dirs** (3 cross-edges)
- **_utils/oauth +18 dirs** (3 cross-edges)
- **components/dialog +48 dirs** (2 cross-edges)
- **bookings/components +42 dirs** (2 cross-edges)
- **tabs/advanced +144 dirs** (2 cross-edges)
- **. +39 dirs** (1 cross-edges)
- **packages/lib +30 dirs · safeStringify** (1 cross-edges)
- **modules/onboarding · OnboardingView** (1 cross-edges)
- **editor/plugins · handleKeyDown** (1 cross-edges)
- **components/locations +29 dirs** (1 cross-edges)

## How to Explore

```
analyze(operation:"communities", id:"community-737")
explore(operation:"context", task:"understand lib/service +30 dirs", format:"gcx")
```

_`format: "gcx"` returns the [GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27% fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or the Go `github.com/gortexhq/gcx-go` package decode either._
