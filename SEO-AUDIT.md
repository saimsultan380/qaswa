# Qaswa technical SEO audit

The production origin defaults to `https://qaswaest.com`, which matches the business email domain. Set `NEXT_PUBLIC_SITE_URL` before building if the production hostname changes.

| Area | Finding | Resolution |
| --- | --- | --- |
| Host and protocol | The previous canonical origin was `https://qaswa.sa`. The app had no permanent www redirect. | A shared HTTPS origin controls metadata, structured data, robots and sitemap URLs. The app returns a 308 from the configured www host, preserving the path and query. |
| Primary entry | The homepage returned a temporary locale redirect. | The homepage permanently redirects to the English entry. Language switching remains available on both pages. |
| International targeting | Locale middleware emitted request-origin alternate links in addition to HTML hreflang. The sources used different default URLs. | English and Arabic have self-referencing canonicals and matching reciprocal alternates. English is the fallback. Sitemap alternates use the same URL map. |
| Search snippets and sharing | The locale pages lacked social preview images. | Each homepage has a localized title, description, Open Graph and X metadata, and an absolute URL for the 1200×630 Qaswa preview image. |
| Structured data | The site had no WebSite entity. A mixed product and service list described the homepage. | WebSite, WebPage and LocalBusiness entries share stable IDs and use the public contact details and brand mark. |
| Crawl and index controls | The crawl files depended on the old origin and the sitemap used a fixed priority and change frequency. | Robots points to the HTTPS sitemap. The sitemap lists the two canonical homepage URLs and their alternates. Unknown pages return 404. |
| Favicon and brand | The browser favicon was the framework default. | The site, square 192×192 PNG, multi-size ICO, and Apple touch icon use the same Qaswa mark. The PNG has a stable URL. |
| Performance | The English page advertised ten font preloads. | Inter and Plus Jakarta Sans use variable weights. Arabic font files are loaded when needed. The hero image retains responsive sizing and preload. |

## Production checks

The selected [public domain](https://qaswaest.com/) showed a Hostinger parking page during this audit. The application was verified against a local production build, including requests with the intended production host headers.

1. Attach the apex and www hostnames to the deployment and provide TLS certificates for both. Enable HTTP-to-HTTPS redirection at the hosting layer.
2. Check the root redirect, both language pages, both hostname variants, and public access to `/robots.txt`, `/sitemap.xml`, and `/brand/qaswa-mark.png`.
3. Submit the sitemap in Google Search Console and inspect both pages. Google controls the selected title, site name and favicon, and must recrawl the deployed site to process updates.
4. Use production field data for Core Web Vitals once traffic is available. Local build checks do not establish production performance or indexing.

References include [Google's canonical guidance](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls), [localized URL guidance](https://developers.google.com/search/docs/specialty/international/localized-versions), [site name guidance](https://developers.google.com/search/docs/appearance/site-names), and [search favicon requirements](https://developers.google.com/search/docs/appearance/favicon-in-search).
