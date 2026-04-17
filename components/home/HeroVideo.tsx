"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { BlurFade } from "@/components/ui/blur-fade";

interface HeroVideoProps {
  videoUrl?: string;
  posterUrl?: string;
  subtitle?: string;
}

// Fallback poster: solid dark until Sanity delivers a real video/image.
export function HeroVideo({
  videoUrl,
  posterUrl,
  subtitle = "Vidéaste événementiel",
}: HeroVideoProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    const onCanPlay = () => setLoaded(true);
    v.addEventListener("canplay", onCanPlay);
    return () => v.removeEventListener("canplay", onCanPlay);
  }, []);

  return (
    <section className="relative flex min-h-screen w-full items-center justify-center overflow-hidden">
      {/* Background media */}
      <div className="absolute inset-0 -z-10 bg-noir">
        {videoUrl ? (
          <video
            ref={videoRef}
            src={videoUrl}
            poster={posterUrl}
            autoPlay
            loop
            muted
            playsInline
            className={`h-full w-full object-cover transition-opacity duration-1000 ${
              loaded ? "opacity-70" : "opacity-0"
            } blur-sm scale-105`}
          />
        ) : null}
        {/* Vignette / darken overlay for legibility */}
        <div className="absolute inset-0 bg-gradient-to-b from-noir/70 via-noir/40 to-noir" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex w-full max-w-5xl flex-col items-center px-6 text-center">
        <BlurFade delay={0.2} duration={1.1} yOffset={24}>
          <h1 className="type-display text-5xl leading-[1.05] sm:text-7xl md:text-8xl">
            Bertrand Rose.
          </h1>
        </BlurFade>

        <BlurFade delay={0.6} duration={0.8} yOffset={16}>
          <p className="mt-6 text-sm uppercase tracking-[0.3em] text-gris-500">
            {subtitle}
          </p>
        </BlurFade>

        <BlurFade delay={0.9} duration={0.8} yOffset={12}>
          <div className="mt-14 flex flex-col items-center gap-4 sm:flex-row sm:gap-6">
            <Button asChild variant="gold" size="lg">
              <Link href="/contact">Discutons de votre projet →</Link>
            </Button>
            <Button asChild variant="ghost" size="lg">
              <Link href="/realisations/recap">Voir mes réalisations</Link>
            </Button>
          </div>
        </BlurFade>
      </div>

      {/* Scroll indicator */}
      <BlurFade delay={1.4} duration={0.8}>
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-gris-500">
          <div className="flex flex-col items-center gap-2 text-[10px] uppercase tracking-[0.3em]">
            <span>Scroll</span>
            <span className="block h-8 w-px animate-pulse bg-current" />
          </div>
        </div>
      </BlurFade>
    </section>
  );
}
