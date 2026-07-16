"use client";

import { useEffect, useState } from "react";
import { CALENDLY_URL } from "@/lib/constants";

/**
 * Booking URL with the visitor's ad UTMs passed through to Calendly so the
 * booking (and the Schedule/Lead events Calendly itself fires) attribute back
 * to the exact ad. Falls back to site/landing/nexflow_lp for direct traffic.
 * Runs client-side because the ad UTMs only exist on the visitor's URL.
 */
export function useCalendlyUrl(): string {
  const [url, setUrl] = useState(CALENDLY_URL);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const cal = new URL(CALENDLY_URL);
    cal.searchParams.set("utm_source", params.get("utm_source") || "site");
    cal.searchParams.set("utm_medium", params.get("utm_medium") || "landing");
    cal.searchParams.set(
      "utm_campaign",
      params.get("utm_campaign") || "nexflow_lp",
    );
    const content = params.get("utm_content");
    if (content) cal.searchParams.set("utm_content", content);
    setUrl(cal.toString());
  }, []);

  return url;
}
