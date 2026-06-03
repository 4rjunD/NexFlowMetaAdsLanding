import { BentoGrid } from "@/components/ui/bento-grid";
import type { RoleContent } from "@/lib/roles";

export function WhatWeBuild({ role }: { role: RoleContent }) {
  return (
    <section className="w-full py-16 sm:py-20">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
            What we build
          </p>
          <h2 className="mt-3 text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight text-foreground">
            We provide the system. You reap the rewards.
          </h2>
          <p className="mt-4 text-base sm:text-lg leading-relaxed text-muted-foreground">
            We don&apos;t sell consulting. We build tangible AI infrastructure
            directly into your existing tech stack.
          </p>
        </div>

        <div className="mt-10">
          <BentoGrid items={role.whatWeBuild} />
        </div>
      </div>
    </section>
  );
}
