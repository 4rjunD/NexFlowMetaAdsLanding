import { Map } from "lucide-react";
import { CTAButton, CTA_MICROCOPY } from "@/components/ui/cta-button";
import type { RoleContent } from "@/lib/roles";

/**
 * The named asset and risk reversal: the Waste Map. Appears above the fold in
 * the hero and again here as its own section on every page.
 */
export function WasteMap({ role }: { role: RoleContent }) {
  return (
    <section className="w-full py-16 sm:py-20 border-t border-border">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-3xl rounded-2xl border border-border bg-secondary/40 p-8 sm:p-12 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border-2 border-foreground">
            <Map className="h-6 w-6 text-foreground" />
          </div>
          <p className="mt-5 text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
            You Leave With The Asset
          </p>
          <h2 className="mt-3 text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight text-foreground">
            The Waste Map
          </h2>
          <p className="mt-5 text-base sm:text-lg leading-relaxed text-muted-foreground">
            On the free audit call we price every manual workflow in hours per
            week and dollars per year, then show which workflows embedded
            agents take over first. {role.wasteMap.line}
          </p>
          <p className="mt-4 text-base sm:text-lg leading-relaxed text-foreground font-medium">
            You keep the Waste Map even if we never work together. We show you
            exactly where. You keep the map.
          </p>
          <div className="mt-8 flex justify-center">
            <CTAButton dataLoc="mid" />
          </div>
          <p className="mt-4 text-xs text-muted-foreground">{CTA_MICROCOPY}</p>
        </div>
      </div>
    </section>
  );
}
