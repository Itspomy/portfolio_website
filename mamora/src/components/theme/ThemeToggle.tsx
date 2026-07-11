"use client";

import { FaMoon, FaSun } from "react-icons/fa6";
import { useTheme } from "./ThemeProvider";
import { cn } from "@/lib/utils";

export function ThemeToggle({ className }: { className?: string }) {
  const { toggleTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Toggle dark mode"
      className={cn(
        "relative inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface text-foreground transition-colors hover:bg-secondary/10 hover:text-secondary",
        className
      )}
    >
      {/* Icons are driven by the `.dark` class to avoid hydration mismatches. */}
      <FaMoon className="h-4 w-4 dark:hidden" />
      <FaSun className="hidden h-4 w-4 dark:block" />
    </button>
  );
}
