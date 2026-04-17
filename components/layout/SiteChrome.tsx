"use client";

import { usePathname } from "next/navigation";
import { BurgerMenu } from "./BurgerMenu";
import { CustomCursor } from "./CustomCursor";
import { GrainOverlay } from "./GrainOverlay";

export function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isStudio = pathname?.startsWith("/studio");

  if (isStudio) return <>{children}</>;

  return (
    <>
      <CustomCursor />
      <BurgerMenu />
      {children}
      <GrainOverlay />
    </>
  );
}
