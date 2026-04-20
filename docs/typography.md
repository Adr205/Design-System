# Typography

## Font families

| Token | Stack | Usage |
|-------|-------|-------|
| `font.sans` | Inter, system-ui, sans-serif | All UI, headings, body |
| `font.mono` | JetBrains Mono, Fira Code | Code, technical content |

**Getting Inter:** [fonts.google.com/specimen/Inter](https://fonts.google.com/specimen/Inter) — load weights 400, 500, 600, 700, 800.

---

## Type scale

### Display — large impact moments

| Style | Size | Weight | Tracking | Usage |
|-------|------|--------|----------|-------|
| `display-xl` | 96px | 800 | -0.05em | Hero, cover pages |
| `display-lg` | 72px | 700 | -0.05em | Section heroes |
| `display-md` | 60px | 700 | -0.05em | Landing titles |
| `display-sm` | 48px | 700 | -0.025em | Subsection titles |

### Headings

| Style | Size | Weight | Usage |
|-------|------|--------|-------|
| `h1` | 36px / 700 | Bold | Page titles |
| `h2` | 30px / 600 | Semibold | Section headers |
| `h3` | 24px / 600 | Semibold | Card headers, sub-sections |
| `h4` | 20px / 600 | Semibold | Minor headings |

### Body

| Style | Size | Weight | Usage |
|-------|------|--------|-------|
| `body-lg` | 18px / 400 | Regular | Intro paragraphs |
| `body`    | 16px / 400 | Regular | Default body |
| `body-sm` | 14px / 400 | Regular | Small body, UI text |

### UI & metadata

| Style | Size / Weight | Usage |
|-------|--------------|-------|
| `label`   | 14px / 500 | Form labels, button text |
| `caption` | 12px / 400 | Helper text, timestamps |
| `overline`| 12px / 600, widest tracking | Section labels (uppercase) |
| `code`    | 14px / 400, mono | Inline code |

---

## Line height

| Token | Value | Best for |
|-------|-------|----------|
| `none`    | 1.0   | Display type, single-line elements |
| `tight`   | 1.2   | Headings |
| `snug`    | 1.375 | Subheadings |
| `normal`  | 1.5   | Body text (default) |
| `relaxed` | 1.625 | Long-form reading |

---

## Usage rules

- Set `font-size: 16px` on `<html>` so `rem` values map correctly.
- Use `display-*` styles sparingly — one per view.
- Never use more than 3 font sizes in a single component.
- Headings: always `tight` or `snug` line height.
- Body: always `normal` or `relaxed` line height.
- Max line length (measure): 60–75 characters for body text.
- `overline` should always be uppercase (`text-transform: uppercase`).
