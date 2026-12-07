import { defineArrayMember, defineField, defineType } from "sanity";
import { defineLinkObjectField } from "./fields";

export const heroSectionType = defineType({
  name: "heroSection",
  title: "Hero Section",
  type: "document",
  fields: [
    defineField({
      name: "portrait",
      title: "Hero Portrait",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "portraitAlt",
      title: "Portrait Alt Text",
      type: "string",
    }),
    defineField({
      name: "roleEyebrow",
      title: "Role Eyebrow",
      type: "string",
    }),
    defineField({
      name: "headlinePrefix",
      title: "Headline Prefix",
      type: "string",
      description: 'Text before the morphing phrases (e.g. "I build").',
    }),
    defineField({
      name: "morphPhrases",
      title: "Morphing Phrases",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
      validation: (rule) => rule.min(1),
    }),
    defineField({
      name: "bio",
      title: "Intro Bio Line",
      type: "object",
      fields: [
        defineField({ name: "prefix", title: "Prefix", type: "string" }),
        defineField({ name: "fullName", title: "Full Name (Highlighted)", type: "string" }),
        defineField({
          name: "betweenNameAndLocation",
          title: "Text Between Name & Location",
          type: "string",
        }),
        defineField({ name: "location", title: "Location (Highlighted)", type: "string" }),
        defineField({
          name: "betweenLocationAndDegree",
          title: "Text Between Location & Degree",
          type: "string",
        }),
        defineField({ name: "degree", title: "Degree / Field (Highlighted)", type: "string" }),
        defineField({ name: "suffix", title: "Suffix", type: "string" }),
      ],
    }),
    defineLinkObjectField("primaryCta", "Primary CTA Button"),
    defineLinkObjectField("secondaryCta", "Secondary CTA Button"),
    defineField({
      name: "specialties",
      title: "Specialty Cards",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({
              name: "title",
              title: "Title",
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
            defineField({
              name: "artworkKey",
              title: "Illustration Artwork",
              type: "string",
              options: {
                list: [
                  { title: "Frontend UI", value: "frontend" },
                  { title: "Backend & Systems", value: "backend" },
                  { title: "Embedded & IoT", value: "embedded" },
                ],
              },
              validation: (rule) => rule.required(),
            }),
          ],
          preview: {
            select: { title: "title", subtitle: "artworkKey" },
          },
        }),
      ],
    }),
  ],
  preview: {
    select: { title: "roleEyebrow", subtitle: "headlinePrefix", media: "portrait" },
    prepare({ title, subtitle, media }) {
      return {
        title: title || "Hero Section",
        subtitle: subtitle || "Headline, bio, CTAs, and specialties",
        media,
      };
    },
  },
});
