import {
  MessageSquareText,
  FileCheck2,
  Factory,
  Truck,
} from "lucide-react";
import type { ProcessItem } from "@/data/site";
import type { AppLocale } from "@/i18n/routing";

const iconMap = {
  "message-square-text": MessageSquareText,
  "file-check-2": FileCheck2,
  factory: Factory,
  truck: Truck,
} as const;

interface ProcessStepProps {
  item: ProcessItem;
  locale: AppLocale;
}

export function ProcessStep({ item, locale }: ProcessStepProps) {
  const Icon = iconMap[item.icon];

  return (
    <div className="group relative flex h-full flex-col rounded-card border border-line bg-surface p-6 sm:p-7 shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:shadow-card-hover">
      <div className="flex items-center justify-between gap-3">
        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-blue-tint text-brand-blue transition-colors duration-300 group-hover:bg-brand-blue group-hover:text-surface">
          <Icon className="h-5 w-5 stroke-[1.5]" />
        </span>
        <span
          dir="ltr"
          className="rounded-pill border border-brand-orange/25 bg-brand-orange-tint px-3 py-1 font-display text-xs font-extrabold text-brand-orange"
        >
          {item.step}
        </span>
      </div>

      <h3 className="mt-5 font-display text-lg font-bold text-ink">
        {item.title[locale]}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-slate">
        {item.description[locale]}
      </p>
    </div>
  );
}
