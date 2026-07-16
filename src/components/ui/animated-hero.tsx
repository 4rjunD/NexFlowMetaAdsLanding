import { CTAButton, CTA_MICROCOPY } from "@/components/ui/cta-button";
import type { RoleContent } from "@/lib/roles";

function Hero({ role }: { role: RoleContent }) {
  return (
    <div className="w-full">
      <div className="container mx-auto px-4">
        <div className="flex gap-4 sm:gap-6 pt-5 pb-14 sm:pt-8 sm:pb-20 lg:pt-12 lg:pb-24 items-center justify-center flex-col">
          <p className="text-xs sm:text-sm font-medium uppercase tracking-[0.18em] text-muted-foreground text-center">
            {role.hero.eyebrow}
          </p>

          <h1 className="text-[22px] sm:text-3xl md:text-5xl lg:text-6xl max-w-5xl tracking-tight text-center font-semibold text-foreground leading-[1.1]">
            {role.hero.headline}
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl text-center mx-auto italic">
            ...You Don&apos;t Pay Until We Hit The 50% Mark.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 mt-1 sm:mt-2">
            <CTAButton dataLoc="hero" />
          </div>
          <p className="text-xs text-muted-foreground text-center">
            {CTA_MICROCOPY}
          </p>
          <p className="max-w-xl text-center text-sm text-muted-foreground">
            Book the free audit call and leave with{" "}
            <span className="font-semibold text-foreground">the Waste Map</span>
            : every manual workflow priced in hours and dollars. Yours to keep
            even if we never work together.
          </p>
        </div>
      </div>
    </div>
  );
}

export { Hero };
