# Enterprise Dashboard Design System

A Vite + React + TypeScript design system for dashboard/admin portals, inspired by Stack Overflow Internal and Stacks: precise density, cool neutrals, restrained orange accents, accessible interactions, and first-class light/dark theming.

## Philosophy

| Principle | Meaning |
| --- | --- |
| Accessibility | Semantic HTML, visible focus rings, labels, ARIA where needed, keyboard-friendly overlays and menus. |
| Consistency | Tokens drive color, type, spacing, radius, shadow, motion, and elevation decisions. |
| Theming | CSS variables define light and dark aliases consumed by Tailwind utilities. |
| Composability | Small primitives underpin typed, polished base components and layouts. |
| Performance | No heavy runtime component dependency; components are headless and tree-shakeable. |
| Documentation | The showcase page and docs files double as living usage references. |

## Scripts

```bash
npm install
npm run dev
npm run typecheck
npm run lint
npm run build
npm run preview
```

## Token summary

| Token group | Examples |
| --- | --- |
| Color | Neutral 0–1000, primary orange `#F48024`, success/warning/danger/info scales, semantic aliases. |
| Typography | Inter/system sans, JetBrains Mono fallback, xs–display scale, 400–700 weights. |
| Spacing | 4px base: 0, 1, 2, 3, 4, 5, 6, 8, 10, 12, 16, 20, 24. |
| Radii | none, sm, md, lg, xl, 2xl, full. |
| Shadows | xs–xl plus focus ring shadow. |
| Motion | fast/base/slow durations and standard/emphasized/decelerate easings. |
| Z-index | dropdown, sticky, overlay, modal, popover, toast. |
| Breakpoints | sm, md, lg, xl, 2xl. |

## Primitives

Box, Stack, Inline, Grid, Container, Text, Heading, Divider, Spacer, VisuallyHidden, and Icon provide unopinionated layout and typography building blocks.

## Components

Button, IconButton, Input, Textarea, Select, Checkbox, RadioGroup, Switch, Label/FormField, Badge, Tag, Avatar, Card, Alert/Banner, Tooltip, Modal/Dialog, Drawer, Tabs, Breadcrumb, DropdownMenu/Menu, Pagination, Skeleton, Toast/Toaster, Table, Progress/Spinner, StatCard, SearchInput, and ThemeToggle.

## Design principles

Use orange only for priority actions and highlights. Keep dashboard surfaces calm, bordered, and information-dense. Prefer small radii, subtle shadows, predictable spacing, and clear hierarchy. Design every state for both light and dark themes.
