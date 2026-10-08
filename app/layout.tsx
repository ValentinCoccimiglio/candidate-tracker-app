import "./globals.css";
import Navigation from "./components/navigation";
import { LanguageProvider } from "./i18n/language-provider";
import { translations } from "./i18n/translations";

export const metadata = {
  title: translations.es.appTitle,
  description: translations.es.description,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body>
        <LanguageProvider>
          <Navigation />
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
