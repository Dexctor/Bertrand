import { PageHeader } from "@/components/layout/PageHeader";

export const metadata = { title: "Recap — Bertrand Rose" };

export default function RecapPage() {
  return (
    <main className="min-h-screen">
      <PageHeader
        eyebrow="Réalisations"
        title="Recap"
        lead="Les moments forts, condensés. Aftermovies et résumés d'événements."
      />
      <section className="mx-auto grid w-full max-w-6xl gap-6 px-6 pb-32 sm:grid-cols-2 lg:grid-cols-3">
        <p className="col-span-full text-sm text-gris-500">
          Connectez Sanity et ajoutez des vidéos depuis /studio pour peupler cette page.
        </p>
      </section>
    </main>
  );
}
