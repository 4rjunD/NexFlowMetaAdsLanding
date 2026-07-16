import { Hero } from "@/components/ui/animated-hero";
import { CostTable } from "@/components/sections/cost-table";
import { WasteMap } from "@/components/sections/waste-map";
import { CallSteps } from "@/components/sections/call-steps";
import { Integrations } from "@/components/sections/integrations";
import { WhatWeBuild } from "@/components/sections/what-we-build";
import { HowItWorks } from "@/components/sections/how-it-works";
import { Guarantee } from "@/components/sections/guarantee";
import { Testimonials } from "@/components/sections/testimonials";
import { FinalCTA } from "@/components/sections/final-cta";
import { PixelEvents } from "@/components/pixel-events";
import { StickyCta } from "@/components/sticky-cta";
import type { RoleContent } from "@/lib/roles";

/**
 * The single landing-page layout shared by every role. The structure here is
 * identical for all six avatars. Only the `role` data (copy, numbers, logos,
 * testimonials) changes.
 */
export function LandingPage({ role }: { role: RoleContent }) {
  return (
    <main className="flex-1">
      <PixelEvents role={role.key} />
      <Hero role={role} />
      <CostTable role={role} />
      <WasteMap role={role} />
      <CallSteps />
      <Integrations role={role} />
      <WhatWeBuild role={role} />
      <HowItWorks role={role} />
      <Guarantee role={role} />
      <Testimonials role={role} />
      <FinalCTA role={role} />
      <StickyCta />
    </main>
  );
}
