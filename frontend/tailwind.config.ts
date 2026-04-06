import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: "#161617",
        "navy-dark": "#000000",
        "card-bg": "#1c1c1e",
        "card-border": "#2c2c2e",
        accent: "#5b9de3",
        "accent-hover": "#4a85cc",
      },
      fontFamily: {
        sans: ["-apple-system", "BlinkMacSystemFont", "SF Pro Display", "SF Pro Text", "Helvetica Neue", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
