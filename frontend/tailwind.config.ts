import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        noir: {
          black: "#0a0a0a",
          background: "#131313",
          surfaceLow: "#1c1b1b",
          surface: "#201f1f",
          surfaceHigh: "#2a2a2a",
          surfaceHighest: "#353534",
          text: "#e5e2e1",
          muted: "#d1c5ac",
          outline: "#4e4633",
          gold: "#f5c518",
          goldSoft: "#ffe5a0",
        },
      },
      fontFamily: {
        display: ["var(--font-bebas-neue)", "Impact", "sans-serif"],
        sans: ["var(--font-dm-sans)", "Arial", "sans-serif"],
      },
      boxShadow: {
        glow: "0 10px 30px rgba(245, 197, 24, 0.15)",
        "glow-strong": "0 18px 44px rgba(245, 197, 24, 0.22)",
      },
      maxWidth: {
        screenNoir: "1440px",
      },
      borderRadius: {
        noir: "4px",
        "noir-lg": "8px",
      },
      keyframes: {
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        fadeLift: {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        shimmer: "shimmer 1.8s linear infinite",
        fadeLift: "fadeLift 520ms ease-out both",
      },
    },
  },
  plugins: [],
};

export default config;
