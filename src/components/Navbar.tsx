"use client";

import { useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "@/components/theme-toggle";
import { LocaleSwitcher } from "@/components/locale-switcher";
import { useLocale, type TranslationKey } from "@/components/locale-provider";

type TabId = "home" | "resources" | "aboutUs";

const TABS: { id: TabId; href: string; labelKey: TranslationKey }[] = [
  { id: "home", href: "/", labelKey: "navbar.home" },
  { id: "resources", href: "/resources", labelKey: "navbar.resources" },
  { id: "aboutUs", href: "/about", labelKey: "navbar.aboutUs" },
];

interface NavbarProps {
  activeTab?: TabId;
  onTabChange?: (id: TabId) => void;
}

export function Navbar({ activeTab, onTabChange }: NavbarProps) {
  const { t } = useLocale();
  const [internalActive, setInternalActive] = useState<TabId>("home");
  const current = activeTab ?? internalActive;

  return (
    <nav className="w-full border-b border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-950">
      <div className="relative mx-auto flex h-14 max-w-6xl items-center justify-between px-6">
        <span className="text-base font-semibold tracking-tight text-neutral-900 dark:text-neutral-50">
          UIGen
        </span>
        <ul className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center gap-1">
          {TABS.map((tab) => {
            const isActive = tab.id === current;
            return (
              <li key={tab.id}>
                <Link
                  href={tab.href}
                  onClick={() => {
                    setInternalActive(tab.id);
                    onTabChange?.(tab.id);
                  }}
                  className={cn(
                    "rounded-md px-3 py-1.5 text-sm font-medium transition-colors",
                    isActive
                      ? "bg-neutral-900 text-white dark:bg-neutral-50 dark:text-neutral-900"
                      : "text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900 dark:text-neutral-300 dark:hover:bg-neutral-800 dark:hover:text-neutral-50"
                  )}
                >
                  {t(tab.labelKey)}
                </Link>
              </li>
            );
          })}
        </ul>
        <div className="flex items-center gap-1">
          <ThemeToggle />
          <LocaleSwitcher />
        </div>
      </div>
    </nav>
  );
}
