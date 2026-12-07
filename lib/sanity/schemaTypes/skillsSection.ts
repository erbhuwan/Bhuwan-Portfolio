import { defineArrayMember, defineField, defineType } from "sanity";

export const skillsSectionType = defineType({
  name: "skillsSection",
  title: "Skills Section",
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
      name: "groups",
      title: "Skill Categories",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({
              name: "title",
              title: "Group Title",
              type: "string",
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "bentoMode",
              title: "Bento Layout Mode",
              type: "string",
              options: {
                list: [
                  { title: "Top Banner", value: "top-banner" },
                  { title: "Split Right", value: "split-right" },
                  { title: "Split Left", value: "split-left" },
                  { title: "Tall Hero", value: "tall-hero" },
                ],
              },
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "gridSpan",
              title: "Grid Span",
              type: "string",
              options: {
                list: [
                  { title: "Wide (7 cols)", value: "wide" },
                  { title: "Narrow (5 cols)", value: "narrow" },
                  { title: "Tall (5 cols, 2 rows)", value: "tall" },
                ],
              },
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "curve",
              title: "Underline Curve Style",
              type: "string",
              options: {
                list: [
                  { title: "Arch", value: "arch" },
                  { title: "Wave", value: "wave" },
                  { title: "Tilt", value: "tilt" },
                ],
              },
            }),
            defineField({
              name: "iconKey",
              title: "Header Icon",
              type: "string",
              options: {
                list: [
                  { title: "Code", value: "code" },
                  { title: "Server", value: "server" },
                  { title: "Database", value: "database" },
                  { title: "CPU", value: "cpu" },
                  { title: "Terminal", value: "terminal" },
                ],
              },
            }),
            defineField({
              name: "artworkKey",
              title: "Bento Illustration",
              type: "string",
              options: {
                list: [
                  { title: "Frontend Stage", value: "frontend" },
                  { title: "Backend Stage", value: "backend" },
                  { title: "Database Stage", value: "database" },
                  { title: "Embedded Stage", value: "embedded" },
                  { title: "Tooling Stage", value: "tooling" },
                ],
              },
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "skills",
              title: "Skills",
              type: "array",
              of: [
                defineArrayMember({
                  type: "object",
                  fields: [
                    defineField({
                      name: "iconId",
                      title: "SkillIcons.dev ID",
                      type: "string",
                      description: "Icon slug from skillicons.dev (e.g. react, nextjs, ts, nodejs).",
                      validation: (rule) => rule.required(),
                    }),
                    defineField({
                      name: "label",
                      title: "Display Label",
                      type: "string",
                      validation: (rule) => rule.required(),
                    }),
                  ],
                  preview: {
                    select: { title: "label", subtitle: "iconId" },
                  },
                }),
              ],
            }),
          ],
          preview: {
            select: { title: "title", subtitle: "bentoMode" },
          },
        }),
      ],
    }),
  ],
  preview: {
    select: { title: "eyebrow", subtitle: "description" },
    prepare({ title, subtitle }) {
      return {
        title: title || "Skills Section",
        subtitle: subtitle || "Bento skill categories and tools",
      };
    },
  },
});
