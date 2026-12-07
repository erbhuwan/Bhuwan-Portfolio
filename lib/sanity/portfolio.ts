import { cacheLife, cacheTag } from "next/cache";
import type { SanityImageSource } from "@sanity/image-url";
import {
  PORTFOLIO_SITE_QUERY,
  sanityClient,
  urlFor,
  type SanityAboutSection,
  type SanityContactSection,
  type SanityHeroSection,
  type SanityPortfolioQueryResult,
  type SanityProjectsSection,
  type SanitySiteSettings,
  type SanitySkillsSection,
} from "@/lib/sanity";

export type SocialPlatformId =
  | "github"
  | "linkedin"
  | "x"
  | "instagram"
  | "facebook"
  | "whatsapp";

export type NavIconKey = "folder" | "code" | "user" | "mail";
export type SpecialtyArtworkKey = "frontend" | "backend" | "embedded";
export type SkillBentoMode =
  | "top-banner"
  | "split-right"
  | "split-left"
  | "tall-hero";
export type SkillGridSpan = "wide" | "narrow" | "tall";
export type SkillCurve = "arch" | "wave" | "tilt";
export type SkillIconKey =
  | "code"
  | "server"
  | "database"
  | "cpu"
  | "terminal";
export type SkillArtworkKey =
  | "frontend"
  | "backend"
  | "database"
  | "embedded"
  | "tooling";

export interface LinkItem {
  label: string;
  href: string;
}

export interface NavLinkData {
  label: string;
  href: string;
  iconKey: NavIconKey;
}

export interface SiteSettingsData {
  brandName: string;
  loaderRole: string;
  loaderPortraitUrl: string | null;
  resumeUrl: string | null;
  githubUrl: string | null;
  navLinks: NavLinkData[];
  seo: {
    siteUrl: string | null;
    siteTitle: string | null;
    metaDescription: string | null;
    keywords: string[];
    ogImageUrl: string | null;
    twitterImageUrl: string | null;
  };
}

export interface HeroSpecialtyData {
  title: string;
  description: string;
  artworkKey: SpecialtyArtworkKey;
}

export interface HeroSectionData {
  portraitUrl: string | null;
  portraitAlt: string;
  roleEyebrow: string;
  headlinePrefix: string;
  morphPhrases: string[];
  bio: {
    prefix: string;
    fullName: string;
    betweenNameAndLocation: string;
    location: string;
    betweenLocationAndDegree: string;
    degree: string;
    suffix: string;
  };
  primaryCta: LinkItem | null;
  secondaryCta: LinkItem | null;
  specialties: HeroSpecialtyData[];
}

export interface ProjectsSectionData {
  eyebrow: string;
  headingPrefix: string;
  headingHighlight: string;
  headingSuffix: string;
  description: string;
  allCategoryLabel: string;
  calloutHeading: string;
  calloutDescription: string;
  calloutCta: LinkItem | null;
}

export interface SkillGroupData {
  title: string;
  bentoMode: SkillBentoMode;
  gridSpan: SkillGridSpan;
  curve: SkillCurve;
  iconKey: SkillIconKey;
  artworkKey: SkillArtworkKey;
  skills: Array<{ id: string; label: string }>;
}

export interface SkillsSectionData {
  eyebrow: string;
  headingPrefix: string;
  headingHighlight: string;
  headingSuffix: string;
  description: string;
  groups: SkillGroupData[];
}

export interface AboutPhotoData {
  src: string;
  alt: string;
}

export interface ExperienceGroupData {
  company: string;
  context: string;
  isCurrent: boolean;
  roles: Array<{
    id: string;
    position: string;
    meta: string;
    period: string;
  }>;
}

export interface EducationItemData {
  degree: string;
  institution: string;
  period: string;
}

export interface JourneyItemData {
  year: string;
  title: string;
  description: string;
}

export interface AboutSectionData {
  eyebrow: string;
  headingPrefix: string;
  headingHighlight: string;
  paragraphs: string[];
  galleryPhotos: AboutPhotoData[];
  experienceEyebrow: string;
  experienceHeadingPrefix: string;
  experienceHeadingHighlight: string;
  experienceGroups: ExperienceGroupData[];
  educationEyebrow: string;
  educationHeadingPrefix: string;
  educationHeadingHighlight: string;
  educationWatermark: string;
  educationItems: EducationItemData[];
  journeyEyebrow: string;
  journeyHeadingPrefix: string;
  journeyHeadingHighlight: string;
  journeyHeadingSuffix: string;
  journeyTimeline: JourneyItemData[];
}

export interface SocialLinkData {
  id: SocialPlatformId;
  label: string;
  href: string;
}

export interface ContactSectionData {
  eyebrow: string;
  heading: string;
  description: string;
  email: string | null;
  socialLinks: SocialLinkData[];
  copyrightText: string;
}

export interface PortfolioSiteData {
  siteSettings: SiteSettingsData | null;
  heroSection: HeroSectionData | null;
  projectsSection: ProjectsSectionData | null;
  skillsSection: SkillsSectionData | null;
  aboutSection: AboutSectionData | null;
  contactSection: ContactSectionData | null;
}

function clean(value?: string | null): string {
  return value?.trim() ?? "";
}

function normalizeUrl(url?: string | null): string | null {
  const trimmed = clean(url);
  if (!trimmed) return null;
  if (
    trimmed.startsWith("/") ||
    trimmed.startsWith("#") ||
    /^https?:\/\//i.test(trimmed) ||
    /^mailto:/i.test(trimmed)
  ) {
    return trimmed;
  }
  return `https://${trimmed}`;
}

function buildImageUrl(
  source: SanityImageSource | undefined,
  width: number
): string | null {
  if (!source) return null;
  if (typeof source === "object" && "asset" in source && !source.asset) {
    return null;
  }
  try {
    return urlFor(source).width(width).fit("max").auto("format").url();
  } catch {
    return null;
  }
}

function toLink(
  raw?: { label?: string | null; href?: string | null } | null
): LinkItem | null {
  const label = clean(raw?.label);
  const href = normalizeUrl(raw?.href);
  if (!label || !href) return null;
  return { label, href };
}

function mapSiteSettings(
  raw?: SanitySiteSettings | null
): SiteSettingsData | null {
  if (!raw) return null;

  const navLinks: NavLinkData[] = (raw.navLinks ?? [])
    .map((item) => {
      const label = clean(item?.label);
      const href = normalizeUrl(item?.href);
      if (!label || !href) return null;
      return {
        label,
        href,
        iconKey: item?.iconKey ?? "folder",
      };
    })
    .filter((item): item is NavLinkData => Boolean(item));

  return {
    brandName: clean(raw.brandName),
    loaderRole: clean(raw.loaderRole),
    loaderPortraitUrl: buildImageUrl(raw.loaderPortrait, 800),
    resumeUrl: normalizeUrl(raw.resumeUrl),
    githubUrl: normalizeUrl(raw.githubUrl),
    navLinks,
    seo: {
      siteUrl: normalizeUrl(raw.seo?.siteUrl),
      siteTitle: clean(raw.seo?.siteTitle) || null,
      metaDescription: clean(raw.seo?.metaDescription) || null,
      keywords: (raw.seo?.keywords ?? [])
        .map((kw) => clean(kw))
        .filter(Boolean),
      ogImageUrl: buildImageUrl(raw.seo?.ogImage, 1200),
      twitterImageUrl: buildImageUrl(raw.seo?.twitterImage, 1200),
    },
  };
}

function mapHeroSection(
  raw?: SanityHeroSection | null
): HeroSectionData | null {
  if (!raw) return null;

  return {
    portraitUrl: buildImageUrl(raw.portrait, 640),
    portraitAlt: clean(raw.portraitAlt),
    roleEyebrow: clean(raw.roleEyebrow),
    headlinePrefix: clean(raw.headlinePrefix),
    morphPhrases: (raw.morphPhrases ?? []).map((p) => clean(p)).filter(Boolean),
    bio: {
      prefix: clean(raw.bio?.prefix),
      fullName: clean(raw.bio?.fullName),
      betweenNameAndLocation: clean(raw.bio?.betweenNameAndLocation),
      location: clean(raw.bio?.location),
      betweenLocationAndDegree: clean(raw.bio?.betweenLocationAndDegree),
      degree: clean(raw.bio?.degree),
      suffix: clean(raw.bio?.suffix),
    },
    primaryCta: toLink(raw.primaryCta),
    secondaryCta: toLink(raw.secondaryCta),
    specialties: (raw.specialties ?? [])
      .map((item) => {
        const title = clean(item?.title);
        const description = clean(item?.description);
        if (!title || !description) return null;
        return {
          title,
          description,
          artworkKey: item?.artworkKey ?? "frontend",
        };
      })
      .filter((item): item is HeroSpecialtyData => Boolean(item)),
  };
}

function mapProjectsSection(
  raw?: SanityProjectsSection | null
): ProjectsSectionData | null {
  if (!raw) return null;

  return {
    eyebrow: clean(raw.eyebrow),
    headingPrefix: clean(raw.headingPrefix),
    headingHighlight: clean(raw.headingHighlight),
    headingSuffix: clean(raw.headingSuffix),
    description: clean(raw.description),
    allCategoryLabel: clean(raw.allCategoryLabel),
    calloutHeading: clean(raw.calloutHeading),
    calloutDescription: clean(raw.calloutDescription),
    calloutCta: toLink(raw.calloutCta),
  };
}

function mapSkillsSection(
  raw?: SanitySkillsSection | null
): SkillsSectionData | null {
  if (!raw) return null;

  const groups: SkillGroupData[] = (raw.groups ?? [])
    .map((group) => {
      const title = clean(group?.title);
      if (!title) return null;
      const skills = (group?.skills ?? [])
        .map((skill) => {
          const id = clean(skill?.iconId);
          const label = clean(skill?.label);
          if (!id || !label) return null;
          return { id, label };
        })
        .filter((s): s is { id: string; label: string } => Boolean(s));

      return {
        title,
        bentoMode: group?.bentoMode ?? "top-banner",
        gridSpan: group?.gridSpan ?? "wide",
        curve: group?.curve ?? "arch",
        iconKey: group?.iconKey ?? "code",
        artworkKey: group?.artworkKey ?? "frontend",
        skills,
      };
    })
    .filter((g): g is SkillGroupData => Boolean(g));

  return {
    eyebrow: clean(raw.eyebrow),
    headingPrefix: clean(raw.headingPrefix),
    headingHighlight: clean(raw.headingHighlight),
    headingSuffix: clean(raw.headingSuffix),
    description: clean(raw.description),
    groups,
  };
}

function mapAboutSection(
  raw?: SanityAboutSection | null
): AboutSectionData | null {
  if (!raw) return null;

  const galleryPhotos: AboutPhotoData[] = (raw.galleryPhotos ?? [])
    .map((item) => {
      const src = buildImageUrl(item?.image, 900);
      if (!src) return null;
      return { src, alt: clean(item?.alt) };
    })
    .filter((p): p is AboutPhotoData => Boolean(p));

  const experienceGroups: ExperienceGroupData[] = (raw.experienceGroups ?? [])
    .map((group, gIdx) => {
      const company = clean(group?.company);
      if (!company) return null;
      const roles = (group?.roles ?? [])
        .map((role, rIdx) => {
          const position = clean(role?.position);
          const period = clean(role?.period);
          if (!position || !period) return null;
          return {
            id: `${gIdx}-${rIdx}-${position}`,
            position,
            meta: clean(role?.meta),
            period,
          };
        })
        .filter(
          (r): r is ExperienceGroupData["roles"][number] => Boolean(r)
        );
      return {
        company,
        context: clean(group?.context),
        isCurrent: Boolean(group?.isCurrent),
        roles,
      };
    })
    .filter((g): g is ExperienceGroupData => Boolean(g));

  const educationItems: EducationItemData[] = (raw.educationItems ?? [])
    .map((item) => {
      const degree = clean(item?.degree);
      const institution = clean(item?.institution);
      const period = clean(item?.period);
      if (!degree && !institution) return null;
      return { degree, institution, period };
    })
    .filter((e): e is EducationItemData => Boolean(e));

  const journeyTimeline: JourneyItemData[] = (raw.journeyTimeline ?? [])
    .map((item) => {
      const year = clean(item?.year);
      const title = clean(item?.title);
      const description = clean(item?.description);
      if (!year || !title) return null;
      return { year, title, description };
    })
    .filter((j): j is JourneyItemData => Boolean(j));

  return {
    eyebrow: clean(raw.eyebrow),
    headingPrefix: clean(raw.headingPrefix),
    headingHighlight: clean(raw.headingHighlight),
    paragraphs: (raw.paragraphs ?? []).map((p) => clean(p)).filter(Boolean),
    galleryPhotos,
    experienceEyebrow: clean(raw.experienceEyebrow),
    experienceHeadingPrefix: clean(raw.experienceHeadingPrefix),
    experienceHeadingHighlight: clean(raw.experienceHeadingHighlight),
    experienceGroups,
    educationEyebrow: clean(raw.educationEyebrow),
    educationHeadingPrefix: clean(raw.educationHeadingPrefix),
    educationHeadingHighlight: clean(raw.educationHeadingHighlight),
    educationWatermark: clean(raw.educationWatermark),
    educationItems,
    journeyEyebrow: clean(raw.journeyEyebrow),
    journeyHeadingPrefix: clean(raw.journeyHeadingPrefix),
    journeyHeadingHighlight: clean(raw.journeyHeadingHighlight),
    journeyHeadingSuffix: clean(raw.journeyHeadingSuffix),
    journeyTimeline,
  };
}

function mapContactSection(
  raw?: SanityContactSection | null
): ContactSectionData | null {
  if (!raw) return null;

  const socialLinks: SocialLinkData[] = (raw.socialLinks ?? [])
    .map((item) => {
      const id = item?.platform;
      const label = clean(item?.label);
      const href = normalizeUrl(item?.url);
      if (!id || !label || !href) return null;
      return { id, label, href };
    })
    .filter((s): s is SocialLinkData => Boolean(s));

  return {
    eyebrow: clean(raw.eyebrow),
    heading: clean(raw.heading),
    description: clean(raw.description),
    email: clean(raw.email) || null,
    socialLinks,
    copyrightText: clean(raw.copyrightText),
  };
}

/**
 * Fetches all site-wide & per-section content from Sanity,
 * cached with Next.js Cache Components (`'use cache'`).
 */
export async function getPortfolioSiteData(): Promise<PortfolioSiteData> {
  "use cache";
  cacheLife({ stale: 300, revalidate: 300, expire: 3600 });
  cacheTag(
    "portfolio-site",
    "site-settings",
    "hero",
    "projects-section",
    "skills",
    "about",
    "contact"
  );

  try {
    const raw =
      await sanityClient.fetch<SanityPortfolioQueryResult>(PORTFOLIO_SITE_QUERY);

    return {
      siteSettings: mapSiteSettings(raw?.siteSettings),
      heroSection: mapHeroSection(raw?.heroSection),
      projectsSection: mapProjectsSection(raw?.projectsSection),
      skillsSection: mapSkillsSection(raw?.skillsSection),
      aboutSection: mapAboutSection(raw?.aboutSection),
      contactSection: mapContactSection(raw?.contactSection),
    };
  } catch (error) {
    console.error("Failed to fetch portfolio data from Sanity:", error);
    return {
      siteSettings: null,
      heroSection: null,
      projectsSection: null,
      skillsSection: null,
      aboutSection: null,
      contactSection: null,
    };
  }
}
