import { defineQuery } from "next-sanity";

const projectFields = /* groq */ `
  _id,
  title,
  order,
  highlighted,
  description,
  createdAt,
  repoUrl,
  liveUrl,
  poster,
  "posterDimensions": poster.asset->metadata.dimensions{
    width,
    height,
    aspectRatio
  },
  images,
  "imageItems": images[]{
    "source": @,
    "dimensions": asset->metadata.dimensions{
      width,
      height,
      aspectRatio
    }
  },
  category[]->{
    _id,
    title
  },
  stack[]->{
    _id,
    title
  }
`;

export const ALL_PROJECTS_QUERY = defineQuery(/* groq */ `
  *[_type == "projects" && !(_id in path("drafts.**"))] | order(coalesce(order, 999999) asc, coalesce(highlighted, false) desc, createdAt desc) {
    ${projectFields}
  }
`);

export const CATEGORIES_QUERY = defineQuery(/* groq */ `
  *[_type == "category" && !(_id in path("drafts.**"))] | order(title asc) {
    _id,
    title
  }
`);

export const PORTFOLIO_SITE_QUERY = defineQuery(/* groq */ `{
  "siteSettings": *[_type == "siteSettings" && !(_id in path("drafts.**"))] | order(_updatedAt desc)[0] {
    brandName,
    loaderRole,
    loaderPortrait,
    resumeUrl,
    githubUrl,
    navLinks[]{
      label,
      href,
      iconKey
    },
    seo{
      siteUrl,
      siteTitle,
      metaDescription,
      keywords,
      ogImage,
      twitterImage
    }
  },
  "heroSection": *[_type == "heroSection" && !(_id in path("drafts.**"))] | order(_updatedAt desc)[0] {
    portrait,
    portraitAlt,
    roleEyebrow,
    headlinePrefix,
    morphPhrases,
    bio{
      prefix,
      fullName,
      betweenNameAndLocation,
      location,
      betweenLocationAndDegree,
      degree,
      suffix
    },
    primaryCta{ label, href },
    secondaryCta{ label, href },
    specialties[]{
      title,
      description,
      artworkKey
    }
  },
  "projectsSection": *[_type == "projectsSection" && !(_id in path("drafts.**"))] | order(_updatedAt desc)[0] {
    eyebrow,
    headingPrefix,
    headingHighlight,
    headingSuffix,
    description,
    allCategoryLabel,
    calloutHeading,
    calloutDescription,
    calloutCta{ label, href }
  },
  "skillsSection": *[_type == "skillsSection" && !(_id in path("drafts.**"))] | order(_updatedAt desc)[0] {
    eyebrow,
    headingPrefix,
    headingHighlight,
    headingSuffix,
    description,
    groups[]{
      title,
      bentoMode,
      gridSpan,
      curve,
      iconKey,
      artworkKey,
      skills[]{
        iconId,
        label
      }
    }
  },
  "aboutSection": *[_type == "aboutSection" && !(_id in path("drafts.**"))] | order(_updatedAt desc)[0] {
    eyebrow,
    headingPrefix,
    headingHighlight,
    paragraphs,
    galleryPhotos[]{
      image,
      alt
    },
    experienceEyebrow,
    experienceHeadingPrefix,
    experienceHeadingHighlight,
    experienceGroups[]{
      company,
      context,
      isCurrent,
      roles[]{
        position,
        meta,
        period
      }
    },
    educationEyebrow,
    educationHeadingPrefix,
    educationHeadingHighlight,
    educationWatermark,
    educationItems[]{
      degree,
      institution,
      period
    },
    journeyEyebrow,
    journeyHeadingPrefix,
    journeyHeadingHighlight,
    journeyHeadingSuffix,
    journeyTimeline[]{
      year,
      title,
      description
    }
  },
  "contactSection": *[_type == "contactSection" && !(_id in path("drafts.**"))] | order(_updatedAt desc)[0] {
    eyebrow,
    heading,
    description,
    email,
    socialLinks[]{
      platform,
      label,
      url
    },
    copyrightText
  }
}`);
