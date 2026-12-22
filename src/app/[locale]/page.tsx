import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { HeroSection } from "@/components/home/HeroSection";
import { TrustStrip } from "@/components/home/TrustStrip";
import { ServicesSection } from "@/components/home/ServicesSection";
import { ProductsSection } from "@/components/home/ProductsSection";
import { SolutionsSection } from "@/components/home/SolutionsSection";
import { ProcessSection } from "@/components/home/ProcessSection";
import { WhyChooseSection } from "@/components/home/WhyChooseSection";
import { UsedVsNewSection } from "@/components/home/UsedVsNewSection";
import { FaqSection } from "@/components/home/FaqSection";
import { CtaBand } from "@/components/shared/CtaBand";
import { siteConfig } from "@/data/site";
import { canonicalOrigin } from "@/lib/site-url";
import { brandLogoPath, localizedHome } from "@/lib/seo";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const tCta = await getTranslations({ locale, namespace: "CtaBand" });

  const websiteId = canonicalOrigin + "/#website";
  const organizationId = canonicalOrigin + "/#organization";
  const pageUrl = localizedHome(locale);
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: canonicalOrigin + "/",
        name: siteConfig.name.en,
        alternateName: siteConfig.name.ar,
        inLanguage: routing.locales,
        publisher: { "@id": organizationId },
      },
      {
        "@type": "WebPage",
        "@id": pageUrl + "#webpage",
        url: pageUrl,
        inLanguage: locale,
        isPartOf: { "@id": websiteId },
        about: { "@id": organizationId },
      },
      {
        "@type": "LocalBusiness",
        "@id": organizationId,
        name: siteConfig.name.en,
        alternateName: siteConfig.name.ar,
        url: canonicalOrigin + "/",
        logo: canonicalOrigin + brandLogoPath,
        description: siteConfig.intro[locale],
        slogan: siteConfig.tagline[locale],
        telephone: siteConfig.contact.phones.map((phone) => phone.international),
        email: siteConfig.contact.email,
        address: {
          "@type": "PostalAddress",
          streetAddress: siteConfig.contact.address.en,
          addressLocality: "Rabigh",
          addressCountry: "SA",
        },
        areaServed: {
          "@type": "Country",
          name: "Saudi Arabia",
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />

      <HeroSection locale={locale} />

      <TrustStrip locale={locale} />

      <ServicesSection locale={locale} />

      <ProductsSection locale={locale} />

      <SolutionsSection locale={locale} />

      <ProcessSection locale={locale} />

      <WhyChooseSection locale={locale} />

      <UsedVsNewSection locale={locale} />

      <FaqSection locale={locale} />

      <CtaBand
        locale={locale}
        eyebrow={tCta("eyebrow")}
        title={tCta("title")}
        subtitle={tCta("subtitle")}
        primaryCta={tCta("primaryCta")}
        secondaryCta={tCta("secondaryCta")}
      />
    </>
  );
}
