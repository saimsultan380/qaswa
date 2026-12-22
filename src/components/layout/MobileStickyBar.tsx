"use client";

import { useTranslations } from "next-intl";
import { Phone, MessageCircle } from "lucide-react";
import { siteConfig } from "@/data/site";

export function MobileStickyBar() {
  const t = useTranslations("Common");

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-surface/95 px-4 py-2.5 backdrop-blur-lg md:hidden">
      <div className="mx-auto grid max-w-md grid-cols-2 gap-2.5">
        <a
          href={siteConfig.contact.phoneTelHref}
          className="inline-flex items-center justify-center gap-2 rounded-pill border border-brand-blue/25 bg-brand-blue-tint py-2.5 font-display text-sm font-bold text-brand-blue transition-colors active:bg-brand-blue active:text-surface"
        >
          <Phone className="h-4 w-4 stroke-[1.75]" />
          <span>{t("callNow")}</span>
        </a>
        <a
          href={siteConfig.contact.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-pill bg-brand-orange py-2.5 font-display text-sm font-bold text-surface shadow-cta-orange transition-colors active:bg-brand-orange-hover"
        >
          <MessageCircle className="h-4 w-4 stroke-[1.75]" />
          <span>{t("whatsapp")}</span>
        </a>
      </div>
    </div>
  );
}
