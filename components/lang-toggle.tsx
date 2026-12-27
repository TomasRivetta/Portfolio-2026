"use client";

import { useLang } from "@/lib/lang-context";

export function LangToggle() {
  const { lang } = useLang();

  return (
    <a
      href={lang === "es" ? "/en" : "/"}
      hrefLang={lang === "es" ? "en" : "es"}
      aria-label={lang === "es" ? "Switch to English" : "Cambiar a español"}
      className="px-2 py-1 text-sm text-muted transition-colors hover:text-accent"
    >
      [{lang}]
    </a>
  );
}
