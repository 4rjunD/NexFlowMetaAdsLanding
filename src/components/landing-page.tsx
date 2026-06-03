import { Hero } from "@/components/ui/animated-hero";
import { Integrations } from "@/components/sections/integrations";
import { WhatWeBuild } from "@/components/sections/what-we-build";
import { HowItWorks } from "@/components/sections/how-it-works";
import { Guarantee } from "@/components/sections/guarantee";
import { Testimonials } from "@/components/sections/testimonials";
import { FinalCTA } from "@/components/sections/final-cta";
import { PixelEvents } from "@/components/pixel-events";
import type { RoleContent } from "@/lib/roles";

/**
 * The single landing-page layout shared by every role. The structure here is
 * identical for marketing / engineering / operations — only the `role` data
 * (copy, logos, testimonials) changes.
 */
export function LandingPage({ role }: { role: RoleContent }) {
  return (
    <main className="flex-1">
      <PixelEvents role={role.key} />
      <Hero role={role} />
      <Integrations role={role} />
      <WhatWeBuild role={role} />
      <HowItWorks role={role} />
      <Guarantee role={role} />
      <Testimonials role={role} />
      <FinalCTA role={role} />
    </main>
  );
}
