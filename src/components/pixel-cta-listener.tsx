"use client";

import { useEffect } from "react";
import { fbqTrack, fbqTrackCustom } from "@/lib/fbq";

const CALENDLY_CSS = "https://assets.calendly.com/assets/external/widget.css";
const CALENDLY_JS = "https://assets.calendly.com/assets/external/widget.js";

type CalendlyGlobal = { initPopupWidget: (opts: { url: string }) => void };

function getCalendly(): CalendlyGlobal | undefined {
  if (typeof window === "undefined") return undefined;
  const calendly = (window as unknown as { Calendly?: CalendlyGlobal })
    .Calendly;
  return calendly && typeof calendly.initPopupWidget === "function"
    ? calendly
    : undefined;
}

/**
 * Global, fire-once listener: any click on a link to Calendly fires the
 * click-intent events, then opens Calendly in an on-page popup instead of
 * navigating away, so the visitor books without leaving the page that sold
 * them. If the widget script failed to load, the click falls through to the
 * plain link. The site deliberately fires InitiateCheckout plus a custom
 * CalendlyClick and NOTHING else on click. Lead and Schedule come from
 * Calendly's own integration; firing them here would double-count bookings
 * and corrupt ad optimization.
 */
export function PixelCtaListener() {
  useEffect(() => {
    if (!document.querySelector(`link[href="${CALENDLY_CSS}"]`)) {
      const css = document.createElement("link");
      css.rel = "stylesheet";
      css.href = CALENDLY_CSS;
      document.head.appendChild(css);
    }
    if (!document.querySelector(`script[src="${CALENDLY_JS}"]`)) {
      const js = document.createElement("script");
      js.src = CALENDLY_JS;
      js.async = true;
      document.head.appendChild(js);
    }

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
        const calendly = getCalendly();
        if (calendly) {
          e.preventDefault();
          calendly.initPopupWidget({ url: link.href });
        }
      }
    }
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}
