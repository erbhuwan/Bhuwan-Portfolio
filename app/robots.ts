import type { MetadataRoute } from "next";
import { getPortfolioSiteData } from "@/lib/sanity/portfolio";

export default async function robots(): Promise<MetadataRoute.Robots> {
  const { siteSettings } = await getPortfolioSiteData();
  const siteUrl = siteSettings?.seo.siteUrl;

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/studio", "/studio/"],
      },
    ],
    ...(siteUrl
      ? {
          sitemap: `${siteUrl}/sitemap.xml`,
          host: siteUrl,
        }
      : {}),
  };
}
