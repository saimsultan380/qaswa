import { Quote } from "lucide-react";
import type { TestimonialItem } from "@/data/site";
import type { AppLocale } from "@/i18n/routing";

interface TestimonialCardProps {
  item: TestimonialItem;
  locale: AppLocale;
}

export function TestimonialCard({ item, locale }: TestimonialCardProps) {
  return (
    <article className="flex h-full flex-col justify-between rounded-card border border-line bg-surface p-6 sm:p-8 shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:shadow-card-hover">
      <div>
        <div className="flex items-center justify-between">
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-brand-orange-tint text-brand-orange">
            <Quote className="h-4.5 w-4.5 stroke-[1.75]" />
          </span>
          <span className="rounded-pill bg-canvas px-3 py-1 text-xs font-semibold text-subtle">
            {item.location[locale]}
          </span>
        </div>

        <blockquote className="mt-5 text-[15px] sm:text-base leading-relaxed text-ink">
          &ldquo;{item.quote[locale]}&rdquo;
        </blockquote>
      </div>

      <div className="mt-6 border-t border-line pt-4">
        <p className="font-display text-sm font-bold text-ink">
          {item.role[locale]}
        </p>
        <p className="mt-0.5 text-xs font-semibold text-brand-blue">
          {item.sector[locale]}
        </p>
      </div>
    </article>
  );
}
