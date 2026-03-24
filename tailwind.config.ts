import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        sage: {
          DEFAULT: "#7B9669",
          mid: "#6C8480",
          light: "#BAC8B1",
          pale: "#D4E0CE",
        },
        forest: "#404E3B",
        verdana: {
          bg: "#E8EDEA",
          bg2: "#DDE5DF",
          white: "#F4F7F4",
          dark: "#1C1C1A",
        },
      },
      fontFamily: {
        display: ["Space Grotesk", "sans-serif"],
        body: ["DM Sans", "sans-serif"],
      },
      keyframes: {
        gemGlow: {
          "0%,100%": { boxShadow: "0 0 8px rgba(123,150,105,1), 0 0 16px rgba(123,150,105,.5)" },
          "50%": { boxShadow: "0 0 14px rgba(123,150,105,1), 0 0 28px rgba(123,150,105,.7), 0 0 40px rgba(186,200,177,.3)" },
        },
        heroFloat: {
          "0%,100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-16px)" },
        },
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
        orbDrift: {
          "0%,100%": { transform: "translate(0,0)" },
          "33%": { transform: "translate(30px,-20px)" },
          "66%": { transform: "translate(-20px,25px)" },
        },
        scrollRow: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
      },
      animation: {
        gemGlow: "gemGlow 2.5s ease-in-out infinite",
        heroFloat: "heroFloat 7s ease-in-out infinite",
        marquee: "marquee 26s linear infinite",
        orbDrift: "orbDrift 10s ease-in-out infinite",
        scrollRow: "scrollRow 22s linear infinite",
        "orbDrift-rev": "orbDrift 12s ease-in-out infinite reverse",
      },
    },
  },
  plugins: [],
};

export default config;
