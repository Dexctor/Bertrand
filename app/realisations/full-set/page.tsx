import { PageHeader } from "@/components/layout/PageHeader";

export const metadata = { title: "Full Set — Bertrand Rose" };

export default function FullSetPage() {
  return (
    <main className="min-h-screen">
      <PageHeader
        eyebrow="Réalisations"
        title="Full Set"
        lead="Captations intégrales. Disponibles en lien YouTube."
      />
      <section className="mx-auto w-full max-w-6xl px-6 pb-32">
        <p className="text-sm text-gris-500">
          Ajoutez des vidéos catégorie « Full Set » dans Sanity Studio.
        </p>
      </section>
    </main>
  );
}
