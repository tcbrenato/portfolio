import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import { Providers } from "@/components/Providers";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

/**
 * Métadonnées volontairement neutres : l'aperçu WhatsApp d'un lien privé
 * ne dévoile ni la question, ni les prénoms, ni les photos.
 */
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "WillYou", template: "%s · WillYou" },
  description: "Une surprise t'attend.",
  applicationName: "WillYou",
  openGraph: {
    type: "website",
    siteName: "WillYou",
    title: "WillYou",
    description: "Une surprise t'attend.",
    locale: "fr_FR",
  },
  twitter: { card: "summary_large_image", title: "WillYou", description: "Une surprise t'attend." },
  formatDetection: { telephone: false, email: false, address: false },
};

export const viewport: Viewport = {
  themeColor: "#0e0b0c",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" className={`${cormorant.variable} ${inter.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
