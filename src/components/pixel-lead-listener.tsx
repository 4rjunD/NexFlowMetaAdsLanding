"use client";

import { useEffect } from "react";
import { fbqTrack } from "@/lib/fbq";

function roleFromPath(path: string): string {
  if (path.startsWith("/engineering")) return "engineering";
  if (path.startsWith("/operations")) return "operations";
  return "marketing";
}

/**
 * Global, fire-once listener: any click on a link to Calendly (CTA buttons,
 * footer link, anywhere) fires a single Lead event tagged with the current
 * page's role. Mounted once in the root layout so it covers all pages.
 */
export function PixelLeadListener() {
  useEffect(() => {
    function onClick(e: MouseEvent) {
      const target = e.target as HTMLElement | null;
      const link = target?.closest("a");
      if (link && link.href && link.href.includes("calendly.com")) {
        fbqTrack("Lead", { content_name: roleFromPath(window.location.pathname) });
      }
    }
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}
