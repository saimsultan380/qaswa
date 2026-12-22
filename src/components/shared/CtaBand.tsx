import { Mail, MessageCircle, Phone } from "lucide-react";
import { QaswaLinkButton } from "@/components/ui/qaswa-button";
import { siteConfig } from "@/data/site";
import type { AppLocale } from "@/i18n/routing";

interface CtaBandProps {
  locale: AppLocale;
  eyebrow: string;
  title: string;
  subtitle: string;
  primaryCta: string;
  secondaryCta: string;
}

export function CtaBand({
  locale,
  eyebrow,
  title,
  subtitle,
  primaryCta,
  secondaryCta,
}: CtaBandProps) {
  const quoteMailSubject = encodeURIComponent(
    locale === "ar"
      ? "طلب عرض سعر — قسوة للمباني الجاهزة وحاويات الشحن"
      : "Quote Request — Qaswa Portable Cabins & Shipping Containers"
  );

  return (
    <section id="cta-contact" className="pb-20 lg:pb-28">
      <div className="container-qaswa">
        <div className="rounded-frame bg-ink p-7 sm:p-12 lg:p-16">
          <div className="relative z-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8 space-y-4">
              <span className="inline-flex items-center gap-2 rounded-pill border border-surface/20 bg-surface/10 px-3.5 py-1.5 text-eyebrow text-surface">
                <span className="h-2 w-2 rounded-full bg-brand-amber" />
                {eyebrow}
              </span>

              <h2 className="text-display-h2 text-surface">{title}</h2>

              <p className="max-w-xl text-base sm:text-lg leading-relaxed text-surface/85">
                {subtitle}
              </p>

              <div className="flex flex-wrap gap-x-6 gap-y-3 pt-3 text-sm text-white/90">
                {siteConfig.contact.phones.map((phone) => (
                  <a key={phone.international} href={"tel:" + phone.international} className="inline-flex items-center gap-2 font-semibold hover:text-brand-amber">
                    <Phone className="size-4 text-brand-amber" aria-hidden="true" />
                    <bdi dir="ltr">{phone.display}</bdi>
                  </a>
                ))}
                <a href={siteConfig.contact.emailHref} className="inline-flex items-center gap-2 font-semibold hover:text-brand-amber">
                  <Mail className="size-4 text-brand-amber" aria-hidden="true" />
                  <bdi dir="ltr">{siteConfig.contact.email}</bdi>
                </a>
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end justify-end gap-3.5">
              <QaswaLinkButton
                href={`${siteConfig.contact.emailHref}?subject=${quoteMailSubject}`}
                variant="primary"
                size="lg"
                showArrow
                className="justify-center"
              >
                {primaryCta}
              </QaswaLinkButton>

              <QaswaLinkButton
                href={siteConfig.contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                variant="white"
                size="lg"
                showArrow={false}
                icon={
                  <MessageCircle className="h-4.5 w-4.5 text-brand-blue stroke-[2]" />
                }
                className="justify-center"
              >
                {secondaryCta}
              </QaswaLinkButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
