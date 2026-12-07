import type { SanityImageSource } from "@sanity/image-url";

export interface SanityCategory {
  _id: string;
  title: string;
}

export interface SanityStack {
  _id: string;
  title: string;
}

export interface SanityImageDimensions {
  width: number;
  height: number;
  aspectRatio?: number;
}

export interface SanityImageItem {
  source?: SanityImageSource;
  dimensions?: SanityImageDimensions | null;
}

export interface SanityProject {
  _id: string;
  title: string;
  order?: number | null;
  highlighted?: boolean;
  description?: string;
  createdAt?: string;
  category?: SanityCategory[];
  stack?: SanityStack[];
  poster?: SanityImageSource;
  posterDimensions?: SanityImageDimensions | null;
  images?: SanityImageSource[];
  imageItems?: SanityImageItem[] | null;
  repoUrl?: string;
  liveUrl?: string;
}

export interface SanityLink {
  label?: string | null;
  href?: string | null;
}

export interface SanitySiteSettings {
  brandName?: string | null;
  loaderRole?: string | null;
  loaderPortrait?: SanityImageSource;
  resumeUrl?: string | null;
  githubUrl?: string | null;
  navLinks?: Array<{
    label?: string | null;
    href?: string | null;
    iconKey?: "folder" | "code" | "user" | "mail" | null;
  }> | null;
  seo?: {
    siteUrl?: string | null;
    siteTitle?: string | null;
    metaDescription?: string | null;
    keywords?: string[] | null;
    ogImage?: SanityImageSource;
    twitterImage?: SanityImageSource;
  } | null;
}

export interface SanityHeroSection {
  portrait?: SanityImageSource;
  portraitAlt?: string | null;
  roleEyebrow?: string | null;
  headlinePrefix?: string | null;
  morphPhrases?: string[] | null;
  bio?: {
    prefix?: string | null;
    fullName?: string | null;
    betweenNameAndLocation?: string | null;
    location?: string | null;
    betweenLocationAndDegree?: string | null;
    degree?: string | null;
    suffix?: string | null;
  } | null;
  primaryCta?: SanityLink | null;
  secondaryCta?: SanityLink | null;
  specialties?: Array<{
    title?: string | null;
    description?: string | null;
    artworkKey?: "frontend" | "backend" | "embedded" | null;
  }> | null;
}

export interface SanityProjectsSection {
  eyebrow?: string | null;
  headingPrefix?: string | null;
  headingHighlight?: string | null;
  headingSuffix?: string | null;
  description?: string | null;
  allCategoryLabel?: string | null;
  calloutHeading?: string | null;
  calloutDescription?: string | null;
  calloutCta?: SanityLink | null;
}

export interface SanitySkillsSection {
  eyebrow?: string | null;
  headingPrefix?: string | null;
  headingHighlight?: string | null;
  headingSuffix?: string | null;
  description?: string | null;
  groups?: Array<{
    title?: string | null;
    bentoMode?: "top-banner" | "split-right" | "split-left" | "tall-hero" | null;
    gridSpan?: "wide" | "narrow" | "tall" | null;
    curve?: "arch" | "wave" | "tilt" | null;
    iconKey?: "code" | "server" | "database" | "cpu" | "terminal" | null;
    artworkKey?:
      | "frontend"
      | "backend"
      | "database"
      | "embedded"
      | "tooling"
      | null;
    skills?: Array<{
      iconId?: string | null;
      label?: string | null;
    }> | null;
  }> | null;
}

export interface SanityAboutSection {
  eyebrow?: string | null;
  headingPrefix?: string | null;
  headingHighlight?: string | null;
  paragraphs?: string[] | null;
  galleryPhotos?: Array<{
    image?: SanityImageSource;
    alt?: string | null;
  }> | null;
  experienceEyebrow?: string | null;
  experienceHeadingPrefix?: string | null;
  experienceHeadingHighlight?: string | null;
  experienceGroups?: Array<{
    company?: string | null;
    context?: string | null;
    isCurrent?: boolean | null;
    roles?: Array<{
      position?: string | null;
      meta?: string | null;
      period?: string | null;
    }> | null;
  }> | null;
  educationEyebrow?: string | null;
  educationHeadingPrefix?: string | null;
  educationHeadingHighlight?: string | null;
  educationWatermark?: string | null;
  educationItems?: Array<{
    degree?: string | null;
    institution?: string | null;
    period?: string | null;
  }> | null;
  journeyEyebrow?: string | null;
  journeyHeadingPrefix?: string | null;
  journeyHeadingHighlight?: string | null;
  journeyHeadingSuffix?: string | null;
  journeyTimeline?: Array<{
    year?: string | null;
    title?: string | null;
    description?: string | null;
  }> | null;
}

export interface SanityContactSection {
  eyebrow?: string | null;
  heading?: string | null;
  description?: string | null;
  email?: string | null;
  socialLinks?: Array<{
    platform?:
      | "github"
      | "linkedin"
      | "x"
      | "instagram"
      | "facebook"
      | "whatsapp"
      | null;
    label?: string | null;
    url?: string | null;
  }> | null;
  copyrightText?: string | null;
}

export interface SanityPortfolioQueryResult {
  siteSettings?: SanitySiteSettings | null;
  heroSection?: SanityHeroSection | null;
  projectsSection?: SanityProjectsSection | null;
  skillsSection?: SanitySkillsSection | null;
  aboutSection?: SanityAboutSection | null;
  contactSection?: SanityContactSection | null;
}
