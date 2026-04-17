import { PageHeader } from "@/components/layout/PageHeader";

export const metadata = { title: "Photos — Bertrand Rose" };

export default function PhotosPage() {
  return (
    <main className="min-h-screen">
      <PageHeader
        eyebrow="Photos"
        title="Albums"
        lead="Sélection de captations photo."
      />
      <section className="mx-auto w-full max-w-6xl px-6 pb-32">
        <p className="text-sm text-gris-500">
          Créez des documents « Album » dans Sanity Studio pour peupler cette page.
        </p>
      </section>
    </main>
  );
}
