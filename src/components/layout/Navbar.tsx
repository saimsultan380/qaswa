"use client";

import { useEffect, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Menu, X, Mail, Phone, MessageCircle, ArrowRight } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Link } from "@/i18n/navigation";
import { QaswaLogo } from "@/components/brand/QaswaLogo";
import { LanguageSwitcher } from "@/components/layout/LanguageSwitcher";
import { QaswaLinkButton } from "@/components/ui/qaswa-button";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";
import type { AppLocale } from "@/i18n/routing";

export function Navbar() {
  const t = useTranslations("Nav");
  const tCommon = useTranslations("Common");
  const locale = useLocale() as AppLocale;
  const isRtl = locale === "ar";
  const shouldReduceMotion = useReducedMotion();

  const [isScrolled, setIsScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 16);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!drawerOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDrawerOpen(false);
    };
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [drawerOpen]);

  // Note: During Phase 2 (Home-only review), anchors target live Home sections so zero links 404.
  // In Phase 3 (Inner Pages), these upgrade cleanly to /about, /services, /products, /solutions, /contact.
  const navItems = [
    { key: "home", label: t("home"), href: "#top" },
    { key: "about", label: t("about"), href: "#why-qaswa" },
    { key: "services", label: t("services"), href: "#services" },
    { key: "products", label: t("products"), href: "#products" },
    { key: "solutions", label: t("solutions"), href: "#solutions" },
    { key: "contact", label: t("contact"), href: "#cta-contact" },
  ] as const;

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-50 w-full transition-all duration-300",
          isScrolled
            ? "border-b border-line bg-surface/88 backdrop-blur-xl shadow-nav"
            : "border-b border-transparent bg-surface/75 backdrop-blur-md"
        )}
      >
        <div className="hidden bg-ink text-white lg:block">
          <div className="container-qaswa flex min-h-9 items-center justify-between gap-4 text-xs">
            <span className="text-white/80">{siteConfig.contact.city[locale]}</span>
            <div className="flex flex-wrap items-center gap-x-5">
              {siteConfig.contact.phones.map((phone) => (
                <a key={phone.international} href={"tel:" + phone.international} className="hover:text-brand-amber">
                  <bdi dir="ltr">{phone.display}</bdi>
                </a>
              ))}
              <a href={siteConfig.contact.emailHref} className="hover:text-brand-amber">
                <bdi dir="ltr">{siteConfig.contact.email}</bdi>
              </a>
            </div>
          </div>
        </div>
        <div className="container-qaswa flex h-16 sm:h-[4.5rem] items-center justify-between gap-4">
          {/* Logo Start */}
          <Link
            href="/"
            aria-label={siteConfig.legalName[locale]}
            className="shrink-0 rounded-xl"
          >
            <QaswaLogo locale={locale} />
          </Link>

          {/* Centered Desktop Links */}
          <nav
            aria-label={t("menuTitle")}
            className="hidden lg:flex items-center gap-1"
          >
            {navItems.map((item) => (
              <a
                key={item.key}
                href={item.href}
                className="rounded-md px-2.5 py-2 xl:px-3 text-sm font-semibold text-slate transition-colors duration-200 hover:bg-canvas hover:text-brand-blue"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* End Actions: Language Switcher + Orange Pill CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <LanguageSwitcher />
            <QaswaLinkButton
              href="#cta-contact"
              variant="primary"
              size="md"
              showArrow
            >
              {t("getQuote")}
            </QaswaLinkButton>
          </div>

          {/* Mobile Controls */}
          <div className="flex items-center gap-2.5 lg:hidden">
            <LanguageSwitcher />
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-expanded={drawerOpen}
              aria-controls="qaswa-mobile-drawer"
              aria-label={t("menuTitle")}
              className="inline-flex h-11 w-11 items-center justify-center rounded-pill border border-line bg-surface text-ink shadow-xs transition-colors hover:bg-canvas"
            >
              <Menu className="h-5 w-5 stroke-[1.75]" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Slide-in Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <div
            id="qaswa-mobile-drawer"
            role="dialog"
            aria-modal="true"
            aria-label={t("menuTitle")}
            className="fixed inset-0 z-[60] lg:hidden"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
              onClick={() => setDrawerOpen(false)}
              className="fixed inset-0 bg-ink/35 backdrop-blur-xs"
            />

            <motion.div
              initial={{
                x: shouldReduceMotion ? 0 : isRtl ? "-100%" : "100%",
                opacity: shouldReduceMotion ? 0 : 1,
              }}
              animate={{ x: 0, opacity: 1 }}
              exit={{
                x: shouldReduceMotion ? 0 : isRtl ? "-100%" : "100%",
                opacity: shouldReduceMotion ? 0 : 1,
              }}
              transition={{
                type: "spring",
                damping: 28,
                stiffness: 280,
              }}
              className="fixed inset-y-0 end-0 flex w-full max-w-sm flex-col justify-between border-s border-line bg-surface p-6 shadow-float overflow-y-auto"
            >
              <div>
                <div className="flex items-center justify-between border-b border-line pb-5">
                  <QaswaLogo locale={locale} showTagline />
                  <button
                    type="button"
                    onClick={() => setDrawerOpen(false)}
                    aria-label={tCommon("close")}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-pill border border-line bg-canvas text-ink transition-colors hover:bg-brand-blue-tint"
                  >
                    <X className="h-5 w-5 stroke-[1.75]" />
                  </button>
                </div>

                <nav className="mt-6 flex flex-col gap-1.5">
                  {navItems.map((item) => (
                    <a
                      key={item.key}
                      href={item.href}
                      onClick={() => setDrawerOpen(false)}
                      className="group flex items-center justify-between rounded-2xl px-4 py-3.5 font-display text-base font-bold text-ink transition-colors hover:bg-canvas hover:text-brand-blue"
                    >
                      <span>{item.label}</span>
                      <ArrowRight className="h-4 w-4 text-subtle transition-transform group-hover:translate-x-1 group-hover:text-brand-orange rtl:rotate-180 rtl:group-hover:-translate-x-1" />
                    </a>
                  ))}
                </nav>
              </div>

              <div className="mt-8 space-y-4 border-t border-line pt-6">
                <p className="text-eyebrow text-subtle">{t("directEnquiry")}</p>
                <ul className="space-y-2 text-sm font-semibold text-ink">
                  {siteConfig.contact.phones.map((phone) => (
                    <li key={phone.international}>
                      <a href={"tel:" + phone.international} className="inline-flex min-h-8 items-center gap-2 hover:text-brand-orange">
                        <Phone className="size-4 text-brand-blue" aria-hidden="true" />
                        <bdi dir="ltr">{phone.display}</bdi>
                      </a>
                    </li>
                  ))}
                  <li>
                    <a href={siteConfig.contact.emailHref} className="inline-flex min-h-8 items-center gap-2 hover:text-brand-orange">
                      <Mail className="size-4 text-brand-blue" aria-hidden="true" />
                      <bdi dir="ltr">{siteConfig.contact.email}</bdi>
                    </a>
                  </li>
                </ul>
                <div>
                  <a
                    href={siteConfig.contact.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-pill border border-brand-blue/25 bg-brand-blue-tint px-4 py-3 text-sm font-bold text-brand-blue transition-colors hover:bg-brand-blue hover:text-surface"
                  >
                    <MessageCircle className="h-4 w-4 stroke-[1.75]" />
                    <span>{tCommon("whatsapp")}</span>
                  </a>
                </div>
                <QaswaLinkButton
                  href="#cta-contact"
                  onClick={() => setDrawerOpen(false)}
                  variant="primary"
                  size="lg"
                  className="w-full"
                >
                  {t("getQuote")}
                </QaswaLinkButton>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
