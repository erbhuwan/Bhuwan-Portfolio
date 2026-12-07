import { cacheLife, cacheTag } from "next/cache";
import type { SanityImageSource } from "@sanity/image-url";
import {
  ALL_PROJECTS_QUERY,
  CATEGORIES_QUERY,
  sanityClient,
  urlFor,
  type SanityCategory,
  type SanityImageDimensions,
  type SanityProject,
} from "@/lib/sanity";

export interface ProjectImageData {
  url: string;
  width: number;
  height: number;
}

export interface ProjectCardData {
  id: string;
  title: string;
  order: number | null;
  highlighted: boolean;
  description: string;
  createdAt: string | null;
  categories: string[];
  stack: string[];
  poster: ProjectImageData | null;
  gallery: ProjectImageData[];
  liveUrl: string | null;
  repoUrl: string | null;
}

const DEFAULT_IMAGE_WIDTH = 1200;
const DEFAULT_IMAGE_HEIGHT = 750;

function normalizeUrl(url?: string | null): string | null {
  if (!url) return null;
  const trimmed = url.trim();
  if (!trimmed) return null;
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

function hasValidImageAsset(source: SanityImageSource | undefined): boolean {
  if (!source) return false;
  if (typeof source === "string") return source.trim().length > 0;
  if (typeof source === "object" && "asset" in source) {
    return Boolean(source.asset);
  }
  return false;
}

function buildImageData(
  source: SanityImageSource | undefined,
  dimensions?: SanityImageDimensions | null
): ProjectImageData | null {
  if (!hasValidImageAsset(source) || !source) return null;
  try {
    const url = urlFor(source).width(1400).fit("max").auto("format").url();
    const width =
      dimensions?.width && dimensions.width > 0
        ? Math.round(dimensions.width)
        : DEFAULT_IMAGE_WIDTH;
    const height =
      dimensions?.height && dimensions.height > 0
        ? Math.round(dimensions.height)
        : DEFAULT_IMAGE_HEIGHT;

    return { url, width, height };
  } catch {
    return null;
  }
}

function toProjectCardData(project: SanityProject): ProjectCardData {
  const categories = (project.category ?? [])
    .map((item) => item?.title?.trim())
    .filter((title): title is string => Boolean(title));

  const stack = (project.stack ?? [])
    .map((item) => item?.title?.trim())
    .filter((title): title is string => Boolean(title));

  const poster = buildImageData(project.poster, project.posterDimensions);

  const extraImages = (project.imageItems ?? [])
    .map((item) => buildImageData(item?.source, item?.dimensions))
    .filter((img): img is ProjectImageData => Boolean(img));

  const seenUrls = new Set<string>();
  const gallery: ProjectImageData[] = [];
  for (const img of [...(poster ? [poster] : []), ...extraImages]) {
    if (!seenUrls.has(img.url)) {
      seenUrls.add(img.url);
      gallery.push(img);
    }
  }

  return {
    id: project._id,
    title: project.title,
    order: typeof project.order === "number" ? project.order : null,
    highlighted: Boolean(project.highlighted),
    description: project.description?.trim() ?? "",
    createdAt: project.createdAt ?? null,
    categories,
    stack,
    poster,
    gallery,
    liveUrl: normalizeUrl(project.liveUrl),
    repoUrl: normalizeUrl(project.repoUrl),
  };
}

/**
 * Fetches all projects (ordered by Display Order index, then highlighted/newest)
 * and all categories from Sanity, cached with Next.js Cache Components.
 */
export async function getAllProjects(): Promise<{
  projects: ProjectCardData[];
  categories: string[];
  hasError: boolean;
}> {
  "use cache";
  cacheLife({ stale: 10, revalidate: 10, expire: 3600 });
  cacheTag("projects", "categories");

  try {
    const [rawProjects, rawCategories] = await Promise.all([
      sanityClient.fetch<SanityProject[]>(ALL_PROJECTS_QUERY),
      sanityClient.fetch<SanityCategory[]>(CATEGORIES_QUERY),
    ]);

    const projects = (rawProjects ?? []).map(toProjectCardData);
    const categorySet = new Set<string>();

    for (const cat of rawCategories ?? []) {
      const title = cat?.title?.trim();
      if (title) categorySet.add(title);
    }
    for (const project of projects) {
      for (const title of project.categories) {
        categorySet.add(title);
      }
    }

    return {
      projects,
      categories: Array.from(categorySet),
      hasError: false,
    };
  } catch (error) {
    console.error("Failed to fetch projects from Sanity:", error);
    return {
      projects: [],
      categories: [],
      hasError: true,
    };
  }
}
