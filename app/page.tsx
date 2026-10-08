"use client";

import { useLanguage } from "./i18n/language-provider";

export default function Home() {
  const { t } = useLanguage();
  return (
    <main>
      <h1>{t.appTitle}</h1>
      <p>{t.description}</p>
    </main>
  );
}
