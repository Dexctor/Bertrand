import { defineField, defineType } from "sanity";

export const presskit = defineType({
  name: "presskit",
  title: "Presskit",
  type: "document",
  fields: [
    defineField({
      name: "bio",
      title: "Biographie",
      type: "array",
      of: [{ type: "block" }],
    }),
    defineField({
      name: "portrait",
      title: "Photo portrait",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "stats",
      title: "Chiffres clés",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            { name: "value", type: "number", title: "Valeur" },
            { name: "suffix", type: "string", title: "Suffixe (ex: +)" },
            { name: "label", type: "string", title: "Libellé" },
          ],
        },
      ],
    }),
    defineField({
      name: "services",
      title: "Services proposés",
      type: "array",
      of: [{ type: "string" }],
    }),
    defineField({
      name: "pdfFile",
      title: "PDF presskit",
      type: "file",
      options: { accept: ".pdf" },
    }),
  ],
  preview: {
    prepare: () => ({ title: "Presskit" }),
  },
});
