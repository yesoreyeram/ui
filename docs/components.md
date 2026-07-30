# Components

All components are typed, theme-aware, and use the shared focus ring.

## Primitives

| Component | Key props | Description |
| --- | --- | --- |
| Box | `as`, `className` | Polymorphic element wrapper. |
| Stack | `gap`, `align` | Vertical flex layout. |
| Inline | `gap`, `align`, `justify`, `wrap` | Horizontal flex layout. |
| Grid | `cols`, `gap` | CSS grid wrapper. |
| Container | `size` | Responsive max-width wrapper. |
| Text | `as`, `size`, `weight`, `tone`, `truncate` | Body text. |
| Heading | `level`, `size` | Semantic heading with decoupled display size. |
| Divider | `orientation` | Horizontal or vertical rule. |
| Spacer | `size`, `axis` | Tokenized whitespace. |
| VisuallyHidden | children | Screen-reader-only content. |
| Icon | `size`, `color` | Normalized SVG/icon wrapper. |

## Base components

| Component | Key props | Description |
| --- | --- | --- |
| Button | `variant`, `size`, `loading`, `iconOnly` | Primary, secondary, ghost, danger, and link actions. |
| IconButton | `label`, `icon`, `variant`, `size` | Accessible icon-only action. |
| Input | `label`, `helpText`, `error`, `leadingIcon`, `trailingIcon` | Text input with form messaging. |
| Textarea | `label`, `helpText`, `error` | Multi-line input. |
| Select | `label`, `options`, `helpText`, `error` | Styled native select. |
| Checkbox | `label`, `description` | Accessible checkbox field. |
| RadioGroup | `legend`, `name`, `options`, `value` | Grouped radio options. |
| Switch | `checked`, `onCheckedChange`, `label` | ARIA switch. |
| FormField/Label | `label`, `htmlFor`, `helpText`, `error` | Shared form structure. |
| Badge | `variant`, `tone` | Soft or solid status pill. |
| Tag | `onDismiss`, `dismissLabel` | Dismissible metadata chip. |
| Avatar | `name`, `src`, `size`, `status` | Image or initials with presence. |
| Card | `Header`, `Body`, `Footer` | Structured surface. |
| Alert/Banner | `variant`, `title`, `icon` | Inline feedback. |
| Tooltip | `content` | Hover/focus helper text. |
| Modal/Dialog | `open`, `onOpenChange`, `title`, `description`, `footer` | Escape/overlay-dismiss dialog. |
| Drawer | `open`, `onOpenChange`, `title`, `side`, `footer` | Side panel overlay. |
| Tabs | `items`, `value`, `onValueChange` | ARIA tablist. |
| Breadcrumb | `items` | Hierarchical navigation. |
| DropdownMenu/Menu | `trigger`, `items`, `label` | Lightweight menu. |
| Pagination | `page`, `totalPages`, `onPageChange` | Paged navigation. |
| Skeleton | `className` | Loading placeholder. |
| Toast/Toaster | `toasts`, `onDismiss` | Notification stack. |
| Table | `columns`, `rows`, `sortKey`, `stickyHeader`, `zebra` | Sortable data table. |
| Progress/Spinner | `value`, `label` | Loading/progress feedback. |
| StatCard | `label`, `value`, `delta`, `deltaTone` | Dashboard KPI card. |
| SearchInput | native input props | Search field with icon. |
| ThemeToggle | none | Light/dark theme control. |

## Layout components

| Component | Description |
| --- | --- |
| AppShell | Composes Sidebar, Topbar, and main content. |
| Sidebar | Collapsible sectioned navigation with brand mark. |
| Topbar | Search, notifications, avatar menu, theme toggle. |
| PageHeader | Breadcrumbs, title, subtitle, actions. |
| Section | Documentation/content grouping. |
