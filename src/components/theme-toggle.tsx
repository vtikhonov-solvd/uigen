"use client";

import { useEffect, useState } from "react";
import { Sun, Moon, Monitor } from "lucide-react";
import { useTheme, type Theme } from "@/components/theme-provider";
import { cn } from "@/lib/utils";

const ORDER: Theme[] = ["system", "light", "dark"];

const LABELS: Record<Theme, string> = {
  system: "System",
  light: "Light",
  dark: "Dark",
};

export function ThemeToggle({ className }: { className?: string }) {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const next = () => {
    const idx = ORDER.indexOf(theme);
    setTheme(ORDER[(idx + 1) % ORDER.length]);
  };

  const Icon =
    !mounted ? Monitor : theme === "light" ? Sun : theme === "dark" ? Moon : Monitor;

  const label = mounted ? LABELS[theme] : "System";

  return (
    <button
      type="button"
      onClick={next}
      title={`Theme: ${label} (click to change)`}
      aria-label={`Theme: ${label}`}
      suppressHydrationWarning
      className={cn(
        "inline-flex h-8 w-8 items-center justify-center rounded-md text-neutral-600 transition-colors hover:bg-neutral-100 hover:text-neutral-900 dark:text-neutral-300 dark:hover:bg-neutral-800 dark:hover:text-neutral-50",
        className
      )}
    >
      <Icon className="h-4 w-4" suppressHydrationWarning />
    </button>
  );
}
