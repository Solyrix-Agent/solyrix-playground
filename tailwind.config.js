/** @type {import('tailwindcss').Config} */

const colors = require("tailwindcss/colors");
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
  "green",
  "cyan",
  "amber",
  "violet",
  "blue",
  "rose",
  "pink",
  "teal",
  "red",
  "solyrix",
  "navy",
  "cream",
  "gold",
  "emerald",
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

// Solyrix Brand Color Palette with full shade scales
const solyrixColors = {
  // Primary Blue #5271FF
  solyrix: {
    50: "#eef1ff",
    100: "#dfe5ff",
    200: "#c5ceff",
    300: "#a1afff",
    400: "#7b87ff",
    500: "#5271FF",
    600: "#3d4ff5",
    700: "#3140d8",
    800: "#2a37ae",
    900: "#283489",
    950: "#181e50",
  },
  // Deep Navy #001A8F
  navy: {
    50: "#e6f0ff",
    100: "#cce0ff",
    200: "#99c2ff",
    300: "#66a3ff",
    400: "#3385ff",
    500: "#0066ff",
    600: "#0052cc",
    700: "#003d99",
    800: "#001A8F",
    900: "#001466",
    950: "#000a33",
  },
  // Cream #FAF7E8
  cream: {
    50: "#FEFDFB",
    100: "#FDFCF6",
    200: "#FCF9EE",
    300: "#FAF7E8",
    400: "#F5EED5",
    500: "#EFE5C2",
    600: "#E5D7A5",
    700: "#D4C180",
    800: "#B39F5C",
    900: "#8A7A47",
    950: "#5C5130",
  },
  // Gold #D4B483
  gold: {
    50: "#fbf7f0",
    100: "#f5edd9",
    200: "#ead8b3",
    300: "#D4B483",
    400: "#c9a265",
    500: "#b8894a",
    600: "#a3723f",
    700: "#885a36",
    800: "#6f4932",
    900: "#5c3d2b",
    950: "#331f15",
  },
  // Emerald #06725B
  emerald: {
    50: "#ecfdf7",
    100: "#d1faea",
    200: "#a7f3d7",
    300: "#6ee7bf",
    400: "#34d3a3",
    500: "#10b98a",
    600: "#06725B",
    700: "#05604d",
    800: "#074c3e",
    900: "#073f34",
    950: "#02231d",
  },
};

const customColors = {
  cyan: colors.cyan,
  green: colors.green,
  amber: colors.amber,
  violet: colors.violet,
  blue: colors.blue,
  rose: colors.rose,
  pink: colors.pink,
  teal: colors.teal,
  red: colors.red,
  ...solyrixColors,
};

let customShadows = {};
let shadowNames = [];
let textShadows = {};
let textShadowNames = [];

for (const [name, color] of Object.entries(customColors)) {
  customShadows[`${name}`] = `0px 0px 10px ${color["500"]}`;
  customShadows[`lg-${name}`] = `0px 0px 20px ${color["600"]}`;
  textShadows[`${name}`] = `0px 0px 4px ${color["700"]}`;
  textShadowNames.push(`drop-shadow-${name}`);
  shadowNames.push(`shadow-${name}`);
  shadowNames.push(`shadow-lg-${name}`);
  shadowNames.push(`hover:shadow-${name}`);
}

const safelist = [
  "bg-black",
  "bg-white",
  "transparent",
  "object-cover",
  "object-contain",
  ...shadowNames,
  ...textShadowNames,
  ...shades.flatMap((shade) => [
    ...colorList.flatMap((color) => [
      ...uiElements.flatMap((element) => [`${element}-${color}-${shade}`]),
    ]),
  ]),
];

module.exports = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    colors: {
      transparent: "transparent",
      current: "currentColor",
      black: colors.black,
      white: colors.white,
      gray: colors.neutral,
      ...customColors,
    },
    extend: {
      dropShadow: {
        ...textShadows,
        glow: "0 0 20px rgba(82, 113, 255, 0.5)",
        "glow-lg": "0 0 40px rgba(82, 113, 255, 0.4)",
        "glow-gold": "0 0 20px rgba(212, 180, 131, 0.5)",
      },
      boxShadow: {
        ...customShadows,
        glass: "0 8px 32px 0 rgba(0, 26, 143, 0.15)",
        "glass-lg": "0 16px 48px 0 rgba(0, 26, 143, 0.2)",
        premium: "0 25px 50px -12px rgba(82, 113, 255, 0.25)",
      },
      backdropBlur: {
        xs: "2px",
      },
      keyframes: {
        "fade-in-out": {
          "0%": { opacity: "0" },
          "20%": { opacity: "1" },
          "80%": { opacity: "1" },
          "100%": { opacity: "0" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        glow: {
          "0%, 100%": { boxShadow: "0 0 20px rgba(82, 113, 255, 0.3)" },
          "50%": { boxShadow: "0 0 40px rgba(82, 113, 255, 0.6)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
      },
      animation: {
        "fade-in-out": "fade-in-out 1s ease-in-out",
        shimmer: "shimmer 2s linear infinite",
        glow: "glow 2s ease-in-out infinite",
        float: "float 3s ease-in-out infinite",
      },
    },
  },
  plugins: [],
  safelist,
};
