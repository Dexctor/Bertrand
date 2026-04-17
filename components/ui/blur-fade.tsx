"use client";

import { useEffect, useRef } from "react";
import { ensureGsap } from "@/lib/gsap";
import { cn } from "@/lib/utils";

interface BlurFadeProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  yOffset?: number;
  blur?: number;
  inView?: boolean;
  as?: keyof React.JSX.IntrinsicElements;
}

export function BlurFade({
  children,
  className,
  delay = 0,
  duration = 0.9,
  yOffset = 16,
  blur = 10,
  inView = false,
  as: Tag = "div",
}: BlurFadeProps) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const gsap = ensureGsap();

    gsap.set(el, {
      opacity: 0,
      y: yOffset,
      filter: `blur(${blur}px)`,
    });

    const animateIn = () => {
      gsap.to(el, {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        duration,
        ease: "power3.out",
        delay,
      });
    };

    if (!inView) {
      animateIn();
      return;
    }

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateIn();
            obs.disconnect();
          }
        });
      },
      { threshold: 0.2 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [delay, duration, yOffset, blur, inView]);

  return (
    <Tag
      ref={ref as React.Ref<HTMLElement>}
      className={cn("will-change-transform", className)}
    >
      {children}
    </Tag>
  );
}
