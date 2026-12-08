import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        canvas: "#F7FAF9",
        surface: "#FFFFFF",
        teal: {
          primary: "#073D45",
          secondary: "#167C82",
          deep: "#04282E",
        },
        mint: {
          soft: "#DFF5EA",
          glow: "#C6EFE0",
        },
        pastel: {
          green: "#E9F6D9",
          lime: "#D8EEBE",
        },
        muted: "#71858A",
        line: "#DFEAE7",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "-apple-system", "sans-serif"],
        display: ["var(--font-display)", "system-ui", "-apple-system", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      boxShadow: {
        editorial: "0 20px 60px -24px rgba(7, 61, 69, 0.08), 0 2px 10px -3px rgba(7, 61, 69, 0.04)",
        card: "0 8px 30px -12px rgba(7, 61, 69, 0.07), 0 1px 3px rgba(7, 61, 69, 0.03)",
        cardHover: "0 22px 48px -16px rgba(7, 61, 69, 0.13), 0 4px 12px rgba(22, 124, 130, 0.06)",
        pill: "0 10px 30px -8px rgba(7, 61, 69, 0.14)",
      },
      backgroundImage: {
        "editorial-grid":
          "linear-gradient(to right, rgba(7, 61, 69, 0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(7, 61, 69, 0.045) 1px, transparent 1px)",
        "editorial-grid-fine":
          "linear-gradient(to right, rgba(22, 124, 130, 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(22, 124, 130, 0.05) 1px, transparent 1px)",
      },
    },
  },
  plugins: [],
};

export default config;
