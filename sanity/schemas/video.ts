import { defineField, defineType } from "sanity";

export const video = defineType({
  name: "video",
  title: "Vidéo",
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
    }),
    defineField({
      name: "category",
      title: "Catégorie",
      type: "string",
      options: {
        list: [
          { title: "Recap", value: "recap" },
          { title: "Full Set", value: "full-set" },
          { title: "Clip", value: "clip" },
        ],
        layout: "radio",
      },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "client",
      title: "Client / Événement",
      type: "string",
    }),
    defineField({
      name: "date",
      title: "Date",
      type: "date",
    }),
    defineField({
      name: "thumbnail",
      title: "Vignette",
      type: "image",
      options: { hotspot: true },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "previewUrl",
      title: "Vidéo preview (courte, autoplay au hover)",
      type: "url",
    }),
    defineField({
      name: "videoUrl",
      title: "Vidéo complète (Cloudflare Stream / Mux / YouTube)",
      type: "url",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "instagramUrl",
      title: "Lien Instagram",
      type: "url",
    }),
    defineField({
      name: "youtubeUrl",
      title: "Lien YouTube",
      type: "url",
    }),
    defineField({
      name: "featured",
      title: "Mis en avant",
      type: "boolean",
      initialValue: false,
    }),
    defineField({
      name: "order",
      title: "Ordre d'affichage",
      type: "number",
    }),
  ],
  preview: {
    select: { title: "title", subtitle: "client", media: "thumbnail" },
  },
});
