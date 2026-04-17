"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ensureGsap } from "@/lib/gsap";
import { cn } from "@/lib/utils";

const NAV = [
  { label: "Accueil", href: "/" },
  { label: "Réalisations — Recap", href: "/realisations/recap" },
  { label: "Réalisations — Full Set", href: "/realisations/full-set" },
  { label: "Réalisations — Clip", href: "/realisations/clip" },
  { label: "Photos", href: "/photos" },
  { label: "Presskit", href: "/presskit" },
  { label: "Contact", href: "/contact" },
];

const SOCIALS = [
  { label: "Instagram", href: "https://instagram.com/bertrandrose" },
  { label: "YouTube", href: "https://youtube.com/@bertrandrose" },
];

export function BurgerMenu() {
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement | null>(null);
  const itemsRef = useRef<HTMLUListElement | null>(null);

  useEffect(() => {
    const gsap = ensureGsap();
    if (!panelRef.current) return;
    if (open) {
      document.body.style.overflow = "hidden";
      gsap.fromTo(
        panelRef.current,
        { xPercent: -100 },
        { xPercent: 0, duration: 0.55, ease: "power3.out" }
      );
      if (itemsRef.current) {
        gsap.fromTo(
          itemsRef.current.querySelectorAll("[data-menu-item]"),
          { x: -24, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            stagger: 0.06,
            duration: 0.5,
            ease: "power2.out",
            delay: 0.15,
          }
        );
      }
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <button
        aria-label="Ouvrir le menu"
        aria-expanded={open}
        onClick={() => setOpen(true)}
        className="fixed left-5 top-5 z-[60] flex h-10 w-10 flex-col items-center justify-center gap-1.5 bg-transparent text-blanc"
      >
        <span className="block h-px w-6 bg-current" />
        <span className="block h-px w-6 bg-current" />
        <span className="block h-px w-4 bg-current" />
      </button>

      {/* Overlay */}
      {open && (
        <div
          aria-hidden
          className="fixed inset-0 z-[55] bg-noir/60 backdrop-blur-md"
          onClick={() => setOpen(false)}
        />
      )}

      {/* Panel */}
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Menu principal"
        className={cn(
          "fixed inset-y-0 left-0 z-[56] flex w-full max-w-md flex-col justify-between border-r border-gris-900 bg-noir px-8 py-12",
          !open && "pointer-events-none -translate-x-full"
        )}
        style={{ transform: open ? undefined : "translateX(-100%)" }}
      >
        <div>
          <div className="flex items-center justify-between">
            <Link
              href="/"
              onClick={() => setOpen(false)}
              className="type-display text-2xl tracking-tight"
            >
              Bertrand Rose.
            </Link>
            <button
              aria-label="Fermer le menu"
              onClick={() => setOpen(false)}
              className="text-blanc/70 hover:text-blanc"
            >
              ✕
            </button>
          </div>

          <ul ref={itemsRef} className="mt-16 space-y-5">
            {NAV.map((item) => (
              <li key={item.href} data-menu-item>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="type-display block text-3xl text-blanc/90 transition-colors hover:text-or"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-10 border-t border-gris-900 pt-6">
          <ul className="flex gap-6 text-sm text-gris-500">
            {SOCIALS.map((s) => (
              <li key={s.href}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-blanc"
                >
                  {s.label} ↗
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}
