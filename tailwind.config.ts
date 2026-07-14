import type { Config } from "tailwindcss";

/**
 * Tailwind theme extension.
 *
 * Every custom token here is named after its Figma token path
 * (see src/styles/tokens.css for the underlying CSS variables and
 * confirmed-vs-inferred provenance notes) so class names stay
 * traceable back to the design source, e.g.:
 *
 *   bg-fill-interactive-button-primary-default
 *   text-text-secondary
 *   rounded-interactive-circular
 */
export default {
  darkMode: ["class"],
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        fill: {
          "interactive-button-primary-default": "var(--color-fill-interactive-button-primary-default)",
          "interactive-button-primary-hover": "var(--color-fill-interactive-button-primary-hover)",
          "interactive-button-primary-active": "var(--color-fill-interactive-button-primary-active)",
          "interactive-button-secondary-default": "var(--color-fill-interactive-button-secondary-default)",
          "section-primary": "var(--color-fill-section-primary)",
          "container-secondary": "var(--color-fill-container-secondary)",
          "illustration-bg": "var(--color-fill-illustration-bg)",
          disabled: "var(--color-fill-disabled)",
        },
        text: {
          primary: "var(--color-text-primary)",
          secondary: "var(--color-text-secondary)",
          tertiary: "var(--color-text-tertiary)",
          "primary-inverse": "var(--color-text-primary-inverse)",
          brand: "var(--color-text-brand)",
          disabled: "var(--color-text-disabled)",
        },
        stroke: {
          "container-primary": "var(--color-stroke-container-primary)",
          "container-light": "var(--color-stroke-container-light)",
          "interactive-brand-default": "var(--color-stroke-interactive-brand-default)",
          "interactive-secondary-default": "var(--color-stroke-interactive-secondary-default)",
        },
      },
      borderRadius: {
        "interactive-circular": "var(--radius-interactive-circular)",
        "interactive-xs": "var(--radius-interactive-xs)",
        "container-2xs": "var(--radius-container-2xs)",
        "container-xs": "var(--radius-container-xs)",
        "container-sm": "var(--radius-container-sm)",
      },
      fontFamily: {
        heading: "var(--font-family-heading)",
        body: "var(--font-family-body)",
        caption: "var(--font-family-caption)",
      },
      fontSize: {
        h5: ["var(--font-size-h5)", { lineHeight: "var(--line-height-h5)" }],
        h6: ["var(--font-size-h6)", { lineHeight: "var(--line-height-h6)" }],
        b1: ["var(--font-size-b1)", { lineHeight: "var(--line-height-b1)" }],
        b2: ["var(--font-size-b2)", { lineHeight: "var(--line-height-b2)" }],
        c1: ["var(--font-size-c1)", { lineHeight: "var(--line-height-c1)" }],
        c2: ["var(--font-size-c2)", { lineHeight: "var(--line-height-c2)" }],
      },
      spacing: {
        "inset-2xs": "var(--space-inset-interactive-2xs)",
        "inset-xs": "var(--space-inset-interactive-xs)",
        "inset-sm": "var(--space-inset-interactive-sm)",
        "inset-md": "var(--space-inset-interactive-md)",
        "inset-lg": "var(--space-inset-interactive-lg)",
        "inset-xl": "var(--space-inset-interactive-xl)",
        "inset-container-2xs": "var(--space-inset-container-2xs)",
        "inset-container-xs": "var(--space-inset-container-xs)",
        "inset-container-sm": "var(--space-inset-container-sm)",
        "inset-container-md": "var(--space-inset-container-md)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "helper-pulse": {
          "0%, 100%": { transform: "scale(1)", opacity: "1" },
          "50%": { transform: "scale(1.06)", opacity: "0.7" },
        },
        "banner-in": {
          "0%": { opacity: "0", transform: "translateY(16px) scale(0.98)" },
          "100%": { opacity: "1", transform: "translateY(0) scale(1)" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "fade-up": "fade-up 0.4s ease-out both",
        "helper-pulse": "helper-pulse 2.6s ease-in-out infinite",
        "banner-in": "banner-in 0.45s cubic-bezier(0.16, 1, 0.3, 1) both",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;
