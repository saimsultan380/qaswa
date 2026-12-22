import { Sparkles, RefreshCw, Check } from "lucide-react";
import { useTranslations } from "next-intl";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { Reveal } from "@/components/shared/Reveal";
import { QaswaLinkButton } from "@/components/ui/qaswa-button";
import { siteConfig } from "@/data/site";
import type { AppLocale } from "@/i18n/routing";

export function UsedVsNewSection({ locale }: { locale: AppLocale }) {
  const t = useTranslations("UsedVsNew");

  const newWaText = encodeURIComponent(
    locale === "ar"
      ? "مرحباً قسوة، أرغب في طلب تسعير لوحدات جديدة / تصنيع حسب الطلب."
      : "Hello Qaswa, I would like a quote for New / Custom-Built units."
  );

  const usedWaText = encodeURIComponent(
    locale === "ar"
      ? "مرحباً قسوة، أرغب في الاستفسار عن المخزون المستعمل (شراء أو بيع)."
      : "Hello Qaswa, I would like to enquire about Used units (buy or sell)."
  );

  return (
    <section className="section-spacing bg-canvas">
      <div className="container-qaswa">
        <Reveal>
          <SectionHeader
            eyebrow={t("eyebrow")}
            titleLead={t("titleLead")}
            titleRest={t("titleRest")}
            subtitle={t("subtitle")}
            align="center"
          />
        </Reveal>

        <div className="mt-12 lg:mt-16 grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
          {/* Column 1: New Units */}
          <Reveal delay={0.05} className="h-full">
            <div className="flex h-full flex-col justify-between rounded-frame border border-line bg-surface p-7 sm:p-10 shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:shadow-card-hover">
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 rounded-pill bg-brand-orange-tint px-3.5 py-1.5 text-xs font-bold text-brand-orange">
                    <Sparkles className="h-3.5 w-3.5 stroke-[2]" />
                    {t("newBadge")}
                  </span>
                </div>

                <h3 className="mt-5 text-display-h3 text-ink">
                  {t("newTitle")}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-slate">
                  {t("newDesc")}
                </p>

                <ul className="mt-6 space-y-3 border-t border-line pt-6">
                  {[
                    t("newPoints.p1"),
                    t("newPoints.p2"),
                    t("newPoints.p3"),
                  ].map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-3 text-sm sm:text-[15px] font-medium text-ink"
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-orange-tint text-brand-orange">
                        <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-2">
                <QaswaLinkButton
                  href={`${siteConfig.contact.whatsappHref}?text=${newWaText}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="primary"
                  size="md"
                  showArrow
                >
                  {t("newCta")}
                </QaswaLinkButton>
              </div>
            </div>
          </Reveal>

          {/* Column 2: Used Units: Budget-Friendly */}
          <Reveal delay={0.12} className="h-full">
            <div className="flex h-full flex-col justify-between rounded-frame border border-brand-blue/20 bg-surface p-7 sm:p-10 shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:shadow-card-hover">
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 rounded-pill bg-brand-blue-tint px-3.5 py-1.5 text-xs font-bold text-brand-blue">
                    <RefreshCw className="h-3.5 w-3.5 stroke-[2]" />
                    {t("usedBadge")}
                  </span>
                </div>

                <h3 className="mt-5 text-display-h3 text-ink">
                  {t("usedTitle")}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-slate">
                  {t("usedDesc")}
                </p>

                <ul className="mt-6 space-y-3 border-t border-line pt-6">
                  {[
                    t("usedPoints.p1"),
                    t("usedPoints.p2"),
                    t("usedPoints.p3"),
                  ].map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-3 text-sm sm:text-[15px] font-medium text-ink"
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-blue-tint text-brand-blue">
                        <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-2">
                <QaswaLinkButton
                  href={`${siteConfig.contact.whatsappHref}?text=${usedWaText}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="secondary"
                  size="md"
                  showArrow
                >
                  {t("usedCta")}
                </QaswaLinkButton>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
