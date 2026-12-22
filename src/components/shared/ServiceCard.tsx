import { Check } from "lucide-react";
import type { ServiceItem } from "@/data/services";
import type { AppLocale } from "@/i18n/routing";
import { QaswaImage } from "@/components/shared/QaswaImage";
import { QaswaLinkButton } from "@/components/ui/qaswa-button";
import { siteConfig } from "@/data/site";

interface ServiceCardProps {
  service: ServiceItem;
  locale: AppLocale;
  ctaLabel: string;
}

export function ServiceCard({ service, locale, ctaLabel }: ServiceCardProps) {
  const waText = encodeURIComponent(
    locale === "ar"
      ? `مرحباً قسوة، أرغب في طلب عرض سعر لخدمة: ${service.title.ar}`
      : `Hello Qaswa, I would like to request a quote for: ${service.title.en}`
  );

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-card border border-line bg-surface">
      <QaswaImage
        src={service.imagePath}
        alt={service.imageAlt[locale]}
        aspect="4/3"
        sizes="(max-width: 767px) 100vw, 380px"
        imageClassName="transition-transform duration-500 motion-safe:group-hover:scale-[1.03]"
      />
      <div className="flex flex-1 flex-col gap-4 p-5 sm:p-6">
        <p className="text-eyebrow text-brand-blue">{service.badge[locale]}</p>
        <h3 className="text-display-h3 text-ink">{service.title[locale]}</h3>
        <p className="text-sm leading-relaxed text-slate">{service.description[locale]}</p>
        <ul className="space-y-2">
          {service.highlights[locale].map((bullet) => (
            <li key={bullet} className="flex items-start gap-2 text-sm leading-relaxed text-ink">
              <Check className="mt-0.5 size-4 shrink-0 text-brand-blue" aria-hidden="true" />
              {bullet}
            </li>
          ))}
        </ul>
        <div className="mt-auto border-t border-line pt-4">
          <QaswaLinkButton
            href={siteConfig.contact.whatsappHref + "?text=" + waText}
            target="_blank"
            rel="noopener noreferrer"
            variant="tertiary"
          >
            {ctaLabel}
          </QaswaLinkButton>
        </div>
      </div>
    </article>
  );
}
