/** @type {import('tailwindcss').Config} */

// AV Design System — Tailwind CSS v3 config
// Extiende el tema de Tailwind con los tokens del AV Design System.
// Para Tailwind v4 usa css/tailwind-v4.css en su lugar.

module.exports = {
  content: [
    "./src/**/*.{html,js,jsx,ts,tsx,vue,astro,svelte}",
    "./pages/**/*.{html,js,jsx,ts,tsx,vue}",
    "./components/**/*.{html,js,jsx,ts,tsx,vue}",
    "./app/**/*.{html,js,jsx,ts,tsx,vue}",
  ],

  theme: {
    extend: {

      // ─── Colors ────────────────────────────────────────
      colors: {
        // AV Blue — brand primary
        brand: {
          50:  "#EEF2FF",
          100: "#E0E7FF",
          200: "#C7D2FE",
          300: "#A5B4FC",
          400: "#818CF8",
          500: "#3366FF",  // Primary
          600: "#2255EE",  // Hover
          700: "#1A44CC",  // Active / pressed
          800: "#1233A0",
          900: "#0D2575",
        },

        // Neutral scale (overrides Tailwind's default gray)
        neutral: {
          0:   "#FFFFFF",
          50:  "#F9FAFB",
          100: "#F3F4F6",
          200: "#E5E7EB",
          300: "#D1D5DB",
          400: "#9CA3AF",
          500: "#6B7280",
          600: "#4B5563",
          700: "#374151",
          800: "#1F2937",
          900: "#111827",
          950: "#030712",
        },

        // Feedback
        success: {
          50:  "#ECFDF5",
          100: "#D1FAE5",
          500: "#10B981",
          700: "#047857",
        },
        warning: {
          50:  "#FFFBEB",
          100: "#FEF3C7",
          500: "#F59E0B",
          700: "#B45309",
        },
        error: {
          50:  "#FEF2F2",
          100: "#FEE2E2",
          500: "#EF4444",
          700: "#B91C1C",
        },
        info: {
          50:  "#EFF6FF",
          100: "#DBEAFE",
          500: "#3B82F6",
          700: "#1D4ED8",
        },
      },

      // ─── Typography ────────────────────────────────────
      fontFamily: {
        sans: ["Inter", "system-ui", "-apple-system", "sans-serif"],
        mono: ["JetBrains Mono", "Fira Code", "monospace"],
      },

      fontSize: {
        xs:    ["0.75rem",   { lineHeight: "1rem"    }],  // 12px
        sm:    ["0.875rem",  { lineHeight: "1.25rem" }],  // 14px
        base:  ["1rem",      { lineHeight: "1.5rem"  }],  // 16px
        lg:    ["1.125rem",  { lineHeight: "1.75rem" }],  // 18px
        xl:    ["1.25rem",   { lineHeight: "1.75rem" }],  // 20px
        "2xl": ["1.5rem",    { lineHeight: "2rem"    }],  // 24px
        "3xl": ["1.875rem",  { lineHeight: "2.25rem" }],  // 30px
        "4xl": ["2.25rem",   { lineHeight: "2.5rem"  }],  // 36px
        "5xl": ["3rem",      { lineHeight: "1"       }],  // 48px
        "6xl": ["3.75rem",   { lineHeight: "1"       }],  // 60px
        "7xl": ["4.5rem",    { lineHeight: "1"       }],  // 72px
        "8xl": ["6rem",      { lineHeight: "1"       }],  // 96px
      },

      // ─── Spacing (4px base — already matches Tailwind default) ──
      // spacing is intentionally NOT overridden.
      // Tailwind's built-in scale (space-1=4px, space-4=16px...) matches
      // the AV Design System tokens exactly. Use Tailwind classes as-is.

      // ─── Border radius ─────────────────────────────────
      borderRadius: {
        none:    "0px",
        sm:      "0.125rem",   // 2px
        DEFAULT: "0.25rem",    // 4px  — radius-base
        md:      "0.375rem",   // 6px
        lg:      "0.5rem",     // 8px
        xl:      "0.75rem",    // 12px
        "2xl":   "1rem",       // 16px
        "3xl":   "1.5rem",     // 24px
        full:    "9999px",
      },

      // ─── Shadows ───────────────────────────────────────
      boxShadow: {
        xs:      "0 1px 2px 0 rgb(0 0 0 / 0.05)",
        sm:      "0 1px 3px 0 rgb(0 0 0 / 0.10), 0 1px 2px -1px rgb(0 0 0 / 0.06)",
        DEFAULT: "0 4px 6px -1px rgb(0 0 0 / 0.08), 0 2px 4px -2px rgb(0 0 0 / 0.06)",
        md:      "0 4px 6px -1px rgb(0 0 0 / 0.08), 0 2px 4px -2px rgb(0 0 0 / 0.06)",
        lg:      "0 10px 15px -3px rgb(0 0 0 / 0.10), 0 4px 6px -4px rgb(0 0 0 / 0.05)",
        xl:      "0 20px 25px -5px rgb(0 0 0 / 0.10), 0 8px 10px -6px rgb(0 0 0 / 0.04)",
        "2xl":   "0 25px 50px -12px rgb(0 0 0 / 0.25)",
        inner:   "inset 0 2px 4px 0 rgb(0 0 0 / 0.06)",
        none:    "0 0 #0000",
      },

      // ─── Transitions ───────────────────────────────────
      transitionDuration: {
        fast:   "150ms",
        base:   "200ms",
        slow:   "300ms",
        slower: "500ms",
      },
    },
  },

  plugins: [],
};
