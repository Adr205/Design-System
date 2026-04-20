# Effects

## Border radius

| Token | Value | Usage |
|-------|-------|-------|
| `radius-none` | 0px    | Tables, full-bleed elements |
| `radius-sm`   | 2px    | Subtle rounding, tags |
| `radius-base` | 4px    | Inputs, checkboxes, small elements |
| `radius-md`   | 6px    | Buttons (default) |
| `radius-lg`   | 8px    | Cards, dialogs |
| `radius-xl`   | 12px   | Large cards, sheets |
| `radius-2xl`  | 16px   | Drawers, large panels |
| `radius-3xl`  | 24px   | Feature cards |
| `radius-full` | 9999px | Pills, badges, avatars |

**Guideline:** Use `radius-md` for interactive elements (buttons, inputs). Use `radius-lg` for containers. Use `radius-full` for chips and avatars.

---

## Shadows

Used to communicate elevation and layer depth.

| Token | Usage |
|-------|-------|
| `shadow-xs`    | Subtle separation, hover on flat elements |
| `shadow-sm`    | Default card, input focus ring |
| `shadow-md`    | Dropdown menus, select popovers |
| `shadow-lg`    | Modals, side sheets |
| `shadow-xl`    | Dialogs, command palettes |
| `shadow-2xl`   | Full-screen overlays |
| `shadow-inner` | Inset inputs, pressed states |
| `shadow-none`  | Explicitly remove shadow |

**Elevation principle:** Only use shadows to indicate layering. Avoid using shadows purely for decoration in minimalist contexts.

---

## Transitions

| Token | Duration | Usage |
|-------|----------|-------|
| `transition-fast`   | 150ms | Hover states, color changes |
| `transition-base`   | 200ms | Default — most interactions |
| `transition-slow`   | 300ms | Panels, drawers |
| `transition-slower` | 500ms | Page transitions |

All transitions use `ease` easing by default.

---

## Z-index scale

| Token | Value | Layer |
|-------|-------|-------|
| `z-below`    | -1  | Behind everything |
| `z-base`     | 0   | Default flow |
| `z-raised`   | 10  | Slightly above (badges, indicators) |
| `z-dropdown` | 100 | Dropdowns, selects |
| `z-sticky`   | 200 | Sticky headers/footers |
| `z-overlay`  | 300 | Background overlays |
| `z-modal`    | 400 | Modals, dialogs |
| `z-toast`    | 500 | Toast notifications |
| `z-tooltip`  | 600 | Tooltips (always on top) |

---

## Border widths

| Token | Value | Usage |
|-------|-------|-------|
| `border-0` | 0px | No border |
| `border-1` | 1px | Default border |
| `border-2` | 2px | Emphasis, focus rings |
| `border-4` | 4px | Heavy accent borders |
