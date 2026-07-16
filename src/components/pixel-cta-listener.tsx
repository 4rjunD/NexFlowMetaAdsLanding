"use client";

import { useEffect } from "react";
import { fbqTrack, fbqTrackCustom } from "@/lib/fbq";

/**
 * Global, fire-once listener: any click on a link to Calendly fires the
 * click-intent events. The site deliberately fires InitiateCheckout plus a
 * custom CalendlyClick and NOTHING else on click. Lead and Schedule come from
 * Calendly's own integration; firing them here would double-count bookings
 * and corrupt ad optimization.
 */
export function PixelCtaListener() {
  useEffect(() => {
    function onClick(e: MouseEvent) {
      const target = e.target as HTMLElement | null;
      const link = target?.closest("a");
      if (link && link.href && link.href.includes("calendly.com")) {
        const content =
          new URLSearchParams(window.location.search).get("utm_content") || "";
        fbqTrack("InitiateCheckout");
        fbqTrackCustom("CalendlyClick", {
          page: window.location.pathname,
          placement: link.getAttribute("data-loc") || "unknown",
          ad: content || "direct",
        });
      }
    }
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}
