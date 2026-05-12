import { MoveRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CALENDLY_URL } from "@/lib/constants";

function Hero() {
  return (
    <div className="w-full">
      <div className="container mx-auto px-4">
        <div className="flex gap-5 sm:gap-7 pt-6 pb-16 sm:pt-8 sm:pb-20 lg:pt-12 lg:pb-24 items-center justify-center flex-col">
          <p className="text-xs sm:text-sm font-medium uppercase tracking-[0.18em] text-muted-foreground text-center">
            Marketing Ops, Growth &amp; RevOps Leaders At Tech Companies:
          </p>

          <h1 className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl max-w-5xl tracking-tight text-center font-semibold text-foreground leading-[1.1]">
            How To Replace 50% Of Your Manual Marketing Operations With Embedded
            AI Agents To Save{" "}
            <span className="whitespace-nowrap">$50K</span>,{" "}
            <span className="whitespace-nowrap">$200K</span>, Or Even{" "}
            <span className="whitespace-nowrap">$1M+/yr</span> In Headcount In
            The Next <span className="whitespace-nowrap">5 Days</span> Or Less...
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl text-center mx-auto italic">
            ...You Don&apos;t Pay Until We Hit The 50% Mark.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 mt-2">
            <Button asChild size="lg" className="gap-3 h-12 text-base px-6 sm:px-8">
              <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">
                Book Your Private Strategy Call <MoveRight className="w-4 h-4" />
              </a>
            </Button>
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
