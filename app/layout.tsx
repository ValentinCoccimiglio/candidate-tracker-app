import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "Candidate Tracker",
  description: "Day 6 project",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <nav>
          <Link href="/">Home</Link>
          <Link href="/candidates">Candidates</Link>
        </nav>

        {children}
      </body>
    </html>
  );
}