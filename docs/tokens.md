# Tokens

Tokens live in `src/tokens/*.ts` and are mirrored as CSS variables in `src/styles/globals.css`.

## Colors

| Token | Purpose |
| --- | --- |
| `neutral` | Full 0–1000 cool gray scale for backgrounds, borders, and text. |
| `primary` | Stack Overflow orange scale, centered on `#F48024`. |
| `success`, `warning`, `danger`, `info` | Semantic scales for status and feedback. |
| `--color-bg` | App background. |
| `--color-surface`, `--color-surface-raised`, `--color-surface-subtle` | Card, overlay, and quiet surface fills. |
| `--color-border`, `--color-border-strong` | Default and emphasized dividers. |
| `--color-text`, `--color-text-muted`, `--color-text-subtle` | Foreground hierarchy. |
| `--color-primary`, `--color-primary-hover`, `--color-focus-ring` | Actions and focus. |

## Typography

| Token | Values |
| --- | --- |
| `--font-sans` | Inter, system UI fallback. |
| `--font-mono` | JetBrains Mono, ui-monospace fallback. |
| Sizes | xs, sm, base, md, lg, xl, 2xl, 3xl, 4xl, 5xl, display. |
| Weights | 400, 500, 600, 700. |
| Line heights | tight, snug, normal, relaxed. |
| Letter spacing | tight, normal, wide. |

## Layout and behavior

| Group | Values |
| --- | --- |
| Spacing | 4px scale: 0–24. |
| Radii | none, sm 4px, md 6px, lg 8px, xl 12px, 2xl 16px, full. |
| Shadows | xs, sm, md, lg, xl, focus. |
| Motion | 120ms, 180ms, 240ms with ergonomic cubic-bezier easings. |
| Z-index | dropdown, sticky, overlay, modal, popover, toast. |
| Breakpoints | sm 640, md 768, lg 1024, xl 1280, 2xl 1536. |

## Theming

Light tokens are defined on `:root`; dark aliases are defined on `[data-theme='dark']`. `ThemeToggle` updates `document.documentElement.dataset.theme` and persists the choice in local storage.
