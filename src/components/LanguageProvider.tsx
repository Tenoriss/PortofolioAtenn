"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { BilingualText, Locale } from "@/data/portfolioData";

interface LanguageContextValue {
  lang: Locale;
  setLang: (locale: Locale) => void;
  toggleLang: () => void;
  t: (text: BilingualText) => string;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: "id",
  setLang: () => {},
  toggleLang: () => {},
  t: (text) => text.id,
});

export function useLanguage() {
  return useContext(LanguageContext);
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Locale>("id");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("aten-portfolio-lang");
      if (saved === "id" || saved === "en") {
        setLangState(saved);
      }
    } catch {
      // Ignore storage access errors
    }
  }, []);

  const setLang = (next: Locale) => {
    setLangState(next);
    try {
      window.localStorage.setItem("aten-portfolio-lang", next);
      document.documentElement.lang = next;
    } catch {
      // Ignore storage access errors
    }
  };

  const toggleLang = () => {
    setLang(lang === "id" ? "en" : "id");
  };

  const t = (text: BilingualText) => text[lang];

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}
