import { defineField } from "sanity";

export function defineLinkObjectField(name: string, title: string) {
  return defineField({
    name,
    title,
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
        title: "Link URL or Anchor",
        type: "string",
        description: "Supports internal anchors (e.g. /#contact) or external URLs.",
        validation: (rule) => rule.required(),
      }),
    ],
  });
}
