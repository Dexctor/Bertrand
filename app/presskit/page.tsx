import { PageHeader } from "@/components/layout/PageHeader";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export const metadata = { title: "Presskit — Bertrand Rose" };

export default function PresskitPage() {
  return (
    <main className="min-h-screen">
      <PageHeader
        eyebrow="Presskit"
        title="Bertrand Rose"
        lead="Vidéaste événementiel. +150 événements, +30 artistes, depuis 2019."
      />
      <section className="mx-auto w-full max-w-6xl px-6 pb-32">
        <p className="text-sm text-gris-500">
          Bio, chiffres clés, logos clients, témoignages, services — à peupler depuis Sanity Studio.
        </p>
        <div className="mt-10">
          <Button asChild variant="gold" size="lg">
            <Link href="/contact">Contactez-moi →</Link>
          </Button>
        </div>
      </section>
    </main>
  );
}
