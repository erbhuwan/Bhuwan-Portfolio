import { ProjectsSectionClient } from "@/components/ProjectsSectionClient";
import type { ProjectsSectionData } from "@/lib/sanity/portfolio";
import { getAllProjects } from "@/lib/sanity/projects";

/**
 * Server Component that loads all portfolio projects and categories from Sanity
 * and renders the interactive ProjectsSectionClient component.
 */
export async function ProjectsSection({
  section,
}: {
  section: ProjectsSectionData | null;
}) {
  const { projects, categories, hasError } = await getAllProjects();
  return (
    <ProjectsSectionClient
      section={section}
      projects={projects}
      categories={categories}
      hasError={hasError}
    />
  );
}
