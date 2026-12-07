import { revalidateTag } from "next/cache";
import { NextResponse } from "next/server";

const TAG_MAP: Record<string, string[]> = {
  siteSettings: ["portfolio-site", "site-settings"],
  heroSection: ["portfolio-site", "hero"],
  projectsSection: ["portfolio-site", "projects-section"],
  skillsSection: ["portfolio-site", "skills"],
  aboutSection: ["portfolio-site", "about"],
  contactSection: ["portfolio-site", "contact"],
  projects: ["projects"],
  category: ["projects", "categories"],
  stack: ["projects"],
};

export async function POST(request: Request) {
  const secret = process.env.SANITY_REVALIDATE_SECRET;
  if (secret) {
    const provided = request.headers.get("x-sanity-secret");
    if (provided !== secret) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }
  }

  let docType: string | undefined;
  try {
    const body = (await request.json()) as { _type?: string };
    docType = body?._type;
  } catch {
    // Allow tagless full revalidation if body is empty
  }

  const tags =
    docType && TAG_MAP[docType]
      ? TAG_MAP[docType]
      : [
          "portfolio-site",
          "site-settings",
          "hero",
          "projects-section",
          "skills",
          "about",
          "contact",
          "projects",
          "categories",
        ];

  for (const tag of tags) {
    revalidateTag(tag, "max");
  }

  return NextResponse.json({ revalidated: true, tags });
}
