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
        background: "var(--background)",
        foreground: "var(--foreground)",
        canvas: "#171512",
        surface: { 1: "#1e1b17", 2: "#25211b" },
        hover: "#2c2720",
        sand: { 100: "#ece3d2", 300: "#c9bda6" },
        muted: "#b3a892",
        subtle: "#8f8574",
        faint: "#6f6759",
        sage: "#98d472",
        ochre: "#e0b15f",
        accent: "#4166f2",
        "accent-hover": "#3355e6",
      },
      borderColor: {
        hairline: "rgba(236,227,210,0.10)",
        "hairline-strong": "rgba(236,227,210,0.18)",
      },
    },
  },
  plugins: [],
};
export default config;
