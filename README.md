# AV Design System

Design system personal y profesional de **Adrián Villa / AvCenter**.
Cubre web, apps, branding, presentaciones y marketing.

---

## Principios de diseño

1. **Claridad sobre ornamento** — Cada elemento tiene una función. Si no comunica, no existe.
2. **Jerarquía intencional** — El ojo del usuario sigue un camino claro sin esfuerzo.
3. **Consistencia sistemática** — Los tokens se usan siempre; los valores raw, nunca.
4. **Escala con propósito** — El espaciado y la tipografía siguen una escala matemática.

---

## Estructura del repositorio

```
Design/
├── tokens/
│   ├── primitive/          # Valores base (colores, tipo, espacio)
│   │   ├── colors.json
│   │   ├── typography.json
│   │   ├── spacing.json
│   │   └── effects.json
│   └── semantic/           # Tokens por propósito (texto, fondo, acción)
│       ├── colors.json
│       └── typography.json
├── css/
│   └── tokens.css          # CSS custom properties listas para usar
└── docs/
    ├── colors.md
    ├── typography.md
    ├── spacing.md
    └── effects.md
```

---

## Uso rápido

### En código (CSS)

```html
<link rel="stylesheet" href="css/tokens.css">
```

```css
.button-primary {
  background: var(--color-action-primary);
  color: var(--color-action-primary-text);
  padding: var(--space-2-5) var(--space-5);
  border-radius: var(--radius-md);
  font-family: var(--font-sans);
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  transition: background var(--transition-fast);
}

.button-primary:hover {
  background: var(--color-action-primary-hover);
}
```

### En Figma

1. Instala el plugin **Tokens Studio for Figma** (antes Figma Tokens).
2. Conecta los archivos en `tokens/primitive/` y `tokens/semantic/`.
3. Aplica el set `primitive` como base y `semantic` como alias.
4. Los estilos se sincronizan automáticamente.

---

## Brand

| Elemento | Valor |
|----------|-------|
| Color primario | `#3366FF` (AV Blue) |
| Font principal | Inter |
| Font código | JetBrains Mono |
| Estilo | Minimalista / Clean |

---

## Tokens en detalle

| Doc | Contenido |
|-----|-----------|
| [Colors](docs/colors.md) | Paleta de marca, neutrales, semánticos |
| [Typography](docs/typography.md) | Escala tipográfica, familias, line-height |
| [Spacing](docs/spacing.md) | Escala de espaciado, grid, patrones de componentes |
| [Effects](docs/effects.md) | Sombras, radios, z-index, transiciones |

---

## Compatibilidad

| Herramienta | Soporte |
|-------------|---------|
| Figma (Tokens Studio) | ✓ JSON nativo |
| CSS / Vanilla | ✓ `css/tokens.css` |
| Tailwind CSS | ✓ Mapear tokens en `tailwind.config.js` |
| Style Dictionary | ✓ Estructura compatible |
| Claude Design | ✓ Referenciar este README como contexto |
