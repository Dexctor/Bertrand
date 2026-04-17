import { PageHeader } from "@/components/layout/PageHeader";
import { ContactForm } from "@/components/contact/ContactForm";

export const metadata = { title: "Contact — Bertrand Rose" };

export default function ContactPage() {
  return (
    <main className="min-h-screen">
      <PageHeader
        eyebrow="Contact"
        title="Discutons de votre projet"
        lead="Quelques infos pour cadrer ce dont vous avez besoin — je reviens vers vous rapidement."
      />
      <section className="mx-auto w-full max-w-3xl px-6 pb-32">
        <ContactForm />

        <div className="mt-16 border-t border-gris-900 pt-10">
          <p className="text-xs uppercase tracking-[0.3em] text-gris-500">
            Ou directement
          </p>
          <ul className="mt-6 space-y-3 text-base">
            <li>
              <a
                href="https://instagram.com/bertrandrose"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-or"
              >
                Instagram → @bertrandrose
              </a>
            </li>
            <li>
              <a href="mailto:contact@bertrandrose.com" className="hover:text-or">
                Email → contact@bertrandrose.com
              </a>
            </li>
          </ul>
        </div>
      </section>
    </main>
  );
}
