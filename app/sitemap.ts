import type { MetadataRoute } from "next";
import { getPortfolioSiteData } from "@/lib/sanity/portfolio";

const LAST_UPDATED = new Date("2026-12-07T00:00:00.000Z");

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { siteSettings } = await getPortfolioSiteData();
  const siteUrl = siteSettings?.seo.siteUrl;

  if (!siteUrl) {
    return [];
  }

  return [
    {
      url: siteUrl,
      lastModified: LAST_UPDATED,
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
