import { LogoCloud } from "@/components/ui/logo-cloud-4";
import type { RoleContent } from "@/lib/roles";

export function Integrations({ role }: { role: RoleContent }) {
  return (
    <section className="w-full py-16 sm:py-20">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
            Integrations
          </p>
          <h2 className="mt-3 text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight text-foreground">
            Plugs into the tools your team already uses.
          </h2>
          <p className="mt-4 text-base sm:text-lg leading-relaxed text-muted-foreground">
            {role.integrations.body}
          </p>
        </div>

        <div className="mt-10 sm:mt-12">
          <LogoCloud logos={role.integrations.logos} />
        </div>
      </div>
    </section>
  );
}
