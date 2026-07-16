const STEPS = [
  {
    title: "You walk us through the work",
    text: "You walk us through how work moves through your team. Plain English. 15 minutes.",
  },
  {
    title: "We price the manual load",
    text: "Every workflow gets a number: hours per week and dollars per year.",
  },
  {
    title: "You get the Waste Map",
    text: "Which workflows agents take over first and what that saves per year.",
  },
  {
    title: "You keep the map",
    text: "Work with us only if the math is obvious.",
  },
];

/** "What happens on the call": the same four steps on every page. */
export function CallSteps() {
  return (
    <section className="w-full py-16 sm:py-20 border-t border-border">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
            What Happens On The Call
          </p>
          <h2 className="mt-3 text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight text-foreground">
            30 Minutes. You Leave With The Map.
          </h2>
        </div>

        <div className="mx-auto mt-12 grid max-w-4xl gap-4 sm:gap-6 sm:grid-cols-2">
          {STEPS.map((step, idx) => (
            <div
              key={step.title}
              className="rounded-xl border border-border bg-background p-6"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-secondary text-sm font-semibold text-foreground">
                  {idx + 1}
                </div>
                <h3 className="text-lg font-semibold tracking-tight text-foreground">
                  {step.title}
                </h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {step.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
