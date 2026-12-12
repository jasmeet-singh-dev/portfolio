import { useState } from "react";

import { currentTheme, setTheme } from "../lib/theme";

export function ThemeSwitch() {
  const [theme, show] = useState(currentTheme);
  const change = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    show(next);
  };
  return (
    <button
      type="button"
      className="theme-switch"
      role="switch"
      aria-checked={theme === "dark"}
      aria-label="Dark mode"
      onClick={change}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="4.5" />
        <path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8" />
      </svg>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z" />
      </svg>
    </button>
  );
}
