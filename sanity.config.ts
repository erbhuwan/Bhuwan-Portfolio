import { defineConfig } from "sanity";
import { structureTool, type StructureBuilder } from "sanity/structure";
import { visionTool } from "@sanity/vision";
import { apiVersion, dataset, projectId } from "./lib/sanity/env";
import { schemaTypes } from "./lib/sanity/schemaTypes";

const SINGLETON_TYPES = new Set([
  "siteSettings",
  "heroSection",
  "projectsSection",
  "skillsSection",
  "aboutSection",
  "contactSection",
]);

function singletonItem(S: StructureBuilder, typeName: string, title: string) {
  return S.listItem()
    .title(title)
    .id(typeName)
    .child(S.document().schemaType(typeName).documentId(typeName));
}

export default defineConfig({
  name: "default",
  title: "Bhuwan Portfolio Studio",
  basePath: "/studio",
  projectId,
  dataset,
  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title("Portfolio Content")
          .items([
            singletonItem(S, "siteSettings", "Site & Navbar Settings"),
            S.divider(),
            singletonItem(S, "heroSection", "Hero Section"),
            singletonItem(S, "projectsSection", "Projects Section"),
            singletonItem(S, "skillsSection", "Skills Section"),
            singletonItem(S, "aboutSection", "About Section"),
            singletonItem(S, "contactSection", "Contact & Footer Section"),
            S.divider(),
            ...S.documentTypeListItems().filter(
              (item) => !SINGLETON_TYPES.has(item.getId() ?? "")
            ),
          ]),
    }),
    visionTool({ defaultApiVersion: apiVersion }),
  ],
  schema: {
    types: schemaTypes,
    templates: (templates) =>
      templates.filter((template) => !SINGLETON_TYPES.has(template.schemaType)),
  },
});
