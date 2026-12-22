import { useTranslations } from "next-intl";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { ServiceCard } from "@/components/shared/ServiceCard";
import { Reveal } from "@/components/shared/Reveal";
import { services } from "@/data/services";
import type { AppLocale } from "@/i18n/routing";

export function ServicesSection({ locale }: { locale: AppLocale }) {
  const t = useTranslations("ServicesSection");

  return (
    <section id="services" className="section-spacing">
      <div className="container-qaswa">
        <Reveal>
          <SectionHeader
            eyebrow={t("eyebrow")}
            titleLead={t("titleLead")}
            titleRest={t("titleRest")}
            subtitle={t("subtitle")}
          />
        </Reveal>

        <div className="mt-9 grid gap-5 md:grid-cols-3">
          {services.map((service, index) => (
            <Reveal key={service.id} delay={index * 0.07} className="h-full">
              <ServiceCard
                service={service}
                locale={locale}
                ctaLabel={t("learnMore")}
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
