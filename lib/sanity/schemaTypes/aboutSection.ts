import { defineArrayMember, defineField, defineType } from "sanity";

export const aboutSectionType = defineType({
  name: "aboutSection",
  title: "About Section",
  type: "document",
  fields: [
    defineField({ name: "eyebrow", title: "About Eyebrow", type: "string" }),
    defineField({ name: "headingPrefix", title: "Heading Prefix", type: "string" }),
    defineField({ name: "headingHighlight", title: "Heading Highlight", type: "string" }),
    defineField({
      name: "paragraphs",
      title: "Introduction Paragraphs",
      type: "array",
      of: [defineArrayMember({ type: "text", rows: 3 })],
    }),
    defineField({
      name: "galleryPhotos",
      title: "Gallery Photos",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({
              name: "image",
              title: "Photo",
              type: "image",
              options: { hotspot: true },
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "alt",
              title: "Alt Text",
              type: "string",
              validation: (rule) => rule.required(),
            }),
          ],
          preview: {
            select: { title: "alt", media: "image" },
          },
        }),
      ],
    }),
    defineField({ name: "experienceEyebrow", title: "Experience Eyebrow", type: "string" }),
    defineField({ name: "experienceHeadingPrefix", title: "Experience Heading Prefix", type: "string" }),
    defineField({ name: "experienceHeadingHighlight", title: "Experience Heading Highlight", type: "string" }),
    defineField({
      name: "experienceGroups",
      title: "Work Experience",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({
              name: "company",
              title: "Company / Context Title",
              type: "string",
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "context",
              title: "Duration & Location",
              type: "string",
            }),
            defineField({
              name: "isCurrent",
              title: "Current Position",
              type: "boolean",
              initialValue: false,
            }),
            defineField({
              name: "roles",
              title: "Roles",
              type: "array",
              of: [
                defineArrayMember({
                  type: "object",
                  fields: [
                    defineField({
                      name: "position",
                      title: "Position",
                      type: "string",
                      validation: (rule) => rule.required(),
                    }),
                    defineField({
                      name: "meta",
                      title: "Employment Type / Focus",
                      type: "string",
                    }),
                    defineField({
                      name: "period",
                      title: "Date Range",
                      type: "string",
                      validation: (rule) => rule.required(),
                    }),
                  ],
                  preview: {
                    select: { title: "position", subtitle: "period" },
                  },
                }),
              ],
            }),
          ],
          preview: {
            select: { title: "company", subtitle: "context" },
          },
        }),
      ],
    }),
    defineField({ name: "educationEyebrow", title: "Education Eyebrow", type: "string" }),
    defineField({ name: "educationHeadingPrefix", title: "Education Heading Prefix", type: "string" }),
    defineField({ name: "educationHeadingHighlight", title: "Education Heading Highlight", type: "string" }),
    defineField({ name: "educationWatermark", title: "Education Watermark Label", type: "string" }),
    defineField({
      name: "educationItems",
      title: "Education Entries",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({
              name: "degree",
              title: "Degree / Program",
              type: "string",
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "institution",
              title: "Institution",
              type: "string",
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "period",
              title: "Date Range",
              type: "string",
              validation: (rule) => rule.required(),
            }),
          ],
          preview: {
            select: { title: "degree", subtitle: "period" },
          },
        }),
      ],
    }),
    defineField({ name: "journeyEyebrow", title: "Journey Eyebrow", type: "string" }),
    defineField({ name: "journeyHeadingPrefix", title: "Journey Heading Prefix", type: "string" }),
    defineField({ name: "journeyHeadingHighlight", title: "Journey Heading Highlight", type: "string" }),
    defineField({ name: "journeyHeadingSuffix", title: "Journey Heading Suffix", type: "string" }),
    defineField({
      name: "journeyTimeline",
      title: "Journey Timeline Milestones",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({
              name: "year",
              title: "Year / Period",
              type: "string",
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "title",
              title: "Milestone Title",
              type: "string",
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "description",
              title: "Description",
              type: "text",
              rows: 3,
              validation: (rule) => rule.required(),
            }),
          ],
          preview: {
            select: { title: "year", subtitle: "title" },
          },
        }),
      ],
    }),
  ],
  preview: {
    select: { title: "eyebrow", subtitle: "headingPrefix" },
    prepare({ title, subtitle }) {
      return {
        title: title || "About Section",
        subtitle: subtitle || "Bio, gallery, experience, education, timeline",
      };
    },
  },
});
