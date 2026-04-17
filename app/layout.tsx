import type { Metadata } from "next";
import "./globals.css";
import { SiteChrome } from "@/components/layout/SiteChrome";

export const metadata: Metadata = {
  title: "Bertrand Rose — Vidéaste événementiel",
  description:
    "Portfolio de Bertrand Rose, vidéaste événementiel. Recaps, captations full set, clips et aftermovies pour artistes, organisateurs et marques.",
  metadataBase: new URL("https://bertrandrose.com"),
  openGraph: {
    title: "Bertrand Rose — Vidéaste événementiel",
    description:
      "Vidéaste événementiel : recaps, captations, clips. +150 événements, +30 artistes.",
    type: "website",
    locale: "fr_FR",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr" className="h-full bg-noir text-blanc antialiased">
      <body className="min-h-full flex flex-col">
        <SiteChrome>{children}</SiteChrome>
      </body>
    </html>
  );
}
