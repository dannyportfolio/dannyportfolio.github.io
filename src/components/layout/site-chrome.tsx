"use client";

import { useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { CommandPalette } from "./command-palette";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";

export function SiteChrome({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isPrintRoute = pathname.startsWith("/resume/print");
  const [paletteOpen, setPaletteOpen] = useState(false);

  if (isPrintRoute) {
    return <>{children}</>;
  }

  return (
    <>
      <SiteHeader onOpenPalette={() => setPaletteOpen(true)} />
      {children}
      <SiteFooter />
      <CommandPalette open={paletteOpen} onOpenChange={setPaletteOpen} />
    </>
  );
}
