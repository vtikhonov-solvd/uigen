"use client";

import { useLocale } from "@/components/locale-provider";

export default function PreviewNavbarPage() {
  const { t } = useLocale();
  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-950">
      <main className="mx-auto max-w-6xl px-6 py-12">
        <h1 className="text-2xl font-semibold text-neutral-900 dark:text-neutral-50">
          {t("previewPage.title")}
        </h1>
        <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-300">
          {t("previewPage.description")} <code>/</code>, <code>/resources</code>
          , <code>/about</code>.
        </p>
      </main>
    </div>
  );
}
