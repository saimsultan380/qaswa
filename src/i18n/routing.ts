import { defineRouting } from "next-intl/routing";
import { defaultLocale } from "./locales";

export const routing = defineRouting({
  locales: ["en", "ar"],
  defaultLocale,
  alternateLinks: false,
  localePrefix: "always",
});

export type AppLocale = (typeof routing.locales)[number];
