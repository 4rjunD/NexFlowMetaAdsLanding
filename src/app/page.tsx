import { Hero } from "@/components/ui/animated-hero";
import { Integrations } from "@/components/sections/integrations";
import { WhatWeBuild } from "@/components/sections/what-we-build";
import { HowItWorks } from "@/components/sections/how-it-works";
import { Guarantee } from "@/components/sections/guarantee";
import { Testimonials } from "@/components/sections/testimonials";
import { FinalCTA } from "@/components/sections/final-cta";

export default function Home() {
  return (
    <main className="flex-1">
      <Hero />
      <Integrations />
      <WhatWeBuild />
      <HowItWorks />
      <Guarantee />
      <Testimonials />
      <FinalCTA />
    </main>
  );
}
