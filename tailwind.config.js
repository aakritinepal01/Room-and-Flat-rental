/** @type {import('tailwindcss').Config} */
const config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brown: {
          primary: "rgb(var(--brown-primary-rgb) / <alpha-value>)",
          dark: "rgb(var(--brown-dark-rgb) / <alpha-value>)",
          mid: "rgb(var(--brown-mid-rgb) / <alpha-value>)",
          tan: "rgb(var(--brown-tan-rgb) / <alpha-value>)",
          cream: "rgb(var(--brown-cream-rgb) / <alpha-value>)",
          amber: "rgb(var(--brown-amber-rgb) / <alpha-value>)",
          text: "rgb(var(--brown-text-rgb) / <alpha-value>)",
          muted: "rgb(var(--brown-muted-rgb) / <alpha-value>)",
          error: "rgb(var(--brown-error-rgb) / <alpha-value>)",
          success: "rgb(var(--brown-success-rgb) / <alpha-value>)",
        },
        "warm-white": "rgb(var(--warm-white-rgb) / <alpha-value>)",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Arial", "sans-serif"],
        serif: ["var(--font-lora)", "Georgia", "serif"],
      },
      boxShadow: {
        brown: "0 4px 24px rgba(200, 90, 50, 0.10)",
        "brown-lg": "0 12px 48px rgba(200, 90, 50, 0.16)",
      },
    },
  },
  plugins: [],
};

export default config;
