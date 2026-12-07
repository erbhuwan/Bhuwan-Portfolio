import { Suspense } from "react";
import { AboutSection } from "@/components/AboutSection";
import { Hero } from "@/components/Hero";
import { ProjectsSection } from "@/components/ProjectsSection";
import { ProjectsSkeleton } from "@/components/ProjectsSkeleton";
import { SkillsSection } from "@/components/SkillsSection";
import { Separator } from "@/components/ui/separator";
import { getPortfolioSiteData } from "@/lib/sanity/portfolio";

function SectionSeparator() {
  return <Separator className="w-full bg-border/80" />;
}

export default async function Home() {
  const {
    siteSettings,
    heroSection,
    projectsSection,
    skillsSection,
    aboutSection,
    contactSection,
  } = await getPortfolioSiteData();

  const siteUrl = siteSettings?.seo.siteUrl;
  const fullName = heroSection?.bio.fullName || siteSettings?.brandName;

  const structuredData =
    siteUrl && fullName
      ? {
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "WebSite",
              "@id": `${siteUrl}/#website`,
              url: siteUrl,
              name: fullName,
              ...(siteSettings?.seo.metaDescription
                ? { description: siteSettings.seo.metaDescription }
                : {}),
              inLanguage: "en-US",
            },
            {
              "@type": "Person",
              "@id": `${siteUrl}/#person`,
              name: fullName,
              url: siteUrl,
              ...(siteSettings?.seo.ogImageUrl
                ? { image: siteSettings.seo.ogImageUrl }
                : {}),
              ...(contactSection?.email
                ? { email: `mailto:${contactSection.email}` }
                : {}),
              ...(heroSection?.roleEyebrow
                ? { jobTitle: heroSection.roleEyebrow }
                : {}),
              ...(contactSection?.socialLinks?.length
                ? {
                    sameAs: contactSection.socialLinks.map((s) => s.href),
                  }
                : {}),
            },
          ],
        }
      : null;

  return (
    <main className="flex flex-1 flex-col bg-background text-foreground">
      {structuredData ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      ) : null}
      <Hero data={heroSection} />
      {heroSection ? <SectionSeparator /> : null}
      <Suspense fallback={<ProjectsSkeleton />}>
        <ProjectsSection section={projectsSection} />
      </Suspense>
      {skillsSection ? <SectionSeparator /> : null}
      <SkillsSection data={skillsSection} />
      {aboutSection ? <SectionSeparator /> : null}
      <AboutSection data={aboutSection} />
    </main>
  );
}
