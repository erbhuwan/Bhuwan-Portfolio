import { defineArrayMember, defineField, defineType } from "sanity";

export const siteSettingsType = defineType({
  name: "siteSettings",
  title: "Site & Navbar Settings",
  type: "document",
  fields: [
    defineField({
      name: "brandName",
      title: "Brand Wordmark",
      type: "string",
      description: "Shown in the navbar, opening loader, and footer.",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "loaderRole",
      title: "Loader Subtitle",
      type: "string",
      description: "Short role text displayed under the signature in the opening loader.",
    }),
    defineField({
      name: "loaderPortrait",
      title: "Loader Portrait Image",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "resumeUrl",
      title: "Resume / CV URL",
      type: "url",
      description: "Link for the Resume button in the navbar and footer.",
      validation: (rule) =>
        rule.uri({ scheme: ["http", "https"], allowRelative: true }),
    }),
    defineField({
      name: "githubUrl",
      title: "Navbar GitHub URL",
      type: "url",
      description: "GitHub profile link displayed on the right of the navbar.",
    }),
    defineField({
      name: "navLinks",
      title: "Navigation Links",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({
              name: "label",
              title: "Label",
              type: "string",
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "href",
              title: "Href",
              type: "string",
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "iconKey",
              title: "Icon",
              type: "string",
              options: {
                list: [
                  { title: "Folder (Projects)", value: "folder" },
                  { title: "Code (Skills)", value: "code" },
                  { title: "User (About)", value: "user" },
                  { title: "Mail (Contact)", value: "mail" },
                ],
              },
            }),
          ],
          preview: {
            select: { title: "label", subtitle: "href" },
          },
        }),
      ],
    }),
    defineField({
      name: "seo",
      title: "SEO & Open Graph",
      type: "object",
      fields: [
        defineField({
          name: "siteUrl",
          title: "Canonical Site URL",
          type: "url",
        }),
        defineField({
          name: "siteTitle",
          title: "Site Title",
          type: "string",
        }),
        defineField({
          name: "metaDescription",
          title: "Meta Description",
          type: "text",
          rows: 3,
        }),
        defineField({
          name: "keywords",
          title: "Keywords",
          type: "array",
          of: [defineArrayMember({ type: "string" })],
        }),
        defineField({
          name: "ogImage",
          title: "Open Graph Image (1200x630)",
          type: "image",
          options: { hotspot: true },
        }),
        defineField({
          name: "twitterImage",
          title: "Twitter / X Image (1200x630)",
          type: "image",
          options: { hotspot: true },
        }),
      ],
    }),
  ],
  preview: {
    select: { title: "brandName", subtitle: "loaderRole" },
    prepare({ title, subtitle }) {
      return {
        title: title || "Site & Navbar Settings",
        subtitle: subtitle || "Brand, links, resume, and SEO",
      };
    },
  },
});
