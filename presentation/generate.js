/* ===================================================
   AV Design System — Presentation Generator
   Run: node generate.js
   Output: AV-Design-System.pptx
   =================================================== */

"use strict";
const pptxgen = require("pptxgenjs");

const pres = new pptxgen();
pres.layout  = "LAYOUT_16x9";   // 10" × 5.625"
pres.title   = "AV Design System";
pres.author  = "Adrián Villa";

// ─── Design tokens (from AV Design System) ────────────

const C = {
  brand50:  "EEF2FF", brand100: "E0E7FF", brand200: "C7D2FE",
  brand300: "A5B4FC", brand400: "818CF8", brand500: "3366FF",
  brand600: "2255EE", brand700: "1A44CC", brand800: "1233A0", brand900: "0D2575",
  n0:   "FFFFFF", n50:  "F9FAFB", n100: "F3F4F6",
  n200: "E5E7EB", n300: "D1D5DB", n400: "9CA3AF",
  n500: "6B7280", n600: "4B5563", n700: "374151",
  n800: "1F2937", n900: "111827", n950: "030712",
  success: "10B981", warning: "F59E0B", error: "EF4444", info: "3B82F6",
};

const F = "Inter";
const TOTAL = 13;

// ─── Helpers ──────────────────────────────────────────

function footer(s, num) {
  s.addShape(pres.shapes.RECTANGLE, {
    x: 0, y: 5.575, w: 10, h: 0.04,
    fill: { color: C.n200 }, line: { color: C.n200 },
  });
  s.addText(`${String(num).padStart(2, "0")} · ${TOTAL}`, {
    x: 8.8, y: 5.39, w: 0.95, h: 0.2,
    fontFace: F, fontSize: 8, color: C.n400,
    align: "right", valign: "middle", margin: 0,
  });
}

function footerDark(s, num) {
  s.addShape(pres.shapes.RECTANGLE, {
    x: 0, y: 5.575, w: 10, h: 0.04,
    fill: { color: "1A2540" }, line: { color: "1A2540" },
  });
  s.addText(`${String(num).padStart(2, "0")} · ${TOTAL}`, {
    x: 8.8, y: 5.39, w: 0.95, h: 0.2,
    fontFace: F, fontSize: 8, color: C.n700,
    align: "right", valign: "middle", margin: 0,
  });
}

function overline(s, text, dark) {
  s.addText(text.toUpperCase(), {
    x: 0.55, y: 0.5, w: 6, h: 0.22,
    fontFace: F, fontSize: 8.5, bold: true,
    color: dark ? C.brand300 : C.brand500,
    charSpacing: 3, align: "left", valign: "middle", margin: 0,
  });
}

function heading(s, text, color) {
  s.addText(text, {
    x: 0.55, y: 0.78, w: 8.9, h: 0.72,
    fontFace: F, fontSize: 32, bold: true,
    color: color || C.n900,
    align: "left", valign: "top", margin: 0,
  });
}

// ────────────────────────────────────────────────────────
// SLIDE 1 — COVER
// ────────────────────────────────────────────────────────
{
  const s = pres.addSlide();
  s.background = { color: C.n900 };

  // Decorative watermark "AV"
  s.addText("AV", {
    x: -0.4, y: -0.3, w: 6.5, h: 6.2,
    fontFace: F, fontSize: 280, bold: true,
    color: "141E2E", align: "left", valign: "middle", margin: 0,
  });

  // Vertical separator
  s.addShape(pres.shapes.RECTANGLE, {
    x: 5.55, y: 0.9, w: 0.055, h: 3.7,
    fill: { color: C.brand500 }, line: { color: C.brand500 },
  });

  // Title
  s.addText("AV Design System", {
    x: 5.8, y: 1.15, w: 3.95, h: 1.1,
    fontFace: F, fontSize: 36, bold: true,
    color: C.n0, align: "left", valign: "top", margin: 0,
  });

  // Subtitle
  s.addText("Sistema de diseño personal y profesional\npara web, apps, branding y marketing.", {
    x: 5.8, y: 2.4, w: 3.85, h: 0.9,
    fontFace: F, fontSize: 13, color: C.n400,
    align: "left", valign: "top", margin: 0,
  });

  // Tag
  s.addShape(pres.shapes.RECTANGLE, {
    x: 5.8, y: 3.55, w: 2.1, h: 0.3,
    fill: { color: "0E1729" }, line: { color: C.brand700 },
  });
  s.addText("AvCenter  ·  2025", {
    x: 5.8, y: 3.55, w: 2.1, h: 0.3,
    fontFace: F, fontSize: 9, color: C.brand300,
    align: "center", valign: "middle", margin: 0,
  });

  // Bottom bar
  s.addShape(pres.shapes.RECTANGLE, {
    x: 0, y: 5.345, w: 10, h: 0.28,
    fill: { color: C.brand500 }, line: { color: C.brand500 },
  });
  s.addText("adrianvilla.com", {
    x: 0.4, y: 5.345, w: 3, h: 0.28,
    fontFace: F, fontSize: 9, color: C.n0,
    align: "left", valign: "middle", margin: 0,
  });
  s.addText("Design System — v1.0", {
    x: 6.3, y: 5.345, w: 3.5, h: 0.28,
    fontFace: F, fontSize: 9, color: "BDD4FF",
    align: "right", valign: "middle", margin: 0,
  });
}

// ────────────────────────────────────────────────────────
// SLIDE 2 — AGENDA
// ────────────────────────────────────────────────────────
{
  const s = pres.addSlide();
  s.background = { color: C.n0 };
  overline(s, "Contenido");
  heading(s, "Lo que veremos");
  footer(s, 2);

  const items = [
    { num: "01", label: "Principios",  desc: "Los fundamentos que guían cada decisión de diseño" },
    { num: "02", label: "Colores",     desc: "Paleta de marca, neutrales y tokens semánticos" },
    { num: "03", label: "Tipografía",  desc: "Escala tipográfica, familias y text styles" },
    { num: "04", label: "Tokens",      desc: "Arquitectura de tokens primitivos y semánticos" },
    { num: "05", label: "Efectos",     desc: "Espaciado, sombras, radios y transiciones" },
    { num: "06", label: "Uso",         desc: "Integración en Figma y en código" },
  ];

  items.forEach((item, i) => {
    const col = i % 2;
    const row = Math.floor(i / 2);
    const x = col === 0 ? 0.5 : 5.3;
    const y = 1.65 + row * 1.05;

    s.addText(item.num, {
      x, y, w: 0.55, h: 0.55,
      fontFace: F, fontSize: 22, bold: true,
      color: C.brand500, align: "left", valign: "top", margin: 0,
    });
    s.addText(item.label, {
      x: x + 0.62, y: y + 0.02, w: 2.5, h: 0.35,
      fontFace: F, fontSize: 14, bold: true,
      color: C.n900, align: "left", valign: "top", margin: 0,
    });
    s.addText(item.desc, {
      x: x + 0.62, y: y + 0.38, w: 3.85, h: 0.38,
      fontFace: F, fontSize: 10, color: C.n500,
      align: "left", valign: "top", margin: 0,
    });
    if (row < 2) {
      s.addShape(pres.shapes.RECTANGLE, {
        x, y: y + 0.88, w: 4.35, h: 0.01,
        fill: { color: C.n100 }, line: { color: C.n100 },
      });
    }
  });
}

// ────────────────────────────────────────────────────────
// SLIDE 3 — PRINCIPIOS
// ────────────────────────────────────────────────────────
{
  const s = pres.addSlide();
  s.background = { color: C.n50 };
  overline(s, "Fundamentos");
  heading(s, "Principios de diseño");
  footer(s, 3);

  const principles = [
    { n: "01", title: "Claridad",     body: "Cada elemento tiene una función. Sin ornamento innecesario." },
    { n: "02", title: "Jerarquía",    body: "El ojo sigue un camino claro y deliberado sin esfuerzo." },
    { n: "03", title: "Consistencia", body: "Los tokens se usan siempre. Los valores raw, nunca." },
    { n: "04", title: "Escala",       body: "Espaciado y tipografía siguen matemática, no intuición." },
  ];

  principles.forEach((p, i) => {
    const x = 0.42 + i * 2.35;
    const cardY = 1.6;
    const cardW = 2.15;
    const cardH = 3.4;

    // Card background (RECTANGLE — no rounded corners to avoid accent bar mismatch)
    s.addShape(pres.shapes.RECTANGLE, {
      x, y: cardY, w: cardW, h: cardH,
      fill: { color: C.n0 }, line: { color: C.n200, pt: 1 },
      shadow: { type: "outer", color: "000000", blur: 8, offset: 3, angle: 135, opacity: 0.06 },
    });

    // Top accent bar
    s.addShape(pres.shapes.RECTANGLE, {
      x, y: cardY, w: cardW, h: 0.12,
      fill: { color: C.brand500 }, line: { color: C.brand500 },
    });

    // Large number (decorative)
    s.addText(p.n, {
      x, y: cardY + 0.25, w: cardW, h: 0.75,
      fontFace: F, fontSize: 44, bold: true,
      color: C.brand100, align: "center", valign: "middle", margin: 0,
    });

    // Title
    s.addText(p.title, {
      x: x + 0.15, y: cardY + 1.18, w: cardW - 0.3, h: 0.42,
      fontFace: F, fontSize: 14, bold: true,
      color: C.n900, align: "center", valign: "top", margin: 0,
    });

    // Body
    s.addText(p.body, {
      x: x + 0.18, y: cardY + 1.72, w: cardW - 0.36, h: 1.45,
      fontFace: F, fontSize: 10.5, color: C.n600,
      align: "center", valign: "top", margin: 0,
    });
  });
}

// ────────────────────────────────────────────────────────
// SLIDE 4 — COLORES
// ────────────────────────────────────────────────────────
{
  const s = pres.addSlide();
  s.background = { color: C.n900 };
  overline(s, "Sistema de color", true);
  heading(s, "Paleta de colores", C.n0);
  footerDark(s, 4);

  // Brand scale — 9 swatches
  const brandSwatches = [
    { key: "50",  val: C.brand50  },
    { key: "100", val: C.brand100 },
    { key: "200", val: C.brand200 },
    { key: "300", val: C.brand300 },
    { key: "400", val: C.brand400 },
    { key: "500", val: C.brand500 },
    { key: "600", val: C.brand600 },
    { key: "700", val: C.brand700 },
    { key: "800", val: C.brand800 },
  ];

  const swW = 0.82, swH = 1.05, startX = 0.55, brandY = 1.6;

  s.addText("AV Blue — Brand", {
    x: startX, y: brandY - 0.3, w: 3, h: 0.22,
    fontFace: F, fontSize: 8, bold: true, color: C.n500,
    align: "left", valign: "top", margin: 0,
  });

  brandSwatches.forEach((sw, i) => {
    const x = startX + i * (swW + 0.04);
    s.addShape(pres.shapes.RECTANGLE, {
      x, y: brandY, w: swW, h: swH,
      fill: { color: sw.val }, line: { color: sw.val },
    });
    s.addText(sw.key, {
      x, y: brandY + swH + 0.06, w: swW, h: 0.2,
      fontFace: F, fontSize: 7.5, bold: true, color: C.n500,
      align: "center", valign: "top", margin: 0,
    });
    if (sw.key === "500") {
      s.addShape(pres.shapes.RECTANGLE, {
        x: x + swW / 2 - 0.01, y: brandY - 0.16, w: 0.02, h: 0.18,
        fill: { color: C.brand400 }, line: { color: C.brand400 },
      });
      s.addText("Primary", {
        x, y: brandY - 0.3, w: swW, h: 0.22,
        fontFace: F, fontSize: 7.5, bold: true, color: C.brand400,
        align: "center", valign: "top", margin: 0,
      });
    }
  });

  // Neutral scale
  const neutralSwatches = [
    { key: "0",   val: C.n0   },
    { key: "100", val: C.n100 },
    { key: "300", val: C.n300 },
    { key: "500", val: C.n500 },
    { key: "700", val: C.n700 },
    { key: "900", val: C.n900 },
  ];
  const neutY = 3.15;
  const neutW = 0.82;

  s.addText("Neutral", {
    x: startX, y: neutY - 0.3, w: 2, h: 0.22,
    fontFace: F, fontSize: 8, bold: true, color: C.n500,
    align: "left", valign: "top", margin: 0,
  });

  neutralSwatches.forEach((sw, i) => {
    const x = startX + i * (neutW + 0.04);
    s.addShape(pres.shapes.RECTANGLE, {
      x, y: neutY, w: neutW, h: 0.62,
      fill: { color: sw.val },
      line: { color: sw.key === "0" ? C.n200 : sw.val },
    });
    s.addText(sw.key, {
      x, y: neutY + 0.68, w: neutW, h: 0.18,
      fontFace: F, fontSize: 7.5, bold: true, color: C.n500,
      align: "center", valign: "top", margin: 0,
    });
  });

  // Semantic colors
  const semantics = [
    { name: "Success", color: C.success },
    { name: "Warning", color: C.warning },
    { name: "Error",   color: C.error   },
    { name: "Info",    color: C.info    },
  ];
  const semX = 6.35, semY = 3.15;

  s.addText("Semánticos", {
    x: semX, y: neutY - 0.3, w: 3, h: 0.22,
    fontFace: F, fontSize: 8, bold: true, color: C.n500,
    align: "left", valign: "top", margin: 0,
  });

  semantics.forEach((sem, i) => {
    const x = semX + i * 0.9;
    s.addShape(pres.shapes.RECTANGLE, {
      x, y: semY, w: 0.8, h: 0.62,
      fill: { color: sem.color }, line: { color: sem.color },
    });
    s.addText(sem.name, {
      x, y: semY + 0.68, w: 0.8, h: 0.18,
      fontFace: F, fontSize: 7, color: C.n500,
      align: "center", valign: "top", margin: 0,
    });
  });
}

// ────────────────────────────────────────────────────────
// SLIDE 5 — TIPOGRAFÍA
// ────────────────────────────────────────────────────────
{
  const s = pres.addSlide();
  s.background = { color: C.n0 };
  overline(s, "Typeface");
  heading(s, "Tipografía");
  footer(s, 5);

  // Left: large "Aa" specimen
  s.addText("Aa", {
    x: 0.3, y: 1.0, w: 4.5, h: 3.8,
    fontFace: F, fontSize: 155, bold: true,
    color: C.brand100, align: "left", valign: "middle", margin: 0,
  });
  s.addText("Inter", {
    x: 0.55, y: 4.25, w: 2.5, h: 0.38,
    fontFace: F, fontSize: 16, bold: true,
    color: C.n900, align: "left", valign: "middle", margin: 0,
  });
  s.addText("Primary typeface — weights 400 500 600 700 800", {
    x: 0.55, y: 4.6, w: 4.2, h: 0.28,
    fontFace: F, fontSize: 9.5, color: C.n500,
    align: "left", valign: "middle", margin: 0,
  });

  // Vertical divider
  s.addShape(pres.shapes.RECTANGLE, {
    x: 5.0, y: 1.1, w: 0.012, h: 3.9,
    fill: { color: C.n200 }, line: { color: C.n200 },
  });

  // Right: type scale
  const styles = [
    { label: "Display",  size: 34, bold: true,  text: "Display — 96px / 800" },
    { label: "H1",       size: 26, bold: true,  text: "Heading 1 — 36px" },
    { label: "H2",       size: 20, bold: true,  text: "Heading 2 — 30px" },
    { label: "H3",       size: 16, bold: true,  text: "Heading 3 — 24px" },
    { label: "Body",     size: 12, bold: false, text: "Body — 16px regular, leading 1.5" },
    { label: "Caption",  size: 10, bold: false, text: "Caption — 12px muted text" },
  ];

  let yPos = 1.15;
  styles.forEach((st) => {
    const rowH = st.size / 48 + 0.15;
    s.addText(st.text, {
      x: 5.3, y: yPos, w: 4.5, h: rowH,
      fontFace: F, fontSize: st.size, bold: st.bold,
      color: st.label === "Caption" ? C.n500 : C.n900,
      align: "left", valign: "top", margin: 0,
    });
    yPos += rowH + 0.22;
  });
}

// ────────────────────────────────────────────────────────
// SLIDE 6 — ESPACIADO
// ────────────────────────────────────────────────────────
{
  const s = pres.addSlide();
  s.background = { color: C.n0 };
  overline(s, "Layout");
  heading(s, "Espaciado");
  footer(s, 6);

  const spacingItems = [
    { token: "space-1",  px: "4px",   w: 0.07 },
    { token: "space-2",  px: "8px",   w: 0.13 },
    { token: "space-3",  px: "12px",  w: 0.20 },
    { token: "space-4",  px: "16px",  w: 0.27 },
    { token: "space-6",  px: "24px",  w: 0.40 },
    { token: "space-8",  px: "32px",  w: 0.53 },
    { token: "space-12", px: "48px",  w: 0.80 },
    { token: "space-16", px: "64px",  w: 1.07 },
    { token: "space-24", px: "96px",  w: 1.60 },
    { token: "space-32", px: "128px", w: 2.13 },
  ];

  const barH = 0.27, rowGap = 0.11, labelX = 0.5, pxX = 2.0, barStartX = 3.1;
  let barY = 1.68;

  spacingItems.forEach((item, i) => {
    const y = barY + i * (barH + rowGap);
    const barColor = i < 4 ? C.brand200 : (i < 7 ? C.brand400 : C.brand600);

    s.addText(item.token, {
      x: labelX, y, w: 1.4, h: barH,
      fontFace: F, fontSize: 9.5, bold: true, color: C.n700,
      align: "left", valign: "middle", margin: 0,
    });
    s.addText(item.px, {
      x: pxX, y, w: 0.9, h: barH,
      fontFace: F, fontSize: 9.5, color: C.n500,
      align: "left", valign: "middle", margin: 0,
    });
    s.addShape(pres.shapes.RECTANGLE, {
      x: barStartX, y: y + 0.05, w: item.w, h: barH - 0.1,
      fill: { color: barColor }, line: { color: barColor },
    });
  });

  // Grid system info box
  s.addShape(pres.shapes.RECTANGLE, {
    x: 6.8, y: 1.58, w: 2.85, h: 3.3,
    fill: { color: C.n50 }, line: { color: C.n200 },
  });
  s.addText("Grid System", {
    x: 7.0, y: 1.78, w: 2.45, h: 0.34,
    fontFace: F, fontSize: 12, bold: true, color: C.n800,
    align: "left", valign: "top", margin: 0,
  });
  s.addShape(pres.shapes.RECTANGLE, {
    x: 7.0, y: 2.18, w: 2.45, h: 0.01,
    fill: { color: C.n200 }, line: { color: C.n200 },
  });

  const gridLines = [
    "Base unit: 4px",
    "Mobile:  4 cols · 16px gutter",
    "Tablet:  8 cols · 24px gutter",
    "Desktop: 12 cols · 24px gutter",
    "Max width: 1280px",
  ];
  gridLines.forEach((line, i) => {
    s.addText(line, {
      x: 7.0, y: 2.3 + i * 0.4, w: 2.45, h: 0.32,
      fontFace: F, fontSize: 9.5, color: C.n600,
      align: "left", valign: "top", margin: 0,
    });
  });
}

// ────────────────────────────────────────────────────────
// SLIDE 7 — DESIGN TOKENS
// ────────────────────────────────────────────────────────
{
  const s = pres.addSlide();
  s.background = { color: C.brand900 };
  overline(s, "Arquitectura", true);
  heading(s, "Design Tokens", C.n0);
  footerDark(s, 7);

  const cols = [
    {
      title: "Primitivos",
      sub: "Valores base — nunca se usan en UI",
      examples: [
        "color.brand.500",   "#3366FF",
        "fontSize.base",     "16px",
        "spacing.4",         "16px",
      ],
      x: 0.45,
    },
    {
      title: "Semánticos",
      sub: "Propósito — siempre usar en UI",
      examples: [
        "color.action.primary",     "→ brand.500",
        "color.text.secondary",     "→ neutral.600",
        "color.border.default",     "→ neutral.200",
      ],
      x: 3.6,
    },
    {
      title: "Componentes",
      sub: "Uso en código y diseño",
      examples: [
        ".btn-primary background",  "action.primary",
        "body color",               "text.primary",
        "card border",              "border.default",
      ],
      x: 6.75,
    },
  ];

  const colW = 2.9, colY = 1.55, colH = 3.55;

  cols.forEach((col, ci) => {
    s.addShape(pres.shapes.RECTANGLE, {
      x: col.x, y: colY, w: colW, h: colH,
      fill: { color: "0A1840" }, line: { color: C.brand700 },
    });

    s.addText(col.title, {
      x: col.x + 0.2, y: colY + 0.2, w: colW - 0.4, h: 0.38,
      fontFace: F, fontSize: 14, bold: true,
      color: C.n0, align: "left", valign: "top", margin: 0,
    });
    s.addText(col.sub, {
      x: col.x + 0.2, y: colY + 0.6, w: colW - 0.4, h: 0.35,
      fontFace: F, fontSize: 9, color: C.brand300,
      align: "left", valign: "top", margin: 0,
    });
    s.addShape(pres.shapes.RECTANGLE, {
      x: col.x + 0.2, y: colY + 1.02, w: colW - 0.4, h: 0.012,
      fill: { color: C.brand800 }, line: { color: C.brand800 },
    });

    for (let i = 0; i < col.examples.length; i += 2) {
      const ey = colY + 1.18 + (i / 2) * 0.75;
      s.addText(col.examples[i], {
        x: col.x + 0.2, y: ey, w: colW - 0.4, h: 0.3,
        fontFace: "Courier New", fontSize: 8.5,
        color: C.brand300, align: "left", valign: "top", margin: 0,
      });
      s.addText(col.examples[i + 1], {
        x: col.x + 0.2, y: ey + 0.32, w: colW - 0.4, h: 0.26,
        fontFace: "Courier New", fontSize: 8.5,
        color: "4B6CB7", align: "left", valign: "top", margin: 0,
      });
    }

    // Arrow to next column
    if (ci < 2) {
      const arX = col.x + colW + 0.08;
      const arY = colY + colH / 2 - 0.01;
      s.addShape(pres.shapes.RECTANGLE, {
        x: arX, y: arY, w: 0.18, h: 0.022,
        fill: { color: C.brand500 }, line: { color: C.brand500 },
      });
      s.addShape(pres.shapes.RECTANGLE, {
        x: arX + 0.18, y: arY - 0.06, w: 0.06, h: 0.14,
        fill: { color: C.brand500 }, line: { color: C.brand500 },
      });
    }
  });
}

// ────────────────────────────────────────────────────────
// SLIDE 8 — EFECTOS
// ────────────────────────────────────────────────────────
{
  const s = pres.addSlide();
  s.background = { color: C.n0 };
  overline(s, "Depth & Polish");
  heading(s, "Efectos");
  footer(s, 8);

  // ── Sombras ──
  s.addText("SOMBRAS", {
    x: 0.55, y: 1.6, w: 3, h: 0.24,
    fontFace: F, fontSize: 8.5, bold: true, color: C.n500,
    charSpacing: 2, align: "left", valign: "top", margin: 0,
  });

  const shadows = [
    { label: "shadow-xs",  blur: 3,  offset: 1, opacity: 0.06 },
    { label: "shadow-sm",  blur: 5,  offset: 2, opacity: 0.09 },
    { label: "shadow-md",  blur: 9,  offset: 3, opacity: 0.09 },
    { label: "shadow-lg",  blur: 14, offset: 5, opacity: 0.11 },
    { label: "shadow-xl",  blur: 20, offset: 8, opacity: 0.13 },
  ];

  shadows.forEach((sh, i) => {
    const x = 0.5 + i * 1.82;
    const y = 2.0;
    s.addShape(pres.shapes.RECTANGLE, {
      x, y, w: 1.6, h: 1.05,
      fill: { color: C.n0 }, line: { color: C.n100 },
      shadow: { type: "outer", color: "000000", blur: sh.blur, offset: sh.offset, angle: 135, opacity: sh.opacity },
    });
    s.addText(sh.label, {
      x, y: y + 1.12, w: 1.6, h: 0.22,
      fontFace: F, fontSize: 8.5, color: C.n500,
      align: "center", valign: "top", margin: 0,
    });
  });

  // ── Border radius ──
  s.addText("BORDER RADIUS", {
    x: 0.55, y: 3.5, w: 4, h: 0.24,
    fontFace: F, fontSize: 8.5, bold: true, color: C.n500,
    charSpacing: 2, align: "left", valign: "top", margin: 0,
  });

  const radii = [
    { label: "none",  r: 0,    shape: "RECTANGLE" },
    { label: "base",  r: 0.06, shape: "ROUNDED_RECTANGLE" },
    { label: "lg",    r: 0.12, shape: "ROUNDED_RECTANGLE" },
    { label: "2xl",   r: 0.22, shape: "ROUNDED_RECTANGLE" },
    { label: "full",  r: 0,    shape: "OVAL" },
  ];

  radii.forEach((rad, i) => {
    const x = 0.5 + i * 1.82;
    const y = 3.82;
    const shapeType = rad.shape === "OVAL" ? pres.shapes.OVAL
      : rad.shape === "ROUNDED_RECTANGLE" ? pres.shapes.ROUNDED_RECTANGLE
      : pres.shapes.RECTANGLE;
    const opts = {
      x, y, w: 1.6, h: 0.7,
      fill: { color: C.brand50 }, line: { color: C.brand200 },
    };
    if (rad.shape === "ROUNDED_RECTANGLE") opts.rectRadius = rad.r;
    s.addShape(shapeType, opts);
    s.addText(`radius-${rad.label}`, {
      x, y: y + 0.76, w: 1.6, h: 0.22,
      fontFace: F, fontSize: 8.5, color: C.n500,
      align: "center", valign: "top", margin: 0,
    });
  });
}

// ────────────────────────────────────────────────────────
// SLIDE 9 — COMPONENTES
// ────────────────────────────────────────────────────────
{
  const s = pres.addSlide();
  s.background = { color: C.n0 };
  overline(s, "UI Elements");
  heading(s, "Componentes");
  footer(s, 9);

  // ── Buttons ──
  s.addText("BOTONES", {
    x: 0.55, y: 1.6, w: 3, h: 0.24,
    fontFace: F, fontSize: 8.5, bold: true, color: C.n500,
    charSpacing: 2, align: "left", valign: "top", margin: 0,
  });

  const buttons = [
    { label: "Primario",    bg: C.brand500, border: C.brand500, fg: C.n0,   bold: true  },
    { label: "Secundario",  bg: C.n100,     border: C.n200,     fg: C.n900, bold: true  },
    { label: "Ghost",       bg: C.n0,       border: C.n300,     fg: C.n700, bold: false },
    { label: "Destructivo", bg: C.error,    border: C.error,    fg: C.n0,   bold: true  },
    { label: "Disabled",    bg: C.n100,     border: C.n200,     fg: C.n300, bold: false },
  ];

  buttons.forEach((btn, i) => {
    const x = 0.5 + i * 1.82;
    const y = 1.95;
    s.addShape(pres.shapes.RECTANGLE, {
      x, y, w: 1.65, h: 0.46,
      fill: { color: btn.bg }, line: { color: btn.border },
    });
    s.addText(btn.label, {
      x, y, w: 1.65, h: 0.46,
      fontFace: F, fontSize: 10.5, bold: btn.bold, color: btn.fg,
      align: "center", valign: "middle", margin: 0,
    });
    s.addText(btn.label, {
      x, y: y + 0.52, w: 1.65, h: 0.2,
      fontFace: F, fontSize: 8, color: C.n400,
      align: "center", valign: "top", margin: 0,
    });
  });

  // ── Card ──
  s.addText("CARD", {
    x: 0.55, y: 2.9, w: 3, h: 0.24,
    fontFace: F, fontSize: 8.5, bold: true, color: C.n500,
    charSpacing: 2, align: "left", valign: "top", margin: 0,
  });

  s.addShape(pres.shapes.RECTANGLE, {
    x: 0.55, y: 3.22, w: 4.1, h: 2.1,
    fill: { color: C.n0 }, line: { color: C.n200 },
    shadow: { type: "outer", color: "000000", blur: 8, offset: 3, angle: 135, opacity: 0.08 },
  });
  s.addShape(pres.shapes.RECTANGLE, {
    x: 0.55, y: 3.22, w: 4.1, h: 0.08,
    fill: { color: C.brand500 }, line: { color: C.brand500 },
  });
  s.addText("Título de la tarjeta", {
    x: 0.82, y: 3.4, w: 3.6, h: 0.35,
    fontFace: F, fontSize: 13, bold: true, color: C.n900,
    align: "left", valign: "top", margin: 0,
  });
  s.addText("Descripción usando body text con Inter y tokens semánticos del sistema de diseño.", {
    x: 0.82, y: 3.82, w: 3.55, h: 0.65,
    fontFace: F, fontSize: 10, color: C.n600,
    align: "left", valign: "top", margin: 0,
  });
  s.addShape(pres.shapes.RECTANGLE, {
    x: 0.82, y: 4.57, w: 1.3, h: 0.38,
    fill: { color: C.brand500 }, line: { color: C.brand500 },
  });
  s.addText("Ver más", {
    x: 0.82, y: 4.57, w: 1.3, h: 0.38,
    fontFace: F, fontSize: 10, bold: true, color: C.n0,
    align: "center", valign: "middle", margin: 0,
  });

  // ── Input + Badges ──
  s.addText("INPUT", {
    x: 5.3, y: 2.9, w: 3, h: 0.24,
    fontFace: F, fontSize: 8.5, bold: true, color: C.n500,
    charSpacing: 2, align: "left", valign: "top", margin: 0,
  });
  s.addText("Correo electrónico", {
    x: 5.3, y: 3.22, w: 4.35, h: 0.28,
    fontFace: F, fontSize: 10, bold: true, color: C.n700,
    align: "left", valign: "top", margin: 0,
  });
  s.addShape(pres.shapes.RECTANGLE, {
    x: 5.3, y: 3.58, w: 4.35, h: 0.46,
    fill: { color: C.n50 }, line: { color: C.n300 },
  });
  s.addText("nombre@ejemplo.com", {
    x: 5.5, y: 3.58, w: 4.1, h: 0.46,
    fontFace: F, fontSize: 10.5, color: C.n400,
    align: "left", valign: "middle", margin: 0,
  });
  s.addText("Nunca compartiremos tu correo.", {
    x: 5.3, y: 4.1, w: 4.35, h: 0.25,
    fontFace: F, fontSize: 8.5, color: C.n500,
    align: "left", valign: "top", margin: 0,
  });

  s.addText("BADGES", {
    x: 5.3, y: 4.42, w: 3, h: 0.24,
    fontFace: F, fontSize: 8.5, bold: true, color: C.n500,
    charSpacing: 2, align: "left", valign: "top", margin: 0,
  });

  const badges = [
    { label: "Activo",   bg: "D1FAE5", fg: "047857" },
    { label: "Borrador", bg: C.n100,   fg: C.n700   },
    { label: "Error",    bg: "FEE2E2", fg: "B91C1C"  },
  ];
  badges.forEach((b, i) => {
    const bx = 5.3 + i * 1.5;
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, {
      x: bx, y: 4.76, w: 1.3, h: 0.3,
      fill: { color: b.bg }, line: { color: b.bg }, rectRadius: 0.05,
    });
    s.addText(b.label, {
      x: bx, y: 4.76, w: 1.3, h: 0.3,
      fontFace: F, fontSize: 9, bold: true, color: b.fg,
      align: "center", valign: "middle", margin: 0,
    });
  });
}

// ────────────────────────────────────────────────────────
// SLIDE 10 — USO EN FIGMA
// ────────────────────────────────────────────────────────
{
  const s = pres.addSlide();
  s.background = { color: C.n50 };
  overline(s, "Integración");
  heading(s, "Uso en Figma");
  footer(s, 10);

  const steps = [
    { n: "01", title: "Instala Tokens Studio",  desc: "Agrega el plugin 'Tokens Studio for Figma' desde el Figma Community." },
    { n: "02", title: "Conecta los archivos",   desc: "Importa tokens/primitive/ y tokens/semantic/ como dos token sets separados." },
    { n: "03", title: "Aplica los sets",         desc: "Activa 'primitive' como base y 'semantic' como capa de alias encima." },
    { n: "04", title: "Sync → Publish",          desc: "Haz Sync con Styles & Variables. Los estilos quedan disponibles en Figma." },
  ];

  steps.forEach((step, i) => {
    const col = i % 2;
    const row = Math.floor(i / 2);
    const x = 0.5 + col * 4.85;
    const y = 1.65 + row * 1.78;
    const w = 4.3;
    const h = 1.58;

    s.addShape(pres.shapes.RECTANGLE, {
      x, y, w, h,
      fill: { color: C.n0 }, line: { color: C.n200 },
      shadow: { type: "outer", color: "000000", blur: 6, offset: 2, angle: 135, opacity: 0.06 },
    });

    // Number circle
    s.addShape(pres.shapes.OVAL, {
      x: x + 0.22, y: y + 0.35, w: 0.42, h: 0.42,
      fill: { color: C.brand500 }, line: { color: C.brand500 },
    });
    s.addText(step.n, {
      x: x + 0.22, y: y + 0.35, w: 0.42, h: 0.42,
      fontFace: F, fontSize: 10, bold: true, color: C.n0,
      align: "center", valign: "middle", margin: 0,
    });

    s.addText(step.title, {
      x: x + 0.78, y: y + 0.28, w: w - 1.0, h: 0.38,
      fontFace: F, fontSize: 13, bold: true, color: C.n900,
      align: "left", valign: "top", margin: 0,
    });
    s.addText(step.desc, {
      x: x + 0.78, y: y + 0.7, w: w - 0.98, h: 0.72,
      fontFace: F, fontSize: 10, color: C.n600,
      align: "left", valign: "top", margin: 0,
    });
  });
}

// ────────────────────────────────────────────────────────
// SLIDE 11 — USO EN CÓDIGO
// ────────────────────────────────────────────────────────
{
  const s = pres.addSlide();
  s.background = { color: C.n900 };
  overline(s, "Developer", true);
  heading(s, "Uso en código", C.n0);
  footerDark(s, 11);

  // Code block
  s.addShape(pres.shapes.RECTANGLE, {

    x: 0.5, y: 1.6, w: 5.55, h: 3.75,
    fill: { color: C.n950 }, line: { color: "1A2540" },
  });

  // Window dots
  const dotCols = ["EF4444", "F59E0B", "10B981"];
  dotCols.forEach((dc, i) => {
    s.addShape(pres.shapes.OVAL, {
      x: 0.75 + i * 0.27, y: 1.76, w: 0.12, h: 0.12,
      fill: { color: dc }, line: { color: dc },
    });
  });
  s.addText("tokens.css", {
    x: 3.5, y: 1.72, w: 2.35, h: 0.22,
    fontFace: F, fontSize: 9, color: C.n600,
    align: "right", valign: "middle", margin: 0,
  });

  const codeLines = [
    { txt: "/* Importar tokens */",                             color: "4B5563" },
    { txt: '@import "css/tokens.css";',                        color: "A5B4FC" },
    { txt: "",                                                  color: C.n700  },
    { txt: ".btn-primary {",                                    color: "E5E7EB" },
    { txt: "  background: var(--color-action-primary);",       color: "93C5FD" },
    { txt: "  color: var(--color-action-primary-text);",       color: "93C5FD" },
    { txt: "  padding: var(--space-2-5) var(--space-5);",      color: "86EFAC" },
    { txt: "  border-radius: var(--radius-md);",               color: "86EFAC" },
    { txt: "  font-family: var(--font-sans);",                 color: "FCA5A5" },
    { txt: "  font-size: var(--text-sm);",                     color: "FCA5A5" },
    { txt: "  transition: background var(--transition-fast);", color: "FDE68A" },
    { txt: "}",                                                 color: "E5E7EB" },
  ];

  codeLines.forEach((line, i) => {
    s.addText(line.txt, {
      x: 0.72, y: 2.07 + i * 0.27, w: 5.2, h: 0.27,
      fontFace: "Courier New", fontSize: 9, color: line.color,
      align: "left", valign: "middle", margin: 0,
    });
  });

  // Right: token categories
  s.addText("Tokens disponibles", {
    x: 6.3, y: 1.6, w: 3.45, h: 0.35,
    fontFace: F, fontSize: 13, bold: true, color: C.n0,
    align: "left", valign: "top", margin: 0,
  });
  s.addShape(pres.shapes.RECTANGLE, {
    x: 6.3, y: 2.02, w: 3.45, h: 0.012,
    fill: { color: "1A2540" }, line: { color: "1A2540" },
  });

  const cats = [
    { prefix: "--color-*",       desc: "bg, text, border, action" },
    { prefix: "--font-*",        desc: "familias y weights"       },
    { prefix: "--text-*",        desc: "font sizes xs → 8xl"       },
    { prefix: "--space-*",       desc: "espaciado 0 → 256px"       },
    { prefix: "--radius-*",      desc: "border radii"              },
    { prefix: "--shadow-*",      desc: "niveles de elevación"       },
    { prefix: "--transition-*",  desc: "motion timings"            },
    { prefix: "--z-*",           desc: "z-index layers"            },
  ];

  cats.forEach((cat, i) => {
    const cy = 2.15 + i * 0.43;
    s.addText(cat.prefix, {
      x: 6.3, y: cy, w: 2.1, h: 0.28,
      fontFace: "Courier New", fontSize: 8.5, bold: true,
      color: C.brand300, align: "left", valign: "middle", margin: 0,
    });
    s.addText(cat.desc, {
      x: 8.42, y: cy, w: 1.4, h: 0.28,
      fontFace: F, fontSize: 8, color: C.n500,
      align: "left", valign: "middle", margin: 0,
    });
  });
}

// ────────────────────────────────────────────────────────
// SLIDE 12 — TAILWIND CSS
// ────────────────────────────────────────────────────────
{
  const s = pres.addSlide();
  s.background = { color: C.n900 };
  overline(s, "Integración", true);
  heading(s, "Tailwind CSS", C.n0);
  footerDark(s, 12);

  // ── Left: config snippet ──
  s.addShape(pres.shapes.RECTANGLE, {
    x: 0.5, y: 1.6, w: 4.6, h: 3.75,
    fill: { color: C.n950 }, line: { color: "1A2540" },
  });
  // Window dots
  const dotC = ["EF4444", "F59E0B", "10B981"];
  dotC.forEach((dc, i) => {
    s.addShape(pres.shapes.OVAL, {
      x: 0.75 + i * 0.27, y: 1.76, w: 0.12, h: 0.12,
      fill: { color: dc }, line: { color: dc },
    });
  });
  s.addText("tailwind.config.js", {
    x: 2.4, y: 1.72, w: 2.5, h: 0.22,
    fontFace: F, fontSize: 9, color: C.n600,
    align: "right", valign: "middle", margin: 0,
  });

  const configLines = [
    { txt: "colors: {",                         color: "E5E7EB" },
    { txt: "  brand: {",                        color: "E5E7EB" },
    { txt: "    500: '#3366FF', // Primary",    color: "93C5FD" },
    { txt: "    600: '#2255EE', // Hover",       color: "4B6CB7" },
    { txt: "    700: '#1A44CC', // Active",      color: "4B6CB7" },
    { txt: "  },",                              color: "E5E7EB" },
    { txt: "  neutral: { /* 0–950 */ },",       color: "4B6CB7" },
    { txt: "  success / warning / error,",      color: "4B6CB7" },
    { txt: "},",                                color: "E5E7EB" },
    { txt: "fontFamily: {",                     color: "E5E7EB" },
    { txt: "  sans: ['Inter', 'system-ui'],",   color: "86EFAC" },
    { txt: "  mono: ['JetBrains Mono'],",       color: "86EFAC" },
    { txt: "}",                                 color: "E5E7EB" },
  ];

  configLines.forEach((line, i) => {
    s.addText(line.txt, {
      x: 0.72, y: 2.07 + i * 0.253, w: 4.2, h: 0.26,
      fontFace: "Courier New", fontSize: 8.5, color: line.color,
      align: "left", valign: "middle", margin: 0,
    });
  });

  // ── Right: token → class table ──
  s.addText("Token  →  Clase Tailwind", {
    x: 5.4, y: 1.6, w: 4.35, h: 0.35,
    fontFace: F, fontSize: 13, bold: true, color: C.n0,
    align: "left", valign: "top", margin: 0,
  });
  s.addShape(pres.shapes.RECTANGLE, {
    x: 5.4, y: 2.02, w: 4.35, h: 0.012,
    fill: { color: "1A2540" }, line: { color: "1A2540" },
  });

  const mappings = [
    { token: "color.action.primary",   cls: "bg-brand-500"       },
    { token: "color.action.primary ↗", cls: "hover:bg-brand-600" },
    { token: "color.text.primary",     cls: "text-neutral-900"   },
    { token: "color.text.secondary",   cls: "text-neutral-600"   },
    { token: "color.bg.page",          cls: "bg-neutral-0"       },
    { token: "color.border.default",   cls: "border-neutral-200" },
    { token: "spacing.4 (16px)",       cls: "p-4 / m-4 / gap-4"  },
    { token: "borderRadius.lg",        cls: "rounded-lg"         },
    { token: "shadow-md",              cls: "shadow-md"          },
  ];

  mappings.forEach((m, i) => {
    const my = 2.15 + i * 0.38;
    const rowBg = i % 2 === 0 ? "0A1840" : "0E1D4A";
    s.addShape(pres.shapes.RECTANGLE, {
      x: 5.4, y: my, w: 4.35, h: 0.35,
      fill: { color: rowBg }, line: { color: rowBg },
    });
    s.addText(m.token, {
      x: 5.52, y: my, w: 2.3, h: 0.35,
      fontFace: "Courier New", fontSize: 7.5, color: C.brand300,
      align: "left", valign: "middle", margin: 0,
    });
    s.addText(m.cls, {
      x: 7.84, y: my, w: 1.8, h: 0.35,
      fontFace: "Courier New", fontSize: 7.5, color: "86EFAC",
      align: "left", valign: "middle", margin: 0,
    });
  });

  // Spacing note
  s.addShape(pres.shapes.RECTANGLE, {
    x: 5.4, y: 5.55, w: 4.35, h: 0.01,
    fill: { color: "1A2540" }, line: { color: "1A2540" },
  });
  s.addText("El spacing de Tailwind (base 4px) coincide exactamente con el AV Design System.", {
    x: 5.4, y: 5.14, w: 4.35, h: 0.28,
    fontFace: F, fontSize: 8, color: C.n600,
    align: "left", valign: "top", margin: 0,
  });
}

// ────────────────────────────────────────────────────────
// SLIDE 13 — CIERRE
// ────────────────────────────────────────────────────────
{
  const s = pres.addSlide();
  s.background = { color: C.n900 };

  // Watermark "AV" (matching cover)
  s.addText("AV", {
    x: -0.4, y: -0.3, w: 6.5, h: 6.2,
    fontFace: F, fontSize: 280, bold: true,
    color: "141E2E", align: "left", valign: "middle", margin: 0,
  });

  // Vertical accent line
  s.addShape(pres.shapes.RECTANGLE, {
    x: 5.55, y: 0.9, w: 0.055, h: 3.7,
    fill: { color: C.brand500 }, line: { color: C.brand500 },
  });

  // Main message
  s.addText("El sistema\nestá listo.", {
    x: 5.8, y: 1.05, w: 4.0, h: 1.85,
    fontFace: F, fontSize: 38, bold: true,
    color: C.n0, align: "left", valign: "top", margin: 0,
  });

  s.addText("Tokens, documentación y CSS custom\nproperties — todo en su lugar.", {
    x: 5.8, y: 3.05, w: 3.85, h: 0.85,
    fontFace: F, fontSize: 13, color: C.n400,
    align: "left", valign: "top", margin: 0,
  });

  // CTA button
  s.addShape(pres.shapes.RECTANGLE, {
    x: 5.8, y: 4.1, w: 2.55, h: 0.44,
    fill: { color: C.brand500 }, line: { color: C.brand500 },
  });
  s.addText("adrianvilla.com / design", {
    x: 5.8, y: 4.1, w: 2.55, h: 0.44,
    fontFace: F, fontSize: 10, bold: true, color: C.n0,
    align: "center", valign: "middle", margin: 0,
  });

  // Bottom bar
  s.addShape(pres.shapes.RECTANGLE, {
    x: 0, y: 5.345, w: 10, h: 0.28,
    fill: { color: C.brand500 }, line: { color: C.brand500 },
  });
  s.addText("AV Design System — v1.0", {
    x: 0.4, y: 5.345, w: 4, h: 0.28,
    fontFace: F, fontSize: 9, color: C.n0,
    align: "left", valign: "middle", margin: 0,
  });
  s.addText("Adrián Villa  ·  AvCenter", {
    x: 6.3, y: 5.345, w: 3.5, h: 0.28,
    fontFace: F, fontSize: 9, color: "BDD4FF",
    align: "right", valign: "middle", margin: 0,
  });
}

// ─── Write ───────────────────────────────────────────────

pres.writeFile({ fileName: "AV-Design-System.pptx" })
  .then(() => console.log("✅  AV-Design-System.pptx generado correctamente"))
  .catch((err) => console.error("❌  Error:", err));
