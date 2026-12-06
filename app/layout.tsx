import React from "react";
import type { Metadata } from "next";
import "@/styles/globals.css";
import "@/styles/components.css";
import "@/styles/App.css";
import Providers from "@/components/Providers";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import AuthModal from "@/components/AuthModal";
import AssetPreloader from "@/components/AssetPreloader";
import SeoJsonLd from "@/components/SeoJsonLd";

import Script from "next/script";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Analytics } from "@vercel/analytics/next";

export const metadata: Metadata = {
  metadataBase: new URL("https://tears.co.in"),
  title: {
    default: "TEARS Hot Sauce | Best Artisanal Lacto-Fermented Hot Sauce in India",
    template: "%s | TEARS Hot Sauce",
  },
  description:
    "Discover TEARS — India's premier small-batch lacto-fermented hot sauce. 100% natural craft chilli sauces (Green, Wild, Glitch, Spike, ALT, Blud, M△M) made for bold flavor and clean heat. Shop hot sauce online with pan-India delivery.",
  keywords: [
    "hot sauce",
    "best hot sauce in India",
    "buy hot sauce online India",
    "artisanal hot sauce",
    "lacto-fermented hot sauce",
    "natural hot sauce",
    "craft chilli sauce",
    "small batch hot sauce",
    "gourmet hot sauce India",
    "spicy chilli sauce",
    "TEARS hot sauce",
    "green chilli hot sauce",
    "fermented chilli sauce",
    "mango chilli hot sauce",
  ],
  authors: [{ name: "TEARS Hot Sauce", url: "https://tears.co.in" }],
  creator: "TEARS Hot Sauce",
  publisher: "TEARS Hot Sauce",
  category: "Food & Drink",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://tears.co.in",
    siteName: "TEARS Hot Sauce",
    title: "TEARS Hot Sauce | Artisanal Lacto-Fermented Hot Sauce India",
    description:
      "Small-batch, 100% natural lacto-fermented hot sauces crafted in India. Bold chilli flavor, real fruits & herbs, zero preservatives. Feel the heat that heals.",
    images: [
      {
        url: "/assets/products/wild/1.jpg",
        width: 1200,
        height: 630,
        alt: "TEARS Artisanal Hot Sauce Collection",
      },
      {
        url: "/assets/logo.png",
        width: 512,
        height: 512,
        alt: "TEARS Hot Sauce Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "TEARS Hot Sauce | Best Artisanal Hot Sauce in India",
    description:
      "100% natural, small-batch lacto-fermented hot sauces. Shop Green, Wild, Glitch, Spike, ALT, Blud & M△M online.",
    images: ["/assets/products/wild/1.jpg"],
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
  icons: {
    icon: "/assets/triangle.png",
    shortcut: "/assets/triangle.png",
    apple: "/assets/triangle.png",
  },
};

const logo = "/assets/logo.png";
const gaId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "G-E7M2GZ1T96";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <SeoJsonLd />
        {/* Google Analytics (GA4) */}
        {gaId && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
              strategy="afterInteractive"
            />
            <Script id="google-analytics" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${gaId}', {
                  page_path: window.location.pathname,
                });
              `}
            </Script>
          </>
        )}

        {/* Highcharts scripts for Admin Dashboard */}
        <Script src="https://code.highcharts.com/highcharts.js" />
        <Script src="https://code.highcharts.com/highcharts-more.js" />
        <Script src="https://code.highcharts.com/modules/exporting.js" />
        <Script src="https://code.highcharts.com/modules/export-data.js" />
        <Script src="https://code.highcharts.com/modules/accessibility.js" />
        
        <Providers>
          <AuthModal />
          <AssetPreloader />
          <Navigation logo={logo} />
          <main>{children}</main>
          <Footer logo={logo} />
          <SpeedInsights />
          <Analytics />
        </Providers>
      </body>
    </html>
  );
}
