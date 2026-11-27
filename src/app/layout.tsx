import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import Providers from "./providers";
import { INSTAGRAM_URL, SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/common/seo/site";
import { portuguesBr } from "@/data/translations/portuguesBr";

import "@/assets/styles/globals.css";

const inter = Inter({ subsets: ["latin"] });

const TITLE = "Brasoul Beauty Care | Cosméticos capilares naturais da Amazônia";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: TITLE, template: `%s | ${SITE_NAME}` },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: [
    "Brasoul",
    "Brasoul Beauty Care",
    "cosméticos capilares",
    "haircare profissional",
    "alinhamento térmico",
    "aminoplastia",
    "reconstrução capilar",
    "tratamento capilar",
    "cabelos danificados",
    "antifrizz",
    "ingredientes da Amazônia",
    "cruelty free",
    "Radiant",
    "Sublime",
    "Regener",
    "Renew",
    "Cure",
    "Booster",
    "Daily Glow",
    "Brazilian haircare",
  ],
  authors: { name: "TYOU Tecnologia", url: "https://www.instagram.com/tyoutecnologia/" },
  creator: "TYOU Tecnologia",
  publisher: SITE_NAME,
  icons: "/favicon.png",
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  openGraph: {
    type: "website",
    url: "/",
    siteName: SITE_NAME,
    title: TITLE,
    description: SITE_DESCRIPTION,
    locale: "pt_BR",
    alternateLocale: ["en_US", "es_ES", "fr_FR", "ar_SA"],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: SITE_DESCRIPTION,
  },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#B38E46",
};

/** Organization + WebSite structured data (schema.org) for search engines. */
const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      url: SITE_URL,
      logo: `${SITE_URL}/favicon.png`,
      description: SITE_DESCRIPTION,
      sameAs: [INSTAGRAM_URL],
      contactPoint: {
        "@type": "ContactPoint",
        telephone: `+${portuguesBr.telephone}`,
        contactType: "customer service",
        availableLanguage: ["Portuguese", "English", "Spanish", "French", "Arabic"],
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      inLanguage: "pt-BR",
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    // The visitor can switch language on the page; LanguageProvider keeps `lang` in sync.
    <html lang="pt-BR">
      <body className={inter.className}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
