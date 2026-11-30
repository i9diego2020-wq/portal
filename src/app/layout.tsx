import type { Metadata } from "next";
import { Newsreader, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const newsreader = Newsreader({
  subsets: ["latin"],
  variable: "--font-newsreader",
  display: "swap",
  style: ["normal", "italic"],
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    template: "%s - Peter Port Solucoes",
    default: "Portal Info BR - Peter Port Solucoes",
  },
  description: "Portal independente com publicação diária de análises e artigos aprofundados sobre tecnologia, economia, saúde, turismo, educação e sociedade. Peter Port Solucoes Digitais 40088094000117.",
  metadataBase: new URL("https://portalinfobr.cc"),
  alternates: {
    canonical: "https://portalinfobr.cc",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "Portal Info BR - Peter Port Solucoes",
    description: "Análises aprofundadas e artigos diários sobre tecnologia, finanças, saúde e bem-estar. Peter Port Solucoes Digitais 40088094000117.",
    url: "https://portalinfobr.cc",
    siteName: "Portal Info BR",
    locale: "pt_BR",
    type: "website",
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || "",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "NewsMediaOrganization",
        "@id": "https://portalinfobr.cc/#organization",
        "name": "Portal Info BR",
        "url": "https://portalinfobr.cc",
        "logo": {
          "@type": "ImageObject",
          "url": "https://portalinfobr.cc/icon.png",
          "caption": "Portal Info BR"
        },
        "legalName": "Peter Port Solucoes Digitais",
        "taxID": "40088094000117"
      },
      {
        "@type": "WebSite",
        "@id": "https://portalinfobr.cc/#website",
        "url": "https://portalinfobr.cc",
        "name": "Portal Info BR",
        "publisher": {
          "@id": "https://portalinfobr.cc/#organization"
        },
        "potentialAction": {
          "@type": "SearchAction",
          "target": "https://portalinfobr.cc/busca?q={search_term_string}",
          "query-input": "required name=search_term_string"
        }
      }
    ]
  };

  return (
    <html
      lang="pt-BR"
      className={`${newsreader.variable} ${plusJakarta.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col font-sans bg-white text-slate-900">
        {children}
      </body>
    </html>
  );
}
