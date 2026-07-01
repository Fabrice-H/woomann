import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import { Providers } from "@/providers/Providers";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant-garamond",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "WOOMAAN | Maison de prêt-à-porter féminin",
  description:
    "WOOMAAN habille la femme actuelle — dynamique, forte, audacieuse et fière. Des créations d'exception, façonnées dans des matières nobles à Abidjan, Côte d'Ivoire.",
  keywords: [
    "mode africaine",
    "prêt-à-porter féminin",
    "tailleurs Abidjan",
    "robes africaines",
    "mode ivoirienne",
    "WOOMAAN",
    "créations sur-mesure",
    "fashion Côte d'Ivoire",
  ],
  openGraph: {
    title: "WOOMAAN | L'élégance qui impose le respect",
    description:
      "Maison ivoirienne de prêt-à-porter féminin. Des créations d'exception pour la femme de pouvoir.",
    locale: "fr_CI",
    type: "website",
    siteName: "WOOMAAN",
  },
  twitter: {
    card: "summary_large_image",
    title: "WOOMAAN | L'élégance qui impose le respect",
    description: "Maison ivoirienne de prêt-à-porter féminin.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${cormorant.variable} ${manrope.variable}`}>
      <body className="min-h-screen antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
