import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";
import { canonicalOrigin, wwwHostname } from "./src/lib/site-url";
import { defaultLocale } from "./src/i18n/locales";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const nextConfig: NextConfig = {
  async redirects() {
    const www = [{ type: "host" as const, value: wwwHostname.replace(/\./g, "\\.") }];
    return [
      {
        source: "/",
        has: www,
        destination: canonicalOrigin + "/" + defaultLocale,
        permanent: true,
      },
      {
        source: "/:path*",
        has: www,
        destination: canonicalOrigin + "/:path*",
        permanent: true,
      },
      { source: "/", destination: "/" + defaultLocale, permanent: true },
    ];
  },
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default withNextIntl(nextConfig);
