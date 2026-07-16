"use client";

import { MoveRight } from "lucide-react";
import { CTA_LABEL } from "@/components/ui/cta-button";
import { useCalendlyUrl } from "@/lib/use-calendly-url";

/**
 * Mobile-only sticky bottom CTA bar so the one action is always a thumb away.
 * Hidden on md+ where the inline CTAs are always in reach.
 */
export function StickyCta() {
  const href = useCalendlyUrl();
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-border bg-background/95 p-3 backdrop-blur md:hidden">
      <a
        href={href}
        data-loc="stickybar"
        target="_blank"
        rel="noopener noreferrer"
        className="flex h-12 w-full items-center justify-center gap-2 rounded-md bg-primary text-base font-medium text-primary-foreground"
      >
        {CTA_LABEL} <MoveRight className="h-4 w-4" />
      </a>
    </div>
  );
}
