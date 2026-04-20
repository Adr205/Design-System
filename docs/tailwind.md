# Tailwind CSS

El AV Design System es 100% compatible con Tailwind CSS. Los tokens se mapean 1:1 a clases de Tailwind.

---

## Setup

### Tailwind v3

```bash
npm install -D tailwindcss
```

Copia `tailwind.config.js` a la raíz del proyecto:

```js
// tailwind.config.js ya incluido en el design system
module.exports = require('./path/to/AvCenter/Design/tailwind.config.js');
// — o copia el archivo directamente —
```

### Tailwind v4

```css
/* main.css */
@import "tailwindcss";
@import "./path/to/AvCenter/Design/css/tailwind-v4.css";
```

---

## Token → Clase mapping

### Colores

| Token semántico | Clase Tailwind | Valor |
|-----------------|---------------|-------|
| `color.action.primary` | `bg-brand-500` | #3366FF |
| `color.action.primary-hover` | `bg-brand-600` | #2255EE |
| `color.action.primary-active` | `bg-brand-700` | #1A44CC |
| `color.text.primary` | `text-neutral-900` | #111827 |
| `color.text.secondary` | `text-neutral-600` | #4B5563 |
| `color.text.tertiary` | `text-neutral-400` | #9CA3AF |
| `color.text.inverse` | `text-neutral-0` | #FFFFFF |
| `color.bg.page` | `bg-neutral-0` | #FFFFFF |
| `color.bg.subtle` | `bg-neutral-50` | #F9FAFB |
| `color.bg.muted` | `bg-neutral-100` | #F3F4F6 |
| `color.border.default` | `border-neutral-200` | #E5E7EB |
| `color.border.brand` | `border-brand-500` | #3366FF |

### Tipografía

| Token | Clase Tailwind |
|-------|---------------|
| `fontFamily.sans` | `font-sans` → Inter |
| `fontFamily.mono` | `font-mono` → JetBrains Mono |
| `fontSize.xs` | `text-xs` (12px) |
| `fontSize.sm` | `text-sm` (14px) |
| `fontSize.base` | `text-base` (16px) |
| `fontSize.lg` | `text-lg` (18px) |
| `fontSize.xl – 8xl` | `text-xl` … `text-8xl` |
| `fontWeight.regular` | `font-normal` |
| `fontWeight.medium` | `font-medium` |
| `fontWeight.semibold` | `font-semibold` |
| `fontWeight.bold` | `font-bold` |

### Espaciado

El sistema de espaciado de Tailwind coincide exactamente con el AV Design System (base 4px). No es necesario mapear nada.

| Token | Clase | px |
|-------|-------|----|
| `spacing.1` | `p-1`, `m-1`, `gap-1` | 4px |
| `spacing.2` | `p-2`, `m-2` | 8px |
| `spacing.4` | `p-4`, `m-4` | 16px |
| `spacing.6` | `p-6`, `m-6` | 24px |
| `spacing.8` | `p-8`, `m-8` | 32px |
| `spacing.16` | `p-16`, `m-16` | 64px |

### Efectos

| Token | Clase Tailwind |
|-------|---------------|
| `shadow-xs` | `shadow-xs` |
| `shadow-sm` | `shadow-sm` |
| `shadow-md` | `shadow-md` |
| `shadow-lg` | `shadow-lg` |
| `shadow-xl` | `shadow-xl` |
| `borderRadius.base` | `rounded` |
| `borderRadius.md` | `rounded-md` |
| `borderRadius.lg` | `rounded-lg` |
| `borderRadius.full` | `rounded-full` |

---

## Componentes de ejemplo

### Botón primario

```html
<button class="bg-brand-500 hover:bg-brand-600 active:bg-brand-700
               text-white font-medium text-sm
               px-5 py-2.5 rounded-md
               transition-colors duration-150">
  Primario
</button>
```

### Botón secundario

```html
<button class="bg-neutral-100 hover:bg-neutral-200
               text-neutral-900 font-medium text-sm
               px-5 py-2.5 rounded-md border border-neutral-200
               transition-colors duration-150">
  Secundario
</button>
```

### Card

```html
<div class="bg-white rounded-lg shadow-md border border-neutral-200 p-6">
  <h3 class="text-neutral-900 font-semibold text-xl mb-2">
    Título de la tarjeta
  </h3>
  <p class="text-neutral-600 text-base leading-relaxed">
    Descripción usando el sistema tipográfico del AV Design System.
  </p>
</div>
```

### Input

```html
<div class="flex flex-col gap-1.5">
  <label class="text-neutral-700 font-medium text-sm">
    Correo electrónico
  </label>
  <input
    type="email"
    placeholder="nombre@ejemplo.com"
    class="bg-neutral-50 border border-neutral-300 text-neutral-900
           text-sm rounded px-3 py-2.5
           focus:outline-none focus:ring-2 focus:ring-brand-500
           focus:border-brand-500 placeholder:text-neutral-400"
  />
  <p class="text-neutral-500 text-xs">Nunca compartiremos tu correo.</p>
</div>
```

### Badge de estado

```html
<!-- Success -->
<span class="bg-success-50 text-success-700 font-semibold text-xs px-2.5 py-1 rounded-full">
  Activo
</span>

<!-- Error -->
<span class="bg-error-50 text-error-700 font-semibold text-xs px-2.5 py-1 rounded-full">
  Error
</span>
```

### Alert / Feedback

```html
<div class="bg-warning-50 border border-warning-100 rounded-lg p-4 flex gap-3">
  <span class="text-warning-500">⚠</span>
  <div>
    <p class="text-warning-700 font-medium text-sm">Atención</p>
    <p class="text-warning-700 text-sm mt-0.5">Este cambio no puede deshacerse.</p>
  </div>
</div>
```

---

## Text styles con `@apply`

Define los text styles del design system como utilidades CSS:

```css
/* styles/typography.css */
@layer components {
  .text-display { @apply font-sans text-7xl font-bold leading-none tracking-tighter; }
  .text-h1      { @apply font-sans text-4xl font-bold leading-tight tracking-tight; }
  .text-h2      { @apply font-sans text-3xl font-semibold leading-tight tracking-tight; }
  .text-h3      { @apply font-sans text-2xl font-semibold leading-snug; }
  .text-h4      { @apply font-sans text-xl font-semibold leading-snug; }
  .text-body-lg { @apply font-sans text-lg font-normal leading-relaxed; }
  .text-body    { @apply font-sans text-base font-normal leading-normal; }
  .text-body-sm { @apply font-sans text-sm font-normal leading-normal; }
  .text-label   { @apply font-sans text-sm font-medium leading-normal; }
  .text-caption { @apply font-sans text-xs font-normal leading-normal; }
  .text-overline { @apply font-sans text-xs font-semibold tracking-widest uppercase; }
  .text-code    { @apply font-mono text-sm font-normal leading-relaxed; }
}
```
