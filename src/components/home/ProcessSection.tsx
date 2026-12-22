"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { useTranslations } from "next-intl";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { ProcessStep } from "@/components/shared/ProcessStep";
import { Reveal } from "@/components/shared/Reveal";
import { processSteps } from "@/data/site";
import type { AppLocale } from "@/i18n/routing";

export function ProcessSection({ locale }: { locale: AppLocale }) {
  const t = useTranslations("ProcessSection");
  const lineRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(lineRef, { once: true, margin: "-60px" });
  const shouldReduceMotion = useReducedMotion();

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

        <div ref={lineRef} className="relative mt-14 lg:mt-16">
          {/* Animated Desktop Dashed Connector Line behind Step Cards */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-12 inset-x-16 hidden lg:block rtl:-scale-x-100"
          >
            <svg viewBox="0 0 1000 24" fill="none" className="h-6 w-full">
              <line
                x1="0"
                y1="12"
                x2="1000"
                y2="12"
                stroke="var(--qaswa-border)"
                strokeWidth="2"
                strokeDasharray="7 8"
              />
              <motion.path
                d="M 0 12 L 1000 12"
                stroke="var(--qaswa-orange)"
                strokeWidth="2.25"
                strokeDasharray="7 8"
                initial={{ pathLength: shouldReduceMotion ? 1 : 0 }}
                animate={
                  isInView
                    ? { pathLength: 1 }
                    : { pathLength: shouldReduceMotion ? 1 : 0 }
                }
                transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
              />
            </svg>
          </div>

          <div className="relative z-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((item, idx) => (
              <Reveal key={item.step} delay={idx * 0.075} className="h-full">
                <ProcessStep item={item} locale={locale} />
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
