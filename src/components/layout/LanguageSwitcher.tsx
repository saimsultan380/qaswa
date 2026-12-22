"use client";

import { useLocale, useTranslations } from "next-intl";
import { usePathname, Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

interface LanguageSwitcherProps {
  className?: string;
}

export function LanguageSwitcher({ className }: LanguageSwitcherProps) {
  const locale = useLocale();
  const pathname = usePathname();
  const t = useTranslations("Common");

  return (
    <div
      role="group"
      aria-label={t("switchLanguage")}
      className={cn(
        "inline-flex items-center rounded-pill border border-line bg-canvas p-1 text-xs font-bold",
        className
      )}
    >
      <Link
        href={pathname}
        locale="en"
        aria-current={locale === "en" ? "true" : undefined}
        className={cn(
          "rounded-pill px-2.5 py-1 transition-all duration-200",
          locale === "en"
            ? "bg-surface text-brand-blue shadow-xs"
            : "text-slate hover:text-ink"
        )}
      >
        {t("langEn")}
      </Link>
      <span className="px-0.5 text-line select-none" aria-hidden="true">
        |
      </span>
      <Link
        href={pathname}
        locale="ar"
        aria-current={locale === "ar" ? "true" : undefined}
        className={cn(
          "rounded-pill px-2.5 py-1 transition-all duration-200",
          locale === "ar"
            ? "bg-surface text-brand-blue shadow-xs"
            : "text-slate hover:text-ink"
        )}
      >
        {t("langAr")}
      </Link>
    </div>
  );
}
