"use client";

import { useTranslations } from "next-intl";
import { MessageCircle } from "lucide-react";
import { siteConfig } from "@/data/site";

export function FloatingWhatsApp() {
  const t = useTranslations("Common");

  return (
    <a
      href={siteConfig.contact.whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t("whatsappUs")}
      className="group fixed end-5 bottom-6 z-40 hidden md:inline-flex items-center gap-2.5 rounded-pill border border-line bg-surface p-2 pe-4 shadow-float transition-all duration-200 hover:-translate-y-1 hover:border-brand-orange"
    >
      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-orange text-surface shadow-cta-orange transition-transform duration-200 group-hover:scale-105">
        <MessageCircle className="h-5 w-5 stroke-[2]" />
      </span>
      <span className="font-display text-xs sm:text-sm font-bold text-ink">
        {t("whatsappUs")}
      </span>
    </a>
  );
}
