import type { RoleContent } from "@/lib/roles";

export function HowItWorks({ role }: { role: RoleContent }) {
  return (
    <section className="w-full py-16 sm:py-20 border-y border-border">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
            How It Works
          </p>
          <h2 className="mt-3 text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight text-foreground">
            From Manual To Automated In 5 Days.
          </h2>
        </div>

        <div className="relative mt-12 grid gap-4 sm:gap-6 md:grid-cols-3">
          {role.howItWorks.map((step, idx) => (
            <div
              key={step.title}
              className="relative rounded-xl border border-border bg-background p-6"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-secondary text-sm font-semibold text-foreground">
                  {idx + 1}
                </div>
                <p className="text-xs font-medium uppercase tracking-widest text-muted-foreground">
                  {step.range}
                </p>
              </div>
              <h3 className="mt-5 text-xl sm:text-2xl font-semibold tracking-tight text-foreground">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {step.text}
              </p>
            </div>
          ))}
        </div>

        <p className="mx-auto mt-10 max-w-2xl text-center text-base sm:text-lg text-foreground font-medium">
          You grant access once. We build, embed, and run the agents. Your team
          reviews output.
        </p>
        <p className="mx-auto mt-3 max-w-2xl text-center text-sm text-muted-foreground">
          A hire costs $70K to $180K per year and takes months to ramp. First
          agents are live in days.
        </p>
      </div>
    </section>
  );
}
