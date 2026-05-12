import { ShieldCheck } from "lucide-react";

export function Guarantee() {
  return (
    <section className="w-full py-16 sm:py-20">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-3xl rounded-2xl border-2 border-foreground bg-background p-8 sm:p-12 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border-2 border-foreground">
            <ShieldCheck className="h-6 w-6 text-foreground" />
          </div>
          <p className="mt-5 text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
            The NexFlow Guarantee
          </p>
          <h2 className="mt-3 text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight text-foreground">
            We Hit 50% Or You Don&apos;t Pay.
          </h2>
          <p className="mt-5 text-base sm:text-lg leading-relaxed text-muted-foreground">
            If we don&apos;t cut your manual marketing-ops workload by{" "}
            <span className="font-semibold text-foreground">50%</span> within{" "}
            <span className="font-semibold text-foreground">60 days</span> of
            launch, you owe us nothing. We&apos;re economically tied to your
            outcome — written into the contract.
          </p>
        </div>
      </div>
    </section>
  );
}
