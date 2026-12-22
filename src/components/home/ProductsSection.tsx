"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useTranslations } from "next-intl";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { ProductCard } from "@/components/shared/ProductCard";
import {
  productCategories,
  products,
  type ProductCategory,
} from "@/data/products";
import type { AppLocale } from "@/i18n/routing";
import { cn } from "@/lib/utils";

export function ProductsSection({ locale }: { locale: AppLocale }) {
  const t = useTranslations("ProductsSection");
  const [activeCategory, setActiveCategory] = useState<ProductCategory>("all");
  const shouldReduceMotion = useReducedMotion();

  const filteredProducts =
    activeCategory === "all"
      ? products
      : products.filter((item) => item.category === activeCategory);

  return (
    <section id="products" className="section-spacing bg-canvas">
      <div className="container-qaswa">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeader
            eyebrow={t("eyebrow")}
            titleLead={t("titleLead")}
            titleRest={t("titleRest")}
            subtitle={t("subtitle")}
          />

          {/* Category Filter Chips */}
          <div
            role="tablist"
            aria-label={t("eyebrow")}
            className="flex flex-wrap items-center gap-2"
          >
            {productCategories.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(cat.id)}
                  className={cn(
                    "rounded-pill px-4 py-2 font-display text-xs sm:text-sm font-bold transition-all duration-200 cursor-pointer",
                    isActive
                      ? "bg-brand-blue text-surface shadow-card"
                      : "border border-line bg-surface text-slate hover:border-brand-blue/40 hover:text-ink"
                  )}
                >
                  {cat.label[locale]}
                </button>
              );
            })}
          </div>
        </div>

        {/* 8-Card Filterable Product Grid (1 col -> 2 col -> 4 col) */}
        <motion.div
          layout={!shouldReduceMotion}
          className="mt-10 lg:mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product, idx) => (
              <motion.div
                key={product.id}
                layout={!shouldReduceMotion}
                initial={
                  shouldReduceMotion ? false : { opacity: 0, scale: 0.97 }
                }
                animate={{ opacity: 1, scale: 1 }}
                exit={
                  shouldReduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0, scale: 0.97 }
                }
                transition={{
                  duration: 0.25,
                  delay: shouldReduceMotion ? 0 : idx * 0.04,
                }}
              >
                <ProductCard
                  product={product}
                  locale={locale}
                  labels={{
                    requestQuote: t("requestQuote"),
                    quickSpecLabel: t("quickSpecLabel"),
                    dimensionsLabel: t("dimensionsLabel"),
                    availabilityLabel: t("availabilityLabel"),
                    layoutLabel: t("layoutLabel"),
                  }}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
