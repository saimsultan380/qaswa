import { useTranslations } from "next-intl";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { FaqAccordion } from "@/components/shared/FaqAccordion";
import { Reveal } from "@/components/shared/Reveal";
import { faqs } from "@/data/faqs";
import type { AppLocale } from "@/i18n/routing";

export function FaqSection({ locale }: { locale: AppLocale }) {
  const t = useTranslations("FaqSection");

  return (
    <section id="faq" className="section-spacing pt-6 lg:pt-12">
      <div className="container-qaswa">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <Reveal className="lg:sticky lg:top-28">
              <SectionHeader
                eyebrow={t("eyebrow")}
                titleLead={t("titleLead")}
                titleRest={t("titleRest")}
                subtitle={t("subtitle")}
              />
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal delay={0.08}>
              <FaqAccordion items={faqs} locale={locale} />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
