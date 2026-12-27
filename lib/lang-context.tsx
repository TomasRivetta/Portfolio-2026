"use client";

import { createContext, useContext, useMemo } from "react";
import { dictionaries, type Dictionary, type Lang } from "./dictionaries";

type LangContextValue = {
  lang: Lang;
  t: Dictionary;
};

const LangContext = createContext<LangContextValue | null>(null);

export function LangProvider({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  const value = useMemo<LangContextValue>(() => ({ lang, t: dictionaries[lang] }), [lang]);

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useLang() {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error("useLang must be used within LangProvider");
  return ctx;
}
