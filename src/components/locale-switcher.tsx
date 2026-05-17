"use client";

import { useEffect, useState } from "react";
import { Check, ChevronDown } from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { useLocale } from "@/components/locale-provider";
import { LOCALES, type Locale } from "@/lib/i18n/translations";
import { cn } from "@/lib/utils";

export function LocaleSwitcher({ className }: { className?: string }) {
  const { locale, setLocale } = useLocale();
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const current = LOCALES.find((l) => l.code === locale) ?? LOCALES[0];
  const displayed = mounted ? current : LOCALES[0];

  const pick = (code: Locale) => {
    setLocale(code);
    setOpen(false);
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button
          type="button"
          aria-label="Select language"
          suppressHydrationWarning
          className={cn(
            "inline-flex h-8 items-center gap-1.5 rounded-md px-2 text-sm font-medium text-neutral-700 transition-colors hover:bg-neutral-100 hover:text-neutral-900 dark:text-neutral-200 dark:hover:bg-neutral-800 dark:hover:text-neutral-50",
            className
          )}
        >
          <span className="text-base leading-none" aria-hidden>
            {displayed.flag}
          </span>
          <span suppressHydrationWarning>{displayed.label}</span>
          <ChevronDown className="h-3 w-3 opacity-50" />
        </button>
      </PopoverTrigger>
      <PopoverContent align="end" className="w-32 p-1">
        {LOCALES.map((l) => {
          const isActive = l.code === locale;
          return (
            <button
              key={l.code}
              type="button"
              onClick={() => pick(l.code)}
              className={cn(
                "flex w-full items-center gap-2 rounded-sm px-2 py-1.5 text-sm transition-colors hover:bg-accent hover:text-accent-foreground",
                isActive && "font-medium"
              )}
            >
              <span className="text-base leading-none" aria-hidden>
                {l.flag}
              </span>
              <span className="flex-1 text-left">{l.label}</span>
              {isActive ? <Check className="h-3.5 w-3.5" /> : null}
            </button>
          );
        })}
      </PopoverContent>
    </Popover>
  );
}
