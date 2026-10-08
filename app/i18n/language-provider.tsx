"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { translations, type Language } from "./translations";

const STORAGE_KEY = "candidate-tracker-language";
const LanguageContext = createContext<{
  language: Language;
  setLanguage: (language: Language) => void;
  t: (typeof translations)[Language];
} | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  // The server and first client render both use Spanish to avoid hydration mismatch.
  const [language, setLanguage] = useState<Language>("es");
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    /* eslint-disable react-hooks/set-state-in-effect */
    // Synchronize with browser storage only after mounting.
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "es" || saved === "en") setLanguage(saved);
    } catch {
      // Continue with Spanish if storage is unavailable.
    }
    setIsLoaded(true);
    /* eslint-enable react-hooks/set-state-in-effect */
  }, []);

  useEffect(() => {
    if (!isLoaded) return;
    document.documentElement.lang = language;
    document.title = translations[language].appTitle;
    document.querySelector('meta[name="description"]')?.setAttribute(
      "content", translations[language].description
    );
    try {
      localStorage.setItem(STORAGE_KEY, language);
    } catch {
      // Switching languages still works when the preference cannot be saved.
    }
  }, [language, isLoaded]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t: translations[language] }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage requires LanguageProvider");
  return context;
}
