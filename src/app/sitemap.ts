import type { MetadataRoute } from "next";
import { localizedHome, homeAlternates } from "@/lib/seo";
import { routing } from "@/i18n/routing";

export default function sitemap(): MetadataRoute.Sitemap {
  return routing.locales.map((locale) => ({
    url: localizedHome(locale),
    alternates: { languages: homeAlternates },
  }));
}
