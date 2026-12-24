"use client";

import { useEffect, useState } from "react";

const STORAGE_KEY = "eu-theme";

function applyTheme(isLight: boolean) {
  const root = document.documentElement;
  root.classList.toggle("light", isLight);
  root.classList.toggle("dark", !isLight);
}

export function ThemeToggle() {
  const [light, setLight] = useState(false);

  // Start from the saved choice, or default to dark if nothing saved.
  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    const isLight = saved === "light";
    applyTheme(isLight);
    setLight(isLight);
  }, []);

  function toggleTheme() {
    const next = !light;
    applyTheme(next);
    window.localStorage.setItem(STORAGE_KEY, next ? "light" : "dark");
    setLight(next);
  }

  return (
    <button
      type="button"
      className="themeToggle"
      onClick={toggleTheme}
      aria-label={light ? "Switch to dark mode" : "Switch to light mode"}
      aria-pressed={light}
      title={light ? "Switch to dark mode" : "Switch to light mode"}
    >
      {light ? (
        <svg
          className="themeIconSvg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />
        </svg>
      ) : (
        <svg
          className="themeIconSvg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2.5M12 19.5V22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M2 12h2.5M19.5 12H22M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8" />
        </svg>
      )}
    </button>
  );
}
