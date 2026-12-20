"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/components/ThemeProvider";

export function ThemeToggle({ compact = false }: { compact?: boolean }) {
  const { theme, setTheme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  if (compact) {
    const label = isDark ? "Activer le mode clair" : "Activer le mode sombre";
    return (
      <button
        type="button"
        className="btn-secondary h-10 w-10 p-0"
        aria-label={label}
        title={label}
        onClick={toggleTheme}
      >
        {isDark ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
      </button>
    );
  }

  return (
    <div
      className="flex items-center gap-1 rounded-xl border border-border bg-background/60 p-1"
      role="group"
      aria-label="Apparence du site"
    >
      <button
        type="button"
        aria-pressed={!isDark}
        onClick={() => setTheme("light")}
        className={`btn flex-1 px-3 py-2 text-xs ${!isDark ? "bg-accent text-background" : "text-muted hover:text-ink"}`}
      >
        <Sun size={15} aria-hidden="true" /> Clair
      </button>
      <button
        type="button"
        aria-pressed={isDark}
        onClick={() => setTheme("dark")}
        className={`btn flex-1 px-3 py-2 text-xs ${isDark ? "bg-accent text-background" : "text-muted hover:text-ink"}`}
      >
        <Moon size={15} aria-hidden="true" /> Sombre
      </button>
    </div>
  );
}
