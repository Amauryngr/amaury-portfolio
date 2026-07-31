import type { MetadataRoute } from "next";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://amaury-nogueira.vercel.app";

/* Static export: this route has no request to read, so it must resolve
   entirely at build time. `new Date()` would otherwise mark it dynamic and
   fail the export (Next 16 requires an explicit static opt-in here). */
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteUrl,
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
