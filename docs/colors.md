# Colors

## Brand — AV Blue

The primary brand color. Used for CTAs, links, active states, and brand moments.

| Token | Value | Usage |
|-------|-------|-------|
| `brand-50`  | `#EEF2FF` | Tints, hover bg |
| `brand-100` | `#E0E7FF` | Light backgrounds |
| `brand-200` | `#C7D2FE` | Borders on light bg |
| `brand-300` | `#A5B4FC` | |
| `brand-400` | `#818CF8` | |
| `brand-500` | `#3366FF` | **Primary** — buttons, links |
| `brand-600` | `#2255EE` | Hover state |
| `brand-700` | `#1A44CC` | Active / pressed |
| `brand-800` | `#1233A0` | Dark contexts |
| `brand-900` | `#0D2575` | Darkest |

## Neutral

Full grayscale scale. Forms the backbone of text, borders, and surfaces.

| Token | Value | Usage |
|-------|-------|-------|
| `neutral-0`   | `#FFFFFF` | White |
| `neutral-50`  | `#F9FAFB` | Page background, subtle bg |
| `neutral-100` | `#F3F4F6` | Muted bg, input fill |
| `neutral-200` | `#E5E7EB` | Default borders |
| `neutral-300` | `#D1D5DB` | Disabled borders |
| `neutral-400` | `#9CA3AF` | Placeholder, tertiary text |
| `neutral-500` | `#6B7280` | Muted text |
| `neutral-600` | `#4B5563` | Secondary text |
| `neutral-700` | `#374151` | |
| `neutral-800` | `#1F2937` | |
| `neutral-900` | `#111827` | Primary text |
| `neutral-950` | `#030712` | Near-black |

## Semantic colors

Use semantic tokens in components — never use primitive tokens directly in UI.

### Text

| Token | Points to | Usage |
|-------|-----------|-------|
| `text.primary`   | `neutral-900` | Body text |
| `text.secondary` | `neutral-600` | Supporting info |
| `text.tertiary`  | `neutral-400` | Hints, placeholders |
| `text.disabled`  | `neutral-300` | Disabled state |
| `text.inverse`   | `neutral-0`   | On dark backgrounds |
| `text.brand`     | `brand-600`   | Brand moments |
| `text.link`      | `brand-500`   | Links |

### Action (buttons)

| Token | Usage |
|-------|-------|
| `action.primary` → `brand-500` | Primary button bg |
| `action.primary-hover` → `brand-600` | Primary hover |
| `action.secondary` → `neutral-100` | Secondary button |
| `action.destructive` → `error-500` | Danger actions |

### Feedback

Used in alerts, toasts, and banners.

| Variant | Background | Text | Icon |
|---------|-----------|------|------|
| Success | `success-50` | `success-700` | `success-500` |
| Warning | `warning-50` | `warning-700` | `warning-500` |
| Error   | `error-50`   | `error-700`   | `error-500`   |
| Info    | `info-50`    | `info-700`    | `info-500`    |

## Usage rules

- Always use semantic tokens in components.
- Use primitive tokens only to define semantic tokens.
- Never use `neutral-950` for regular body text — use `neutral-900`.
- Maintain WCAG AA contrast: `text.primary` on `bg.page` = 15:1.
