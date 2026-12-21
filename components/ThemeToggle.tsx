"use client";
import { useEffect, useState } from "react";
export function ThemeToggle() {
  const [dark, setDark] = useState(false);
  useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"));
  }, []);
  const toggle = () => {
    const next = !document.documentElement.classList.contains("dark");
    document.documentElement.classList.toggle("dark", next);
    setDark(next);
    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch {}
  };
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Toggle color theme"
      aria-pressed={dark}
      title="Toggle color theme"
      className="p-2 rounded-lg text-ink-300 hover:text-ink-100 transition-colors"
    >
      <svg
        className="w-5 h-5 dark:hidden"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <ellipse
          cx="12"
          cy="12"
          rx="6.5"
          ry="9"
          transform="rotate(-18 12 12)"
          fill="#54432c"
          stroke="#54432c"
          strokeWidth="1.6"
        />
        <path
          d="M12 3.5c-2.2 2.8 2.2 5.6 0 8.5s-2.2 5.6 0 8.5"
          transform="rotate(-18 12 12)"
          fill="none"
          stroke="#f4ecd9"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </svg>
      <svg
        className="w-5 h-5 hidden dark:block"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <ellipse
          cx="12"
          cy="12"
          rx="6.5"
          ry="9"
          transform="rotate(-18 12 12)"
          fill="#4a2e1b"
          stroke="#c08a5e"
          strokeWidth="1.6"
        />
        <path
          d="M12 3.5c-2.2 2.8 2.2 5.6 0 8.5s-2.2 5.6 0 8.5"
          transform="rotate(-18 12 12)"
          fill="none"
          stroke="#e6d7bc"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    </button>
  );
}
