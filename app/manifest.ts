import type { MetadataRoute } from "next";
import { getPortfolioSiteData } from "@/lib/sanity/portfolio";

export default async function manifest(): Promise<MetadataRoute.Manifest> {
  const { siteSettings } = await getPortfolioSiteData();
  const name = siteSettings?.seo.siteTitle || siteSettings?.brandName || undefined;
  const shortName = siteSettings?.brandName || undefined;
  const description = siteSettings?.seo.metaDescription || undefined;

  return {
    ...(name ? { name } : {}),
    ...(shortName ? { short_name: shortName } : {}),
    ...(description ? { description } : {}),
    start_url: "/",
    display: "standalone",
    background_color: "#f7f6f2",
    theme_color: "#1f2b3a",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
      {
        src: "/icon.png",
        sizes: "512x512",
        type: "image/png",
      },
      {
        src: "/apple-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}
