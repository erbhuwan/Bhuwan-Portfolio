import type { ReactNode } from "react";
import type { Metadata } from "next";
import { ContactFooter } from "@/components/ContactFooter";
import { LoaderProvider } from "@/components/LoaderContext";
import { Navbar } from "@/components/Navbar";
import { ScrollProgressIndicator } from "@/components/ScrollProgressIndicator";
import { SiteLoader } from "@/components/SiteLoader";
import { getPortfolioSiteData } from "@/lib/sanity/portfolio";

export async function generateMetadata(): Promise<Metadata> {
  const { siteSettings } = await getPortfolioSiteData();
  const seo = siteSettings?.seo;
  const siteUrl = seo?.siteUrl ?? undefined;
  const title = seo?.siteTitle ?? undefined;
  const description = seo?.metaDescription ?? undefined;
  const siteName = siteSettings?.brandName || undefined;
  const ogImageUrl = seo?.ogImageUrl ?? undefined;
  const twitterImageUrl = seo?.twitterImageUrl ?? ogImageUrl;

  let metadataBase: URL | undefined;
  if (siteUrl) {
    try {
      metadataBase = new URL(siteUrl);
    } catch {
      metadataBase = undefined;
    }
  }

  return {
    ...(metadataBase ? { metadataBase } : {}),
    ...(title ? { title } : {}),
    ...(description ? { description } : {}),
    ...(siteName ? { applicationName: siteName } : {}),
    ...(seo?.keywords?.length ? { keywords: seo.keywords } : {}),
    ...(siteName
      ? {
          authors: [{ name: siteName, ...(siteUrl ? { url: siteUrl } : {}) }],
          creator: siteName,
          publisher: siteName,
        }
      : {}),
    ...(siteUrl ? { alternates: { canonical: "/" } } : {}),
    openGraph: {
      type: "website",
      locale: "en_US",
      ...(siteUrl ? { url: siteUrl } : {}),
      ...(siteName ? { siteName } : {}),
      ...(title ? { title } : {}),
      ...(description ? { description } : {}),
      ...(ogImageUrl
        ? {
            images: [
              {
                url: ogImageUrl,
                width: 1200,
                height: 630,
                ...(title ? { alt: title } : {}),
              },
            ],
          }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      ...(title ? { title } : {}),
      ...(description ? { description } : {}),
      ...(twitterImageUrl ? { images: [twitterImageUrl] } : {}),
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  };
}

export default async function PortfolioLayout({
  children,
}: {
  children: ReactNode;
}) {
  const { siteSettings, contactSection } = await getPortfolioSiteData();

  return (
    <LoaderProvider>
      <SiteLoader
        brandName={siteSettings?.brandName}
        loaderRole={siteSettings?.loaderRole}
        portraitUrl={siteSettings?.loaderPortraitUrl}
      />
      <Navbar siteSettings={siteSettings} />
      {children}
      <ContactFooter contact={contactSection} siteSettings={siteSettings} />
      <ScrollProgressIndicator />
    </LoaderProvider>
  );
}
