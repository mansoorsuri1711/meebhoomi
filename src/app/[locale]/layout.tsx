import type { Metadata, Viewport } from "next";
import { Noto_Sans_Devanagari, Outfit, Syne } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import Script from "next/script";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import DeferredStyles from "@/components/DeferredStyles";
import ScrollToTopWrapper from "@/components/ScrollToTopWrapper";
import WebVitalsTracker from "@/components/WebVitalsTracker";
import { MobileMenuProvider } from "@/components/MobileMenuProvider";
import { locales } from "@/i18n/config";
import { requireLocale } from "@/i18n/locale";
import { hreflangLanguages, localeUrl, ogLocale } from "@/lib/i18n-format";
import {
  LOGO_IMAGE,
  OG_IMAGE,
  SITE_NAME,
  SITE_ORIGIN,
} from "@/lib/site";

const outfit = Outfit({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  // block = hold text invisible until the real font is ready (no system-font flash)
  display: "block",
  variable: "--font-outfit",
  preload: true,
  adjustFontFallback: true,
  fallback: ["system-ui", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "sans-serif"],
});

const syne = Syne({
  subsets: ["latin", "latin-ext"],
  weight: ["600", "700", "800"],
  display: "block",
  variable: "--font-syne",
  preload: true,
  adjustFontFallback: true,
  fallback: ["system-ui", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "sans-serif"],
});

const notoDevanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-noto-deva",
  preload: true,
  adjustFontFallback: true,
});
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: "#0088E8",
  viewportFit: "cover",
  interactiveWidget: "resizes-visual",
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

/** Unknown `[locale]` values 404 at the router instead of executing the page. */
export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const locale = requireLocale((await params).locale);
  const t = await getTranslations({ locale, namespace: "Meta" });

  return {
    metadataBase: new URL(SITE_ORIGIN),
    title: {
      default: t("homeTitle"),
      template: `%s | ${SITE_NAME}`,
    },
    description: t("homeDescription"),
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
      icon: [
        { url: "/favicon.ico", type: "image/x-icon", sizes: "any" },
        { url: "/favicon.ico", type: "image/x-icon", sizes: "256x256" },
        { url: "/meebhoomi-ap.webp", type: "image/webp", sizes: "512x512" },
      ],
      apple: [{ url: "/meebhoomi-ap.webp", sizes: "180x180" }],
      shortcut: [{ url: "/favicon.ico", type: "image/x-icon" }],
    },
    alternates: {
      canonical: localeUrl(locale, "/"),
      languages: hreflangLanguages("/"),
    },
    openGraph: {
      title: t("homeTitle"),
      description: t("homeDescription"),
      url: localeUrl(locale, "/"),
      siteName: SITE_NAME,
      locale: ogLocale(locale),
      alternateLocale: locale === "hi" ? ["en_IN"] : ["hi_IN"],
      type: "website",
      images: [
        { url: OG_IMAGE, width: 1200, height: 630, alt: SITE_NAME },
        {
          url: `${SITE_ORIGIN}/feature/og-image-square.webp`,
          width: 512,
          height: 512,
          alt: SITE_NAME,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: t("homeTitle"),
      description: t("homeDescription"),
      images: [
        {
          url: `${SITE_ORIGIN}/feature/twitter-card.webp`,
          width: 1200,
          height: 600,
          alt: SITE_NAME,
        },
      ],
    },
    applicationName: SITE_NAME,
    category: "Government",
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const locale = requireLocale((await params).locale);

  setRequestLocale(locale);
  const messages = await getMessages();

  return (
    <html
      lang={locale === "hi" ? "hi" : "en"}
      className={`${outfit.variable} ${syne.variable} ${notoDevanagari.variable} ${
        locale === "hi" ? notoDevanagari.className : outfit.className
      }`}
      suppressHydrationWarning
    >
      <head>
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <link rel="icon" href="/favicon.ico" type="image/x-icon" sizes="any" />
        <link rel="icon" href="/favicon.ico" type="image/x-icon" sizes="256x256" />
        <link rel="apple-touch-icon" href="/meebhoomi-ap.webp" sizes="180x180" />
        <Script id="deferred-manifest" strategy="lazyOnload">
          {`(function(){var l=document.createElement('link');l.rel='manifest';l.href='/manifest.json';document.head.appendChild(l);})();`}
        </Script>
      </head>
      <body
        className="antialiased bg-primary text-ink min-h-screen flex flex-col"
        style={{ minHeight: "100vh" }}
        suppressHydrationWarning
      >
        <NextIntlClientProvider messages={messages}>
          <MobileMenuProvider>
            <Header />
            <main className="relative z-10 flex-1">{children}</main>
            <DeferredStyles />
            <Footer />
            <ScrollToTopWrapper />
          </MobileMenuProvider>
          <WebVitalsTracker />
        </NextIntlClientProvider>

        <Script
          id="organization-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: SITE_NAME,
              url: SITE_ORIGIN,
              logo: LOGO_IMAGE,
              description:
                "Meebhoomi AP land records guide for Andhra Pradesh — 1B, Adangal, village maps, Aadhaar linking and e-passbook (meebhoomi.org).",
            }),
          }}
        />
        <Script
          id="gov-service-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: SITE_NAME,
              url: SITE_ORIGIN,
              description:
                "Independent guide to Meebhoomi AP (మీ భూమి) — Andhra Pradesh government land records: 1B, Adangal, village maps, Aadhaar linking and e-passbook.",
              publisher: {
                "@type": "Organization",
                name: SITE_NAME,
                url: SITE_ORIGIN,
                logo: LOGO_IMAGE,
              },
            }),
          }}
        />
      </body>
    </html>
  );
}
