import { MoveRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CALENDLY_URL } from "@/lib/constants";

export function FinalCTA() {
  return (
    <section className="w-full py-20 sm:py-28 border-t border-border">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-foreground leading-[1.05]">
            The AI Window Is Open Right Now.
            <span className="block">Don&apos;t Be Late.</span>
          </h2>
          <p className="mt-6 text-base sm:text-lg text-muted-foreground">
            Stop paying $150K/yr for headcount to do tasks an embedded agent can do
            in 3 seconds.
          </p>
          <div className="mt-10 flex justify-center">
            <Button asChild size="lg" className="gap-3 h-12 text-base px-6 sm:px-8">
              <a
                href={CALENDLY_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                Apply For Your Private Consultation
                <MoveRight className="h-4 w-4" />
              </a>
            </Button>
          </div>
          <p className="mt-4 text-xs text-muted-foreground">
            Limited onboarding slots each month.
          </p>
        </div>
      </div>
    </section>
  );
}
