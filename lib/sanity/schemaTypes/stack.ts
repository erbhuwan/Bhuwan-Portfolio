import { defineField, defineType } from "sanity";

export const stackType = defineType({
  name: "stack",
  title: "Stacks",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
    }),
  ],
});
