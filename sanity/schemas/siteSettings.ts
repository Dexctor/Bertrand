import { defineField, defineType } from "sanity";

export const siteSettings = defineType({
  name: "siteSettings",
  title: "Paramètres du site",
  type: "document",
  fields: [
    defineField({
      name: "heroVideoUrl",
      title: "URL vidéo d'accueil (Cloudflare Stream / Mux)",
      type: "url",
    }),
    defineField({
      name: "heroPoster",
      title: "Image poster (fallback tant que la vidéo charge)",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "subtitle",
      title: "Sous-titre d'accueil",
      type: "string",
      initialValue: "Vidéaste événementiel",
    }),
    defineField({
      name: "ctas",
      title: "Call-to-actions",
      type: "object",
      fields: [
        defineField({
          name: "primary",
          type: "object",
          title: "CTA principal",
          fields: [
            defineField({ name: "label", type: "string" }),
            defineField({ name: "href", type: "string" }),
          ],
        }),
        defineField({
          name: "secondary",
          type: "object",
          title: "CTA secondaire",
          fields: [
            defineField({ name: "label", type: "string" }),
            defineField({ name: "href", type: "string" }),
          ],
        }),
      ],
    }),
    defineField({
      name: "contactEmail",
      title: "Email de contact",
      type: "string",
    }),
    defineField({
      name: "socials",
      title: "Liens sociaux",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            { name: "label", type: "string" },
            { name: "href", type: "url" },
          ],
        },
      ],
    }),
    defineField({
      name: "projectTypes",
      title: "Types de projets (formulaire contact)",
      type: "array",
      of: [{ type: "string" }],
      initialValue: [
        "Recap événement",
        "Captation full set",
        "Clip / aftermovie",
        "Photo",
        "Autre",
      ],
    }),
  ],
  preview: {
    prepare: () => ({ title: "Paramètres du site" }),
  },
});
