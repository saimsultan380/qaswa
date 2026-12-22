const siteUrl = new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://qaswaest.com");

if (!["https:", "http:"].includes(siteUrl.protocol)) {
  throw new Error("NEXT_PUBLIC_SITE_URL must be an HTTP(S) origin.");
}

siteUrl.protocol = "https:";
siteUrl.hostname = siteUrl.hostname.replace(/^www\./i, "");

export const canonicalOrigin = siteUrl.origin;
export const wwwHostname = "www." + siteUrl.hostname;
