"use client";

import Link from "next/link";
import { useLanguage } from "../i18n/language-provider";

export default function Navigation() {
  const { language, setLanguage, t } = useLanguage();

  return (
    <nav aria-label={t.navigation}>
      <Link href="/">{t.home}</Link>
      <Link href="/candidates">{t.candidates}</Link>
      <span className="language-control">
        <label htmlFor="language">{t.language}</label>
        <select
          id="language"
          value={language}
          onChange={(event) => {
            const value = event.target.value;
            if (value === "es" || value === "en") setLanguage(value);
          }}
        >
          <option value="es" lang="es">Español</option>
          <option value="en" lang="en">English</option>
        </select>
      </span>
    </nav>
  );
}
