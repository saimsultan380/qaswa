import { useLocale, useTranslations } from "next-intl";
import { Phone, Mail, MapPin } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { QaswaLogo } from "@/components/brand/QaswaLogo";
import { LanguageSwitcher } from "@/components/layout/LanguageSwitcher";
import { siteConfig } from "@/data/site";
import { services } from "@/data/services";
import type { AppLocale } from "@/i18n/routing";

export function Footer() {
  const t = useTranslations("Footer");
  const tNav = useTranslations("Nav");
  const locale = useLocale() as AppLocale;

  const quickLinks = [
    { label: tNav("home"), href: "#top" },
    { label: tNav("about"), href: "#why-qaswa" },
    { label: tNav("services"), href: "#services" },
    { label: tNav("products"), href: "#products" },
    { label: tNav("solutions"), href: "#solutions" },
    { label: tNav("contact"), href: "#cta-contact" },
  ];

  return (
    <footer className="border-t border-line bg-canvas pb-24 md:pb-10 pt-16 lg:pt-20">
      <div className="container-qaswa">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" className="inline-block">
              <QaswaLogo locale={locale} />
            </Link>
            <p className="font-display text-base font-bold text-brand-blue">
              {t("tagline")}
            </p>
            <p className="text-sm leading-relaxed text-slate max-w-sm">
              {t("description")}
            </p>


          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-eyebrow text-ink">{t("quickLinksTitle")}</h3>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm font-medium text-slate transition-colors hover:text-brand-orange"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Core Services */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-eyebrow text-ink">{t("servicesTitle")}</h3>
            <ul className="space-y-2.5">
              {services.map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    className="text-sm font-medium text-slate transition-colors hover:text-brand-orange"
                  >
                    {service.title[locale]}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details (exclusively from siteConfig) */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-eyebrow text-ink">{t("contactTitle")}</h3>
            <ul className="space-y-3.5 text-sm">
              <li className="flex items-start gap-3">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-orange-tint text-brand-orange">
                  <Phone className="h-4 w-4 stroke-[1.75]" />
                </span>
                <div>
                  <span className="block text-xs font-medium text-subtle">
                    {t("phoneLabel")}
                  </span>
                  {siteConfig.contact.phones.map((phone) => (
                    <a key={phone.international} href={"tel:" + phone.international} className="block font-semibold text-ink hover:text-brand-orange">
                      <bdi dir="ltr">{phone.display}</bdi>
                    </a>
                  ))}
                </div>
              </li>

              <li className="flex items-start gap-3">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-blue-tint text-brand-blue">
                  <Mail className="h-4 w-4 stroke-[1.75]" />
                </span>
                <div>
                  <span className="block text-xs font-medium text-subtle">
                    {t("emailLabel")}
                  </span>
                  <a
                    href={siteConfig.contact.emailHref}
                    className="font-semibold text-ink break-all transition-colors hover:text-brand-blue"
                  >
                    <bdi dir="ltr">{siteConfig.contact.email}</bdi>
                  </a>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-blue-tint text-brand-blue">
                  <MapPin className="h-4 w-4 stroke-[1.75]" />
                </span>
                <div>
                  <span className="block text-xs font-medium text-subtle">
                    {t("addressLabel")}
                  </span>
                  <p className="font-medium text-slate leading-snug">
                    {siteConfig.contact.city[locale]}
                  </p>
                  <p className="mt-0.5 text-xs text-subtle leading-snug">
                    {siteConfig.contact.address[locale]}
                  </p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Language Bar */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-line pt-8 sm:flex-row">
          <p className="text-xs font-medium text-subtle">{t("copyright")}</p>
          <div className="flex items-center gap-4">
            <span className="hidden sm:inline text-xs text-subtle">
              {t("locationNote")}
            </span>
            <LanguageSwitcher />
          </div>
        </div>
      </div>
    </footer>
  );
}
