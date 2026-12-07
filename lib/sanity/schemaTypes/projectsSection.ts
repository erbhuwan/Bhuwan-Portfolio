import { defineField, defineType } from "sanity";
import { defineLinkObjectField } from "./fields";

export const projectsSectionType = defineType({
  name: "projectsSection",
  title: "Projects Section Settings",
  type: "document",
  fields: [
    defineField({
      name: "eyebrow",
      title: "Section Eyebrow",
      type: "string",
    }),
    defineField({
      name: "headingPrefix",
      title: "Heading Prefix",
      type: "string",
    }),
    defineField({
      name: "headingHighlight",
      title: "Heading Highlight",
      type: "string",
    }),
    defineField({
      name: "headingSuffix",
      title: "Heading Suffix",
      type: "string",
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "text",
      rows: 2,
    }),
    defineField({
      name: "allCategoryLabel",
      title: "All Filter Tab Label",
      type: "string",
    }),
    defineField({
      name: "calloutHeading",
      title: "Bottom Callout Heading",
      type: "string",
    }),
    defineField({
      name: "calloutDescription",
      title: "Bottom Callout Description",
      type: "text",
      rows: 2,
    }),
    defineLinkObjectField("calloutCta", "Bottom Callout CTA"),
  ],
  preview: {
    select: { title: "eyebrow", subtitle: "calloutHeading" },
    prepare({ title, subtitle }) {
      return {
        title: title || "Projects Section Settings",
        subtitle: subtitle || "Header, filter label, and callout CTA",
      };
    },
  },
});
