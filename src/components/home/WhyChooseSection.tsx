import { useTranslations } from "next-intl";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { WhyCard } from "@/components/shared/WhyCard";
import { Reveal } from "@/components/shared/Reveal";
import { whyChooseUs } from "@/data/site";
import type { AppLocale } from "@/i18n/routing";

export function WhyChooseSection({ locale }: { locale: AppLocale }) {
  const t = useTranslations("WhySection");

  return (
    <section id="why-qaswa" className="section-spacing">
      <div className="container-qaswa">
        <Reveal>
          <SectionHeader
            eyebrow={t("eyebrow")}
            titleLead={t("titleLead")}
            titleRest={t("titleRest")}
            subtitle={t("subtitle")}
          />
        </Reveal>

        <div className="mt-12 lg:mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {whyChooseUs.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 0.06} className="h-full">
              <WhyCard item={item} locale={locale} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
