import type { SchemaTypeDefinition } from "sanity";
import { siteSettings } from "./siteSettings";
import { video } from "./video";
import { album } from "./album";
import { presskit } from "./presskit";
import { testimonial } from "./testimonial";
import { client } from "./client";

export const schemaTypes: SchemaTypeDefinition[] = [
  siteSettings,
  video,
  album,
  presskit,
  testimonial,
  client,
];
