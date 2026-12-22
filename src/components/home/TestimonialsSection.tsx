import { useTranslations } from "next-intl";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { TestimonialCard } from "@/components/shared/TestimonialCard";
import { Reveal } from "@/components/shared/Reveal";
import { partnerLogoPlaceholders, testimonials } from "@/data/site";
import type { AppLocale } from "@/i18n/routing";

export function TestimonialsSection({ locale }: { locale: AppLocale }) {
  const t = useTranslations("TestimonialsSection");

  return (
    <section className="section-spacing">
      <div className="container-qaswa">
        <Reveal>
          <SectionHeader
            eyebrow={t("eyebrow")}
            titleLead={t("titleLead")}
            titleRest={t("titleRest")}
            subtitle={t("subtitle")}
          />
        </Reveal>

        {/* 3 Editable Testimonial Cards */}
        <div className="mt-12 lg:mt-16 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {testimonials.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 0.07} className="h-full">
              <TestimonialCard item={item} locale={locale} />
            </Reveal>
          ))}
        </div>

        {/* Client / Partner Sector Logo Slots Row (Editable in src/data/site.ts) */}
        <Reveal delay={0.15}>
          <div className="mt-14 rounded-card border border-line bg-canvas p-6 sm:p-8">
            <p className="text-center text-eyebrow text-subtle">
              {t("partnersLabel")}
            </p>
            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
              {partnerLogoPlaceholders.map((slot) => (
                <div
                  key={slot.id}
                  className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-line bg-surface px-4 py-4 text-center"
                >
                  <span
                    dir="ltr"
                    className="font-mono text-[11px] font-bold tracking-widest text-brand-blue"
                  >
                    {slot.code}
                  </span>
                  <span className="mt-1 text-xs font-semibold text-slate">
                    {slot.label[locale]}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
