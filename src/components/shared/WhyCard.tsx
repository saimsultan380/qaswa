import {
  ShieldCheck,
  SlidersHorizontal,
  Zap,
  BadgePercent,
  Headset,
  Layers,
} from "lucide-react";
import type { WhyItem } from "@/data/site";
import type { AppLocale } from "@/i18n/routing";

const iconMap = {
  "shield-check": ShieldCheck,
  "sliders-horizontal": SlidersHorizontal,
  zap: Zap,
  "badge-percent": BadgePercent,
  headset: Headset,
  layers: Layers,
} as const;

interface WhyCardProps {
  item: WhyItem;
  locale: AppLocale;
}

export function WhyCard({ item, locale }: WhyCardProps) {
  const Icon = iconMap[item.icon];

  return (
    <div className="group flex h-full flex-col rounded-card border border-line bg-surface p-6 sm:p-8 shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:shadow-card-hover">
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-blue-tint text-brand-blue transition-transform duration-300 group-hover:scale-105">
        <Icon className="h-6 w-6 stroke-[1.5]" />
      </div>

      <h3 className="mt-5 font-display text-xl font-bold text-ink">
        {item.title[locale]}
      </h3>
      <p className="mt-2.5 text-sm sm:text-[15px] leading-relaxed text-slate">
        {item.description[locale]}
      </p>
    </div>
  );
}
