---
name: gortex-src-components-11-dirs
description: "Work in the src/components +11 dirs area — 347 symbols across 64 files (85% cohesion)"
---

# src/components +11 dirs

347 symbols | 64 files | 85% cohesion

## When to Use

Use this skill when working on files in:
- `apps/web/app/_trpc/trpc-provider.tsx`
- `apps/web/modules/blocklist/components/BlockedEntriesColumns.tsx`
- `apps/web/modules/blocklist/components/PendingReportsColumns.tsx`
- `apps/web/modules/shell/user-dropdown/UserDropdown.test.tsx`
- `apps/web/modules/users/components/UserTable/PlatformManagedUsersTable.tsx`
- `apps/web/modules/users/components/UserTable/UserListTable.tsx`
- `apps/web/modules/webhooks/components/CreateNewWebhookButton.tsx`
- `apps/web/modules/webhooks/components/WebhookListItem.tsx`
- `apps/web/modules/webhooks/components/WebhookVersionCTA.tsx`
- `apps/web/modules/webhooks/components/dialogs/DeleteWebhookDialog.tsx`
- `apps/web/modules/webhooks/views/webhook-form-header.tsx`
- `apps/web/modules/webhooks/views/webhooks-header.tsx`
- `apps/web/modules/webhooks/views/webhooks-view.tsx`
- `packages/coss-ui/src/components/accordion.tsx`
- `packages/coss-ui/src/components/alert-dialog.tsx`
- `packages/coss-ui/src/components/alert.tsx`
- `packages/coss-ui/src/components/autocomplete.tsx`
- `packages/coss-ui/src/components/avatar.tsx`
- `packages/coss-ui/src/components/breadcrumb.tsx`
- `packages/coss-ui/src/components/button.tsx`
- `packages/coss-ui/src/components/card.tsx`
- `packages/coss-ui/src/components/checkbox-group.tsx`
- `packages/coss-ui/src/components/checkbox.tsx`
- `packages/coss-ui/src/components/collapsible.tsx`
- `packages/coss-ui/src/components/combobox.tsx`
- `packages/coss-ui/src/components/command.tsx`
- `packages/coss-ui/src/components/dialog.tsx`
- `packages/coss-ui/src/components/empty.tsx`
- `packages/coss-ui/src/components/field.tsx`
- `packages/coss-ui/src/components/fieldset.tsx`
- `packages/coss-ui/src/components/frame.tsx`
- `packages/coss-ui/src/components/group.tsx`
- `packages/coss-ui/src/components/input-group.tsx`
- `packages/coss-ui/src/components/input.tsx`
- `packages/coss-ui/src/components/kbd.tsx`
- `packages/coss-ui/src/components/label.tsx`
- `packages/coss-ui/src/components/menu.tsx`
- `packages/coss-ui/src/components/meter.tsx`
- `packages/coss-ui/src/components/number-field.tsx`
- `packages/coss-ui/src/components/pagination.tsx`
- `packages/coss-ui/src/components/popover.tsx`
- `packages/coss-ui/src/components/preview-card.tsx`
- `packages/coss-ui/src/components/progress.tsx`
- `packages/coss-ui/src/components/radio-group.tsx`
- `packages/coss-ui/src/components/scroll-area.tsx`
- `packages/coss-ui/src/components/select.tsx`
- `packages/coss-ui/src/components/separator.tsx`
- `packages/coss-ui/src/components/sheet.tsx`
- `packages/coss-ui/src/components/sidebar.tsx`
- `packages/coss-ui/src/components/slider.tsx`
- `packages/coss-ui/src/components/spinner.tsx`
- `packages/coss-ui/src/components/table.tsx`
- `packages/coss-ui/src/components/tabs.tsx`
- `packages/coss-ui/src/components/textarea.tsx`
- `packages/coss-ui/src/components/toast.tsx`
- `packages/coss-ui/src/components/toggle-group.tsx`
- `packages/coss-ui/src/components/toggle.tsx`
- `packages/coss-ui/src/components/toolbar.tsx`
- `packages/coss-ui/src/components/tooltip.tsx`
- `packages/coss-ui/src/lib/utils.ts`
- `packages/coss-ui/src/shared/app-header.tsx`
- `packages/coss-ui/src/shared/list-item.tsx`
- `packages/features/bookings/hooks/useBookerUrl.ts`
- `packages/features/webhooks/lib/constants.ts`

## Key Files

| File | Symbols |
|------|---------|
| `apps/web/app/_trpc/trpc-provider.tsx` | Props |
| `apps/web/modules/blocklist/components/BlockedEntriesColumns.tsx` | header, cell |
| `apps/web/modules/blocklist/components/PendingReportsColumns.tsx` | cell, header |
| `apps/web/modules/shell/user-dropdown/UserDropdown.test.tsx` | Menu, MenuPopup |
| `apps/web/modules/users/components/UserTable/PlatformManagedUsersTable.tsx` | cols.cell, cols.header |
| `apps/web/modules/users/components/UserTable/UserListTable.tsx` | cols.cell, cols.header |
| `apps/web/modules/webhooks/components/CreateNewWebhookButton.tsx` | handleSelect, option, handleSelect, options, query, ... |
| `apps/web/modules/webhooks/components/WebhookListItem.tsx` | WebhookListItem, setActive, active, props, utils, ... |
| `apps/web/modules/webhooks/components/WebhookVersionCTA.tsx` | t, selectedVersionItem, version, WebhookVersionCTA |
| `apps/web/modules/webhooks/components/dialogs/DeleteWebhookDialog.tsx` | t, DeleteWebhookDialog |
| `apps/web/modules/webhooks/views/webhook-form-header.tsx` | t, WebhookFormHeader |
| `apps/web/modules/webhooks/views/webhooks-header.tsx` | t, WebhooksHeader |
| `apps/web/modules/webhooks/views/webhooks-view.tsx` | router, t, WebhooksView, WebhooksList, webhookGroups, ... |
| `packages/coss-ui/src/components/accordion.tsx` | AccordionItem, AccordionPanel, props, AccordionTrigger, Accordion |
| `packages/coss-ui/src/components/alert-dialog.tsx` | AlertDialogTitle, props, props, AlertDialogDescription, AlertDialogFooter, ... |
| `packages/coss-ui/src/components/alert.tsx` | AlertDescription, AlertTitle, AlertAction |
| `packages/coss-ui/src/components/autocomplete.tsx` | AutocompleteGroupLabel, AutocompleteEmpty, AutocompletePopup, AutocompleteSeparator, AutocompleteInput, ... |
| `packages/coss-ui/src/components/avatar.tsx` | AvatarFallback, Avatar, AvatarImage |
| `packages/coss-ui/src/components/breadcrumb.tsx` | defaultProps, BreadcrumbLink, BreadcrumbItem, BreadcrumbSeparator, BreadcrumbList, ... |
| `packages/coss-ui/src/components/button.tsx` | buttonVariants |
| `packages/coss-ui/src/components/card.tsx` | CardFrameHeader, defaultProps, CardTitle, defaultProps, defaultProps, ... |
| `packages/coss-ui/src/components/checkbox-group.tsx` | CheckboxGroup |
| `packages/coss-ui/src/components/checkbox.tsx` | Checkbox |
| `packages/coss-ui/src/components/collapsible.tsx` | CollapsiblePanel, CollapsibleTrigger |
| `packages/coss-ui/src/components/combobox.tsx` | ComboboxStatus, ComboboxItem, props, ComboboxList, sizeValue, ... |
| `packages/coss-ui/src/components/command.tsx` | props, CommandInput, CommandDialogPopup, CommandDialogBackdrop, CommandSeparator, ... |
| `packages/coss-ui/src/components/dialog.tsx` | DialogFooter, DialogPopup, DialogTitle, DialogViewport, DialogDescription, ... |
| `packages/coss-ui/src/components/empty.tsx` | EmptyMedia, EmptyDescription, Empty, emptyMediaVariants, EmptyContent, ... |
| `packages/coss-ui/src/components/field.tsx` | FieldLabel, FieldDescription, FieldError, Field, FieldItem |
| `packages/coss-ui/src/components/fieldset.tsx` | FieldsetLegend, Fieldset |
| `packages/coss-ui/src/components/frame.tsx` | FrameHeader, FrameDescription, FrameTitle, Frame, FramePanel, ... |
| `packages/coss-ui/src/components/group.tsx` | GroupText, defaultProps, groupVariants, Group, GroupSeparator |
| `packages/coss-ui/src/components/input-group.tsx` | InputGroupText, InputGroupTextarea, InputGroup |
| `packages/coss-ui/src/components/input.tsx` | InputProps, Input, inputClassName |
| `packages/coss-ui/src/components/kbd.tsx` | KbdGroup, Kbd |
| `packages/coss-ui/src/components/label.tsx` | defaultProps, Label |
| `packages/coss-ui/src/components/menu.tsx` | MenuItem, props, MenuRadioItem, MenuGroupLabel, MenuGroup, ... |
| `packages/coss-ui/src/components/meter.tsx` | MeterTrack, MeterIndicator, MeterLabel, MeterValue, Meter |
| `packages/coss-ui/src/components/number-field.tsx` | CursorGrowIcon, context, props, NumberFieldIncrement, NumberFieldScrubArea, ... |
| `packages/coss-ui/src/components/pagination.tsx` | PaginationLink, defaultProps, Pagination, PaginationPrevious, PaginationEllipsis, ... |
| `packages/coss-ui/src/components/popover.tsx` | PopoverDescription, PopoverTitle, PopoverPopup |
| `packages/coss-ui/src/components/preview-card.tsx` | PreviewCardPopup |
| `packages/coss-ui/src/components/progress.tsx` | ProgressLabel, Progress, ProgressIndicator, ProgressTrack, ProgressValue |
| `packages/coss-ui/src/components/radio-group.tsx` | Radio, RadioGroup |
| `packages/coss-ui/src/components/scroll-area.tsx` | ScrollBar, ScrollArea |
| `packages/coss-ui/src/components/select.tsx` | SelectValue, props, defaultProps, SelectGroupLabel, SelectSeparator, ... |
| `packages/coss-ui/src/components/separator.tsx` | Separator |
| `packages/coss-ui/src/components/sheet.tsx` | SheetViewport, SheetFooter, SheetPopup, SheetTitle, SheetBackdrop, ... |
| `packages/coss-ui/src/components/sidebar.tsx` | SidebarFooter, SidebarMenuSubButton, SidebarTrigger, SidebarMenu, SidebarRail, ... |
| `packages/coss-ui/src/components/slider.tsx` | SliderValue |
| `packages/coss-ui/src/components/spinner.tsx` | Spinner |
| `packages/coss-ui/src/components/table.tsx` | TableHeader, Table, TableFooter, TableCaption |
| `packages/coss-ui/src/components/tabs.tsx` | TabsTab, TabsList, Tabs, TabsPanel |
| `packages/coss-ui/src/components/textarea.tsx` | Textarea |
| `packages/coss-ui/src/components/toast.tsx` | toasts, Toasts, ToastPosition, AnchoredToasts, isTop, ... |
| `packages/coss-ui/src/components/toggle-group.tsx` | ToggleGroupSeparator, ToggleGroup |
| `packages/coss-ui/src/components/toggle.tsx` | toggleVariants, Toggle |
| `packages/coss-ui/src/components/toolbar.tsx` | ToolbarButton, ToolbarSeparator, Toolbar, ToolbarLink, ToolbarInput, ... |
| `packages/coss-ui/src/components/tooltip.tsx` | TooltipPopup, TooltipTrigger, props |
| `packages/coss-ui/src/lib/utils.ts` | inputs, cn |
| `packages/coss-ui/src/shared/app-header.tsx` | AppHeaderActions, AppHeader, AppHeaderContent, AppHeaderDescription |
| `packages/coss-ui/src/shared/list-item.tsx` | ListItemContent, ListItemActions, ListItemDescription, ListItemTitle, ListItemTitleLink, ... |
| `packages/features/bookings/hooks/useBookerUrl.ts` | useBookerUrl |
| `packages/features/webhooks/lib/constants.ts` | getWebhookVersionLabel, version, version, getWebhookVersionDocsUrl |

## Connected Communities

- **packages/lib +191 dirs** (10 cross-edges)
- **bookings/components +105 dirs** (7 cross-edges)
- **src/components +13 dirs** (3 cross-edges)
- **packages/lib +68 dirs** (3 cross-edges)
- **users/validators +43 dirs** (2 cross-edges)
- **packages/lib +33 dirs** (2 cross-edges)
- **booking/actions +7 dirs** (1 cross-edges)
- **server +23 dirs** (1 cross-edges)
- **lib/service +30 dirs** (1 cross-edges)

## How to Explore

```
analyze(operation:"communities", id:"community-1027")
explore(operation:"context", task:"understand src/components +11 dirs", format:"gcx")
```

_`format: "gcx"` returns the [GCX1 compact wire format](../../docs/wire-format.md) — round-trippable, ~27% fewer tokens than JSON. Drop it for JSON output; agents using `@gortex/wire` or the Go `github.com/gortexhq/gcx-go` package decode either._
