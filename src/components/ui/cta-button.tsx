"use client";

import { MoveRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCalendlyUrl } from "@/lib/use-calendly-url";

export const CTA_LABEL = "Book Your Free Audit Call";
export const CTA_MICROCOPY =
  "30 minutes. No commitment. You keep the Waste Map either way.";

/**
 * The one primary call-to-action. Every CTA on every page uses the same
 * label and goes to Calendly with the visitor's ad UTMs passed through.
 * Click-intent pixel events (InitiateCheckout + CalendlyClick) fire from the
 * global PixelCtaListener; `dataLoc` tags which placement was clicked.
 */
export function CTAButton({ dataLoc }: { dataLoc: string }) {
  const href = useCalendlyUrl();
  return (
    <Button asChild size="lg" className="gap-3 h-12 text-base px-6 sm:px-8">
      <a href={href} data-loc={dataLoc} target="_blank" rel="noopener noreferrer">
        {CTA_LABEL} <MoveRight className="w-4 h-4" />
      </a>
    </Button>
  );
}
