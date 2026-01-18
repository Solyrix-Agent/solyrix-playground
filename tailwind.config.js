/** @type {import('tailwindcss').Config} */

const colors = require("tailwindcss/colors");

// Elevenlabs UI Design System - Dark-first palette with violet accents
const elevenLabsColors = {
  // Primary violet accent (matching Elevenlabs UI)
  primary: {
    50: "#f1f4ff",
    100: "#e3e8ff",
    200: "#c7d1ff",
    300: "#abbaff",
    400: "#899eff",
    500: "#5271ff",
    600: "#4763e0",
    700: "#3e55c2",
    800: "#32459e",
    900: "#27367a",
    950: "#1d285c",
  },
  // Additional accent colors for variety
  accent: {
    cyan: "#06b6d4",
    emerald: "#10b981",
    amber: "#f59e0b",
    rose: "#f43f5e",
  },
};

const shades = [
  "50",
  "100",
  "200",
  "300",
  "400",
  "500",
  "600",
  "700",
  "800",
  "900",
  "950",
];

const colorList = [
  "gray",
  "primary",
  "violet",
  "purple",
  "cyan",
  "emerald",
  "amber",
  "rose",
];

const uiElements = [
  "bg",
  "selection:bg",
  "border",
  "text",
  "hover:bg",
  "hover:border",
  "hover:text",
  "ring",
  "focus:ring",
  "from",
  "to",
  "via",
];

let customShadows = {};
let shadowNames = [];

// Create glow shadows for interactive elements
/* Glow generation removed */

const safelist = [
  "bg-black",
  "bg-white",
  "transparent",
  "object-cover",
  "object-contain",
  ...shadowNames,
  ...shades.flatMap((shade) => [
    ...colorList.flatMap((color) => [
      ...uiElements.flatMap((element) => [`${element}-${color}-${shade}`]),
    ]),
  ]),
];

module.exports = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  darkMode: "class",
  theme: {
    colors: {
      transparent: "transparent",
      current: "currentColor",
      black: colors.black,
      white: colors.white,
      gray: colors.slate,
      primary: elevenLabsColors.primary,
      violet: colors.violet,
      purple: colors.purple,
      cyan: colors.cyan,
      emerald: colors.emerald,
      amber: colors.amber,
      rose: colors.rose,
      blue: colors.blue,
      green: colors.green,
      red: colors.red,
    },
    extend: {
      dropShadow: {
        // Glows removed for flat design
      },
      boxShadow: {
        // Custom shadows removed
        glass: "0 8px 32px 0 rgba(0, 0, 0, 0.37)",
        "glass-lg": "0 16px 48px 0 rgba(0, 0, 0, 0.5)",
      },
      backdropBlur: {
        xs: "2px",
        sm: "4px",
        DEFAULT: "8px",
        md: "12px",
        lg: "16px",
        xl: "24px",
      },
      borderRadius: {
        sm: "0.375rem",
        DEFAULT: "0.5rem",
        md: "0.625rem",
        lg: "0.75rem",
        xl: "1rem",
      },
      keyframes: {
        "fade-in": {
          "0%": { opacity: "0", transform: "translateY(10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-out": {
          "0%": { opacity: "1", transform: "translateY(0)" },
          "100%": { opacity: "0", transform: "translateY(10px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        glow: {
          "0%, 100%": { opacity: "0.5", boxShadow: "0 0 20px rgba(168, 85, 247, 0.3)" },
          "50%": { opacity: "1", boxShadow: "0 0 40px rgba(168, 85, 247, 0.6)" },
        },
        pulse: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.5" },
        },
        "scale-in": {
          "0%": { transform: "scale(0.9)", opacity: "0" },
          "100%": { transform: "scale(1)", opacity: "1" },
        },
        "orb-breath": {
          "0%, 100%": { transform: "scale(1)", opacity: "0.8" },
          "50%": { transform: "scale(1.05)", opacity: "1" },
        },
      },
      animation: {
        "fade-in": "fade-in 0.3s ease-out",
        "fade-out": "fade-out 0.3s ease-out",
        shimmer: "shimmer 2s linear infinite",
        glow: "glow 2s ease-in-out infinite",
        pulse: "pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "scale-in": "scale-in 0.2s ease-out",
        "orb-breath": "orb-breath 3s ease-in-out infinite",
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic": "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
    },
  },
  plugins: [],
  safelist,
};
