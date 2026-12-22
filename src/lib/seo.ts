import { canonicalOrigin } from "@/lib/site-url";
import { routing, type AppLocale } from "@/i18n/routing";

export function localizedHome(locale: AppLocale) {
  return canonicalOrigin + "/" + locale;
}

export const homeAlternates = {
  en: localizedHome("en"),
  ar: localizedHome("ar"),
  "x-default": localizedHome(routing.defaultLocale),
};

export const brandLogoPath = "/brand/qaswa-mark.png";
export const socialImagePath = "/brand/qaswa-social.jpg";
