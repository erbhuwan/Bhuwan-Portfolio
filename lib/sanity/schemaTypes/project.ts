import { defineArrayMember, defineField, defineType } from "sanity";

export const projectType = defineType({
  name: "projects",
  title: "Projects",
  type: "document",
  fields: [
    defineField({
      name: "order",
      title: "Display Order",
      type: "number",
      description:
        "Controls card position (1 appears first, 2 second, etc.). Leave blank to sort after ordered projects.",
      validation: (rule) => rule.integer().min(0),
    }),
    defineField({
      name: "highlighted",
      title: "Highlighted",
      type: "boolean",
      description: "Optional accent highlight on the project card.",
      initialValue: false,
    }),
    defineField({
      name: "createdAt",
      title: "Creation date",
      type: "date",
      options: {
        dateFormat: "DD-MM-YYYY",
      },
    }),
    defineField({
      name: "title",
      title: "Title",
      type: "string",
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "text",
    }),
    defineField({
      name: "category",
      title: "Category",
      type: "array",
      of: [defineArrayMember({ type: "reference", to: [{ type: "category" }] })],
    }),
    defineField({
      name: "stack",
      title: "Stack",
      type: "array",
      of: [defineArrayMember({ type: "reference", to: [{ type: "stack" }] })],
    }),
    defineField({
      name: "poster",
      title: "Poster",
      type: "image",
      options: {
        hotspot: true,
      },
    }),
    defineField({
      name: "images",
      title: "Gallery",
      type: "array",
      of: [defineArrayMember({ type: "image" })],
    }),
    defineField({
      name: "repoUrl",
      title: "Repo URL",
      type: "url",
    }),
    defineField({
      name: "liveUrl",
      title: "Live URL",
      type: "url",
    }),
  ],
  orderings: [
    {
      title: "Display Order",
      name: "displayOrderAsc",
      by: [
        { field: "order", direction: "asc" },
        { field: "createdAt", direction: "desc" },
      ],
    },
    {
      title: "Creation Date, Newest",
      name: "createdAtDesc",
      by: [{ field: "createdAt", direction: "desc" }],
    },
  ],
  preview: {
    select: {
      title: "title",
      order: "order",
      media: "poster",
      createdAt: "createdAt",
    },
    prepare({ title, order, media, createdAt }) {
      const orderPrefix =
        typeof order === "number" ? `#${order}` : "Unordered";
      const subtitle = createdAt ? `${orderPrefix} · ${createdAt}` : orderPrefix;
      return {
        title: title || "Untitled Project",
        subtitle,
        media,
      };
    },
  },
});
