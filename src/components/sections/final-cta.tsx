import { CTAButton } from "@/components/ui/cta-button";
import { bookingUrl, type RoleContent } from "@/lib/roles";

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
            <CTAButton
              href={bookingUrl(role.key)}
              label="Apply For Your Private Consultation"
              role={role.key}
            />
          </div>
          <p className="mt-4 text-xs text-muted-foreground">
            Limited onboarding slots each month.
          </p>
        </div>
      </div>
    </section>
  );
}
