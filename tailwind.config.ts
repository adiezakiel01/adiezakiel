import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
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
        canvas: "var(--canvas)",
        surface: { 1: "var(--surface-1)", 2: "var(--surface-2)" },
        hover: "var(--hover)",
        muted: "var(--muted)",
        subtle: "var(--subtle)",
        faint: "var(--faint)",
        sage: "var(--sage)",
        ochre: "var(--ochre)",
        accent: "var(--accent)",
        "accent-hover": "var(--accent-hover)",
        "on-accent": "var(--on-accent)",
        ink: { 100: "var(--ink-100)", 300: "var(--ink-300)" },

      },
      borderColor: {
        hairline: "var(--hairline)",
        "hairline-strong": "var(--hairline-strong)",
      },
    },
  },
  plugins: [],
};
export default config;
