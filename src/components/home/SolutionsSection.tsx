"use client";

import { useState } from "react";
import { CheckCircle2, ChevronRight } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useTranslations } from "next-intl";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { QaswaImage } from "@/components/shared/QaswaImage";
import { QaswaLinkButton } from "@/components/ui/qaswa-button";
import { solutions } from "@/data/solutions";
import { siteConfig } from "@/data/site";
import type { AppLocale } from "@/i18n/routing";
import { cn } from "@/lib/utils";

export function SolutionsSection({ locale }: { locale: AppLocale }) {
  const t = useTranslations("SolutionsSection");
  const [activeId, setActiveId] = useState(solutions[0].id);
  const shouldReduceMotion = useReducedMotion();

  const activeSolution =
    solutions.find((s) => s.id === activeId) ?? solutions[0];

  const waText = encodeURIComponent(
    locale === "ar"
      ? `مرحباً قسوة، أرغب في الاستفسار عن حل: ${activeSolution.title.ar}`
      : `Hello Qaswa, I would like to enquire about: ${activeSolution.title.en}`
  );

  return (
    <section id="solutions" className="section-spacing">
      <div className="container-qaswa">
        <SectionHeader
          eyebrow={t("eyebrow")}
          titleLead={t("titleLead")}
          titleRest={t("titleRest")}
          subtitle={t("subtitle")}
        />

        <div className="mt-12 lg:mt-16 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Left / Start Vertical Tab List */}
          <div
            role="tablist"
            aria-orientation="vertical"
            aria-label={t("eyebrow")}
            className="lg:col-span-4 flex flex-col gap-2.5"
          >
            {solutions.map((solution, idx) => {
              const isSelected = solution.id === activeSolution.id;
              return (
                <button
                  key={solution.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls={`solution-panel-${solution.id}`}
                  onClick={() => setActiveId(solution.id)}
                  className={cn(
                    "group flex w-full items-center justify-between gap-3 rounded-card border p-4 sm:p-5 text-start transition-all duration-200 cursor-pointer",
                    isSelected
                      ? "border-brand-blue bg-brand-blue text-surface shadow-card"
                      : "border-line bg-surface text-ink hover:border-brand-blue/35 hover:bg-canvas"
                  )}
                >
                  <span className="flex items-center gap-3.5">
                    <span
                      dir="ltr"
                      className={cn(
                        "inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full font-display text-xs font-extrabold",
                        isSelected
                          ? "bg-brand-orange text-surface"
                          : "bg-canvas text-subtle group-hover:bg-surface"
                      )}
                    >
                      0{idx + 1}
                    </span>
                    <span className="font-display text-base font-bold">
                      {solution.tabLabel[locale]}
                    </span>
                  </span>

                  <ChevronRight
                    className={cn(
                      "h-4.5 w-4.5 shrink-0 transition-transform duration-200 rtl:rotate-180",
                      isSelected
                        ? "text-surface translate-x-0.5 rtl:-translate-x-0.5"
                        : "text-subtle group-hover:text-brand-blue"
                    )}
                  />
                </button>
              );
            })}
          </div>

          {/* Right / End Interactive Showcase Card with Smooth Crossfade */}
          <div className="lg:col-span-8">
            <div className="rounded-frame border border-line bg-canvas p-5 sm:p-8 lg:p-10 shadow-card">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSolution.id}
                  id={`solution-panel-${activeSolution.id}`}
                  role="tabpanel"
                  initial={
                    shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  exit={
                    shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -10 }
                  }
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  className="grid grid-cols-1 items-center gap-7 xl:grid-cols-12"
                >
                  <div className="xl:col-span-7">
                    <QaswaImage
                      src={activeSolution.imagePath}
                      alt={activeSolution.imageAlt[locale]}
                      aspect="4/3"
                      sizes="(max-width: 1280px) 100vw, 480px"
                      className="bg-surface shadow-2xs"
                    />
                  </div>

                  <div className="xl:col-span-5 space-y-4">
                    <h3 className="text-display-h3 text-ink">
                      {activeSolution.title[locale]}
                    </h3>
                    <p className="text-sm sm:text-base leading-relaxed text-slate">
                      {activeSolution.description[locale]}
                    </p>

                    <div className="pt-1">
                      <p className="text-eyebrow text-subtle mb-2.5">
                        {t("keyCapabilities")}
                      </p>
                      <ul className="space-y-2">
                        {activeSolution.useCases[locale].map((useCase) => (
                          <li
                            key={useCase}
                            className="flex items-start gap-2.5 text-sm font-medium text-ink"
                          >
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-orange stroke-[2]" />
                            <span>{useCase}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-3">
                      <QaswaLinkButton
                        href={`${siteConfig.contact.whatsappHref}?text=${waText}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        variant="primary"
                        size="md"
                        showArrow
                      >
                        {t("cta")}
                      </QaswaLinkButton>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
