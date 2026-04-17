import { defineField, defineType } from "sanity";

export const testimonial = defineType({
  name: "testimonial",
  title: "Témoignage",
  type: "document",
  fields: [
    defineField({
      name: "quote",
      title: "Citation",
      type: "text",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "author",
      title: "Auteur",
      type: "string",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "context",
      title: "Contexte (rôle, événement)",
      type: "string",
    }),
    defineField({
      name: "avatar",
      title: "Photo (optionnel)",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({ name: "order", title: "Ordre", type: "number" }),
  ],
  preview: { select: { title: "author", subtitle: "context", media: "avatar" } },
});
