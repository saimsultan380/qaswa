import { ArrowRight } from "lucide-react";
import type { ProductItem } from "@/data/products";
import { productCategories } from "@/data/products";
import type { AppLocale } from "@/i18n/routing";
import { QaswaImage } from "@/components/shared/QaswaImage";
import { siteConfig } from "@/data/site";

interface ProductCardProps {
  product: ProductItem;
  locale: AppLocale;
  labels: {
    requestQuote: string;
    quickSpecLabel: string;
    dimensionsLabel: string;
    availabilityLabel: string;
    layoutLabel: string;
  };
}

export function ProductCard({ product, locale, labels }: ProductCardProps) {
  const categoryObj = productCategories.find((c) => c.id === product.category);
  const waText = encodeURIComponent(
    locale === "ar"
      ? `مرحباً قسوة، أرغب في طلب عرض سعر لوحدة: ${product.name.ar}`
      : `Hello Qaswa, I would like to request a quote for: ${product.name.en}`
  );

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-card border border-line bg-surface transition-colors hover:border-brand-blue/40">
      {/* Image + Hover Quick-Spec Overlay */}
      <div className="relative overflow-hidden">
        <QaswaImage
          src={product.imagePath}
          alt={product.imageAlt[locale]}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          imageClassName="transition-transform duration-500 group-hover:scale-[1.05]"
        />

        {/* Quick-Spec Hover / Focus Overlay (Light translucent surface — no dark blocks) */}
        <div className="pointer-events-none absolute inset-x-2.5 bottom-2.5 translate-y-2 rounded-2xl border border-line bg-surface/95 p-3 opacity-0 shadow-float backdrop-blur-md transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100">
          <p className="mb-1.5 flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-brand-orange">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-orange" />
            {labels.quickSpecLabel}
          </p>
          <dl className="space-y-1 text-[11px] leading-tight">
            <div className="flex items-baseline justify-between gap-2">
              <dt className="font-medium text-subtle">
                {labels.dimensionsLabel}:
              </dt>
              <dd className="font-semibold text-ink text-end">
                {product.quickSpecs.dimensions[locale]}
              </dd>
            </div>
            <div className="flex items-baseline justify-between gap-2">
              <dt className="font-medium text-subtle">
                {labels.availabilityLabel}:
              </dt>
              <dd className="font-semibold text-brand-blue text-end">
                {product.quickSpecs.availability[locale]}
              </dd>
            </div>
            <div className="flex items-baseline justify-between gap-2">
              <dt className="font-medium text-subtle">{labels.layoutLabel}:</dt>
              <dd className="font-medium text-slate text-end">
                {product.quickSpecs.layout[locale]}
              </dd>
            </div>
          </dl>
        </div>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col justify-between p-4">
        <div>
          {categoryObj && (
            <span className="inline-block rounded-pill bg-brand-blue-tint px-2.5 py-0.5 text-[11px] font-bold text-brand-blue">
              {categoryObj.label[locale]}
            </span>
          )}
          <h3 className="mt-2.5 font-display text-lg font-bold text-ink">
            {product.name[locale]}
          </h3>
          <p className="mt-1.5 text-sm leading-relaxed text-slate">
            {product.shortLine[locale]}
          </p>
        </div>

        <div className="mt-4 border-t border-line pt-3.5">
          <a
            href={`${siteConfig.contact.whatsappHref}?text=${waText}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-display text-sm font-bold text-brand-orange transition-colors hover:text-brand-orange-hover"
          >
            <span>{labels.requestQuote}</span>
            <ArrowRight className="h-4 w-4 stroke-[2] transition-transform duration-200 group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
          </a>
        </div>
      </div>
    </article>
  );
}
