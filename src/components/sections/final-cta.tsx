import { CTAButton, CTA_MICROCOPY } from "@/components/ui/cta-button";
import type { RoleContent } from "@/lib/roles";

export function FinalCTA({ role }: { role: RoleContent }) {
  return (
    <section className="w-full py-20 sm:py-28 border-t border-border">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-foreground leading-[1.05]">
            The AI Window Is Open Right Now.
            <span className="block">Don&apos;t Be Late.</span>
          </h2>
          <p className="mt-6 text-base sm:text-lg text-muted-foreground">
            {role.finalCta.body}
          </p>
          <div className="mt-10 flex justify-center">
            <CTAButton dataLoc="footer" />
          </div>
          <p className="mt-4 text-xs text-muted-foreground">{CTA_MICROCOPY}</p>
          <p className="mx-auto mt-6 max-w-xl text-sm text-muted-foreground">
            Book the free audit call and leave with{" "}
            <span className="font-semibold text-foreground">the Waste Map</span>
            : every manual workflow priced in hours and dollars. Yours to keep
            even if we never work together.
          </p>
          <p className="mt-4 text-xs text-muted-foreground">
            Limited onboarding slots each month.
          </p>
        </div>
      </div>
    </section>
  );
}
