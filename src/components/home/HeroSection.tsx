import Image from "next/image";
import { MapPin } from "lucide-react";
import { useTranslations } from "next-intl";
import { QaswaLinkButton } from "@/components/ui/qaswa-button";
import { siteConfig } from "@/data/site";
import type { AppLocale } from "@/i18n/routing";

export function HeroSection({ locale }: { locale: AppLocale }) {
  const t = useTranslations("Hero");
  const nav = useTranslations("Nav");

  return (
    <section id="top" className="bg-canvas py-5 sm:py-8">
      <div className="container-qaswa">
        <div className="grid overflow-hidden rounded-frame bg-ink text-surface lg:grid-cols-[1fr_1.13fr]">
          <div className="flex flex-col justify-center px-6 py-10 sm:px-10 lg:min-h-[35rem] lg:py-12 xl:px-12">
            <p className="text-eyebrow text-brand-amber">{t("eyebrow")}</p>
            <h1 className="home-hero-title mt-5 font-display font-extrabold text-white">
              {t("headlineLead")}
              <span className="mt-1 block text-white/75">{t("headlineAccent")}</span>
            </h1>
            <p className="mt-5 max-w-md text-base leading-relaxed text-white/80 sm:text-lg">
              {t("whyBody")}
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <QaswaLinkButton href="#cta-contact">{t("primaryCta")}</QaswaLinkButton>
              <QaswaLinkButton href="#products" variant="white">{nav("products")}</QaswaLinkButton>
            </div>
            <p className="mt-8 flex items-center gap-2 text-sm text-white/75">
              <MapPin className="size-4 shrink-0 text-brand-amber" aria-hidden="true" />
              {siteConfig.contact.city[locale]}
            </p>
          </div>
          <figure className="relative min-h-64 bg-canvas-alt sm:min-h-96">
            <Image
              src="/images/hero/rabigh-portable-cabin.webp"
              alt={t("imageAlt")}
              fill
              preload
              sizes="(max-width: 1023px) 100vw, 620px"
              className="object-cover"
            />
            <figcaption className="absolute end-3 bottom-3 rounded-sm bg-ink/90 px-2.5 py-1.5 text-xs text-white">
              {t("imageCaption")}
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
