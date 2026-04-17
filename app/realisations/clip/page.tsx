import { PageHeader } from "@/components/layout/PageHeader";

export const metadata = { title: "Clip — Bertrand Rose" };

export default function ClipPage() {
  return (
    <main className="min-h-screen">
      <PageHeader
        eyebrow="Réalisations"
        title="Clip"
        lead="Clips, aftermovies, formats courts."
      />
      <section className="mx-auto w-full max-w-6xl px-6 pb-32">
        <p className="text-sm text-gris-500">
          Ajoutez des vidéos catégorie « Clip » dans Sanity Studio.
        </p>
      </section>
    </main>
  );
}
