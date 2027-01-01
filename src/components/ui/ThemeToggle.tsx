"use client";

import { Moon, Sun } from "lucide-react";

export function ThemeToggle() {
  function toggle() {
    const root = document.documentElement;
    const next = getComputedStyle(root).colorScheme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch { /* Storage is optional. */ }
  }

  return (
    <button className="theme" aria-label="Switch color theme" onClick={toggle} type="button">
      <Moon className="moon" size={18} aria-hidden />
      <Sun className="sun" size={19} aria-hidden />
    </button>
  );
}
