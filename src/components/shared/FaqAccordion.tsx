"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { FaqItem } from "@/data/faqs";
import type { AppLocale } from "@/i18n/routing";
import { cn } from "@/lib/utils";

interface FaqAccordionProps {
  items: FaqItem[];
  locale: AppLocale;
}

export function FaqAccordion({ items, locale }: FaqAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="space-y-3.5">
      {items.map((item, idx) => {
        const isOpen = openId === item.id;
        const contentId = `faq-panel-${item.id}`;
        const triggerId = `faq-trigger-${item.id}`;

        return (
          <div
            key={item.id}
            className={cn(
              "rounded-card border bg-surface transition-all duration-200",
              isOpen
                ? "border-brand-blue/35 shadow-card"
                : "border-line hover:border-brand-blue/25"
            )}
          >
            <h3>
              <button
                id={triggerId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={contentId}
                onClick={() => setOpenId(isOpen ? null : item.id)}
                className="flex w-full items-center justify-between gap-4 p-5 sm:p-6 text-start cursor-pointer"
              >
                <span className="flex items-start gap-3.5">
                  <span
                    dir="ltr"
                    className={cn(
                      "mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full font-display text-xs font-extrabold transition-colors",
                      isOpen
                        ? "bg-brand-orange text-surface"
                        : "bg-canvas text-subtle"
                    )}
                  >
                    0{idx + 1}
                  </span>
                  <span className="font-display text-base sm:text-lg font-bold text-ink">
                    {item.question[locale]}
                  </span>
                </span>

                <span
                  className={cn(
                    "flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-colors",
                    isOpen
                      ? "border-brand-blue bg-brand-blue text-surface"
                      : "border-line bg-canvas text-ink"
                  )}
                  aria-hidden="true"
                >
                  {isOpen ? (
                    <Minus className="h-4 w-4 stroke-[2]" />
                  ) : (
                    <Plus className="h-4 w-4 stroke-[2]" />
                  )}
                </span>
              </button>
            </h3>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={contentId}
                  role="region"
                  aria-labelledby={triggerId}
                  initial={
                    shouldReduceMotion
                      ? { opacity: 1 }
                      : { height: 0, opacity: 0 }
                  }
                  animate={
                    shouldReduceMotion
                      ? { opacity: 1 }
                      : { height: "auto", opacity: 1 }
                  }
                  exit={
                    shouldReduceMotion
                      ? { opacity: 0 }
                      : { height: 0, opacity: 0 }
                  }
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <div className="border-t border-line/70 px-5 pb-6 pt-4 sm:px-6 sm:ps-16 text-sm sm:text-base leading-relaxed text-slate">
                    {item.answer[locale]}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
