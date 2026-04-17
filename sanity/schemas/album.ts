import { defineField, defineType } from "sanity";

export const album = defineType({
  name: "album",
  title: "Album photo",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Titre",
      type: "string",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: { source: "title" },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "cover",
      title: "Image de couverture",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "images",
      title: "Photos",
      type: "array",
      of: [
        {
          type: "image",
          options: { hotspot: true },
          fields: [{ name: "alt", type: "string", title: "Texte alternatif" }],
        },
      ],
    }),
    defineField({ name: "order", title: "Ordre", type: "number" }),
  ],
  preview: {
    select: { title: "title", media: "cover" },
  },
});
