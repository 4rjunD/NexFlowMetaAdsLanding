const steps = [
  {
    range: "Day 1",
    title: "The Audit",
    text: "We document your stack, your team's manual workflows, and the highest-leverage processes to automate first.",
  },
  {
    range: "Days 2–4",
    title: "The Buildout",
    text: "We build and embed the agents directly into your CRM, lifecycle tools, and reporting layer — no migrations, no rip-and-replace.",
  },
  {
    range: "Day 5",
    title: "The Launch",
    text: "Agents go live in production. We train your team on the dashboard and hand over a system that runs itself.",
  },
];

export function HowItWorks() {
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
          {steps.map((step, idx) => (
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
      </div>
    </section>
  );
}
