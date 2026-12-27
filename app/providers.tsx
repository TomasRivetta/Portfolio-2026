"use client";

import { ThemeProvider } from "next-themes";
import { LangProvider } from "@/lib/lang-context";
import type { Lang } from "@/lib/dictionaries";

export function Providers({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
      <LangProvider lang={lang}>{children}</LangProvider>
    </ThemeProvider>
  );
}
