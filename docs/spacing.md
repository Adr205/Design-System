# Spacing & Layout

## Base unit

**4px** is the base unit. All spacing values are multiples of 4px.

## Scale

| Token | px | rem | Common usage |
|-------|----|-----|--------------|
| `space-0`   | 0px   | 0      | |
| `space-px`  | 1px   | —      | Fine borders |
| `space-0-5` | 2px   | 0.125  | Micro gaps |
| `space-1`   | 4px   | 0.25   | Icon gaps, tiny padding |
| `space-1-5` | 6px   | 0.375  | |
| `space-2`   | 8px   | 0.5    | Inline spacing, badge padding |
| `space-2-5` | 10px  | 0.625  | |
| `space-3`   | 12px  | 0.75   | |
| `space-4`   | 16px  | 1      | **Default padding** — inputs, cells |
| `space-5`   | 20px  | 1.25   | |
| `space-6`   | 24px  | 1.5    | Card padding, section gaps |
| `space-8`   | 32px  | 2      | Section separation |
| `space-10`  | 40px  | 2.5    | |
| `space-12`  | 48px  | 3      | Large component padding |
| `space-16`  | 64px  | 4      | Section top/bottom |
| `space-20`  | 80px  | 5      | |
| `space-24`  | 96px  | 6      | Page sections |
| `space-32`  | 128px | 8      | Large sections |
| `space-40`  | 160px | 10     | Hero padding |
| `space-48`  | 192px | 12     | |
| `space-64`  | 256px | 16     | Max-width gutters |

## Layout grid

| Context | Columns | Gutter | Margin |
|---------|---------|--------|--------|
| Mobile (< 768px) | 4 | 16px | 16px |
| Tablet (768–1024px) | 8 | 24px | 32px |
| Desktop (1024–1440px) | 12 | 24px | 48px |
| Wide (> 1440px) | 12 | 32px | auto |

**Max content width:** 1280px (`space-64` × 5)

## Component spacing patterns

| Pattern | Spacing |
|---------|---------|
| Button padding (sm) | `space-2` × `space-3` |
| Button padding (md) | `space-2-5` × `space-4` |
| Button padding (lg) | `space-3` × `space-6` |
| Input padding | `space-2-5` × `space-3` |
| Card padding (sm) | `space-4` |
| Card padding (md) | `space-6` |
| Card padding (lg) | `space-8` |
| Stack gap (tight) | `space-2` |
| Stack gap (default) | `space-4` |
| Stack gap (loose) | `space-6` |

## Usage rules

- Prefer tokens over raw values. `var(--space-4)` not `16px`.
- Use consistent multiples: 4, 8, 16, 24, 32, 48, 64.
- Never use odd spacing values (e.g., 5px, 11px) unless compensating for borders.
- Internal component spacing: use smaller tokens (1–6).
- Between components / sections: use larger tokens (8–32).
