import type { ReactNode } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import {
  getMessages,
  getTranslations,
  setRequestLocale,
} from "next-intl/server";
import { routing, type AppLocale } from "@/i18n/routing";
import {
  plusJakartaSans,
  inter,
  ibmPlexSansArabic,
} from "@/lib/fonts";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import { MobileStickyBar } from "@/components/layout/MobileStickyBar";
import { SmoothScrollProvider } from "@/components/layout/SmoothScrollProvider";
import { siteConfig } from "@/data/site";
import { canonicalOrigin } from "@/lib/site-url";
import { brandLogoPath, homeAlternates, localizedHome, socialImagePath } from "@/lib/seo";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const activeLocale: AppLocale = hasLocale(routing.locales, locale)
    ? locale
    : routing.defaultLocale;

  const t = await getTranslations({
    locale: activeLocale,
    namespace: "Metadata",
  });

  const pageUrl = localizedHome(activeLocale);
  const socialImage = { url: socialImagePath, width: 1200, height: 630, alt: t("imageAlt") };

  return {
    metadataBase: new URL(canonicalOrigin),
    title: t("title"),
    description: t("description"),
    verification: {
      google: "Dw3gP5mfDFrhCiLHTfypxEYcDb47CymVtHwTG-zrVyw",
    },
    alternates: {
      canonical: pageUrl,
      languages: homeAlternates,
    },
    icons: {
      icon: { url: brandLogoPath, type: "image/png", sizes: "192x192" },
      apple: { url: "/brand/apple-touch-icon.png", sizes: "180x180" },
    },
    openGraph: {
      type: "website",
      locale: activeLocale === "ar" ? "ar_SA" : "en_SA",
      alternateLocale: activeLocale === "ar" ? ["en_SA"] : ["ar_SA"],
      url: pageUrl,
      siteName: siteConfig.name[activeLocale],
      title: t("title"),
      description: t("description"),
      images: [socialImage],
    },
    twitter: {
      card: "summary_large_image",
      title: t("title"),
      description: t("description"),
      images: [socialImage],
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);

  const messages = await getMessages({ locale });
  const tCommon = await getTranslations({ locale, namespace: "Common" });
  const dir = locale === "ar" ? "rtl" : "ltr";

  return (
    <html
      lang={locale}
      dir={dir}
      className={`${plusJakartaSans.variable} ${inter.variable} ${ibmPlexSansArabic.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-surface text-slate">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[100] focus:rounded-pill focus:bg-brand-blue focus:px-5 focus:py-2.5 focus:font-display focus:text-sm focus:font-bold focus:text-surface focus:shadow-float"
        >
          {tCommon("skipToContent")}
        </a>

        <NextIntlClientProvider locale={locale} messages={messages}>
          <SmoothScrollProvider>
            <Navbar />
            <main id="main-content" className="flex-1">
              {children}
            </main>
            <Footer />
            <FloatingWhatsApp />
            <MobileStickyBar />
          </SmoothScrollProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
