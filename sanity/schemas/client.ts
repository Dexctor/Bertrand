import { defineField, defineType } from "sanity";

export const client = defineType({
  name: "client",
  title: "Client / Logo",
  type: "document",
  fields: [
    defineField({
      name: "name",
      title: "Nom",
      type: "string",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "logo",
      title: "Logo",
      type: "image",
      options: { hotspot: false },
      validation: (r) => r.required(),
    }),
    defineField({ name: "url", title: "Site web", type: "url" }),
    defineField({ name: "order", title: "Ordre", type: "number" }),
  ],
  preview: { select: { title: "name", media: "logo" } },
});
