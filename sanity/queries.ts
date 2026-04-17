import { sanityClient } from "./client";

export interface HomeSettings {
  heroVideoUrl?: string;
  heroPosterUrl?: string;
  subtitle?: string;
  primaryCtaLabel?: string;
  secondaryCtaLabel?: string;
}

const HOME_SETTINGS_QUERY = /* groq */ `*[_type == "siteSettings"][0]{
  "heroVideoUrl": heroVideoUrl,
  "heroPosterUrl": heroPoster.asset->url,
  subtitle,
  "primaryCtaLabel": ctas.primary.label,
  "secondaryCtaLabel": ctas.secondary.label
}`;

export async function getHomeSettings(): Promise<HomeSettings | null> {
  try {
    return await sanityClient.fetch<HomeSettings | null>(
      HOME_SETTINGS_QUERY,
      {},
      { next: { revalidate: 60 } }
    );
  } catch {
    return null;
  }
}
