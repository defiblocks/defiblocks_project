import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          950: "#05070D",
          900: "#0A0E1A",
          800: "#0F1420",
          700: "#161C2C",
          600: "#1E2638",
        },
        accent: {
          DEFAULT: "#7DF9D2",
          50: "#EAFFF8",
          100: "#C2FCEA",
          200: "#9BFADC",
          300: "#7DF9D2",
          400: "#3DEBB5",
          500: "#10D89A",
        },
        sky: {
          glow: "#5BC0EB",
        },
      },
      fontFamily: {
        sans: ["Geist", "system-ui", "sans-serif"],
        mono: ["'JetBrains Mono'", "ui-monospace", "monospace"],
        display: ["Geist", "system-ui", "sans-serif"],
      },
      animation: {
        "grid-pulse": "grid-pulse 8s ease-in-out infinite",
        "scroll-x": "scroll-x 40s linear infinite",
        "float": "float 6s ease-in-out infinite",
        "shimmer": "shimmer 3s linear infinite",
      },
      keyframes: {
        "grid-pulse": {
          "0%, 100%": { opacity: "0.3" },
          "50%": { opacity: "0.6" },
        },
        "scroll-x": {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "float": {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        "shimmer": {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
