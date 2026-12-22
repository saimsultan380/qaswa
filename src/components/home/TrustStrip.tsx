import { Layers, Ruler, Repeat, Headset } from "lucide-react";
import { useTranslations } from "next-intl";
import { siteConfig } from "@/data/site";
import type { AppLocale } from "@/i18n/routing";

const badgeIcons = {
  layers: Layers,
  ruler: Ruler,
  repeat: Repeat,
  headset: Headset,
} as const;

export function TrustStrip({ locale }: { locale: AppLocale }) {
  const t = useTranslations("TrustStrip");

  return (
    <section aria-label={t("ariaLabel")} className="border-b border-line bg-canvas pb-5">
      <div className="container-qaswa">
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {siteConfig.badges.map((badge) => {
            const Icon = badgeIcons[badge.icon];
            return (
              <div
                key={badge.id}
                className="flex items-center gap-3.5 border-s-2 border-line px-3 py-2 sm:px-4"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-blue-tint text-brand-blue">
                  <Icon className="h-5 w-5 stroke-[1.5]" />
                </span>
                <span className="font-display text-xs sm:text-sm font-bold text-ink">
                  {badge.label[locale]}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
