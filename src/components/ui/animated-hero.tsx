import { CTAButton } from "@/components/ui/cta-button";
import { bookingUrl, type RoleContent } from "@/lib/roles";

function Hero({ role }: { role: RoleContent }) {
  return (
    <div className="w-full">
      <div className="container mx-auto px-4">
        <div className="flex gap-5 sm:gap-7 pt-6 pb-16 sm:pt-8 sm:pb-20 lg:pt-12 lg:pb-24 items-center justify-center flex-col">
          <p className="text-xs sm:text-sm font-medium uppercase tracking-[0.18em] text-muted-foreground text-center">
            {role.hero.eyebrow}
          </p>

          <h1 className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl max-w-5xl tracking-tight text-center font-semibold text-foreground leading-[1.1]">
            {role.hero.headline}
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl text-center mx-auto italic">
            ...You Don&apos;t Pay Until We Hit The 50% Mark.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 mt-2">
            <CTAButton
              href={bookingUrl(role.key)}
              label="Book Your Private Strategy Call"
              role={role.key}
            />
          </div>
          <p className="text-xs text-muted-foreground">
            No upfront commitment. 30-minute discovery call.
          </p>
        </div>
      </div>
    </div>
  );
}

export { Hero };
