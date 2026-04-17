import { HeroVideo } from "@/components/home/HeroVideo";
import { getHomeSettings } from "@/sanity/queries";

export const revalidate = 60;

export default async function HomePage() {
  const settings = await getHomeSettings();

  return (
    <main className="relative">
      <HeroVideo
        videoUrl={settings?.heroVideoUrl}
        posterUrl={settings?.heroPosterUrl}
        subtitle={settings?.subtitle ?? "Vidéaste événementiel"}
      />
    </main>
  );
}
