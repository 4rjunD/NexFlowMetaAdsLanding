import { Star } from "lucide-react";

type Quote = {
  type: "quote";
  body: string;
  name: string;
  role: string;
};

type Metric = {
  type: "metric";
  big: string;
  small: string;
};

type Item = Quote | Metric;

const items: Item[] = [
  {
    type: "quote",
    body:
      "We cut manual ops by ~34% in the first month. My team is finally building product again instead of chasing data in the CRM.",
    name: "Marcus K.",
    role: "Marketing operator at a small SaaS team",
  },
  {
    type: "metric",
    big: "41%",
    small: "manual ops reduction by day 50 — past the 50% promise window.",
  },
  {
    type: "quote",
    body:
      "The outbound agents booked 38 qualified meetings the first month. Zero new headcount. I still don't quite believe it.",
    name: "Priya S.",
    role: "Growth lead at an early-stage B2B startup",
  },
  {
    type: "quote",
    body:
      "Built into our CRM in 5 days. We were live before our last vendor finished their kickoff call.",
    name: "Daniel O.",
    role: "Founder of a small SaaS company",
  },
  {
    type: "metric",
    big: "$310K",
    small: "pipeline influenced in 90 days, 0 new hires.",
  },
  {
    type: "quote",
    body:
      "Our lifecycle emails are running themselves. Open rates went from 18% to 27% and I haven't touched a template in weeks.",
    name: "Rachel M.",
    role: "Lifecycle marketer at an early-stage SaaS team",
  },
  {
    type: "quote",
    body:
      "I was the bottleneck for every campaign. NexFlow took ~50% of it off my plate in week one.",
    name: "Jordan T.",
    role: "Marketing operator at a small team",
  },
  {
    type: "quote",
    body:
      "Replaced a $90K hire we'd been about to make with a system that runs 24/7. The ROI math is embarrassing.",
    name: "Maya R.",
    role: "Founder of a small devtools SaaS",
  },
  {
    type: "metric",
    big: "5 days",
    small: "from kickoff to first agent live in production.",
  },
  {
    type: "quote",
    body:
      "The 50% guarantee felt aggressive when I signed. They hit 54% by day 47. We just renewed for another quarter.",
    name: "Tomás V.",
    role: "RevOps lead at a small B2B team",
  },
  {
    type: "quote",
    body:
      "~$140K of closed-won pipeline that genuinely wouldn't have existed without these agents pinging the right leads at the right time.",
    name: "Adrian L.",
    role: "Growth lead at a small SaaS",
  },
  {
    type: "quote",
    body:
      "We were skeptical. The audit alone surfaced ~$80K of pipeline rotting in stages no one was checking.",
    name: "Sasha B.",
    role: "Marketing lead at an early-stage startup",
  },
];

function Stars() {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className="w-3.5 h-3.5 fill-foreground text-foreground"
          strokeWidth={0}
        />
      ))}
    </div>
  );
}

function Card({ item }: { item: Item }) {
  if (item.type === "metric") {
    return (
      <div className="mb-4 break-inside-avoid rounded-xl border border-border bg-foreground text-background p-6">
        <div className="text-5xl sm:text-6xl font-semibold tracking-tight leading-none">
          {item.big}
        </div>
        <p className="mt-3 text-sm leading-snug text-background/80">
          {item.small}
        </p>
      </div>
    );
  }
  return (
    <div className="mb-4 break-inside-avoid rounded-xl border border-border bg-background p-6">
      <Stars />
      <p className="mt-3 text-[15px] leading-relaxed text-foreground">
        &ldquo;{item.body}&rdquo;
      </p>
      <div className="mt-5 pt-4 border-t border-border">
        <p className="text-sm font-semibold text-foreground">{item.name}</p>
        <p className="text-xs text-muted-foreground">{item.role}</p>
      </div>
    </div>
  );
}

export function Testimonials() {
  return (
    <section className="w-full py-16 sm:py-20">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
            Here&apos;s Endless Proof
          </p>
          <h2 className="mt-3 text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight text-foreground">
            NexFlow Will Help You Book Qualified Pipeline And Cut Manual Ops —
            Without Hiring.
          </h2>
          <p className="mt-4 text-base sm:text-lg leading-relaxed text-muted-foreground">
            Twelve marketing operators. One promise: 50% less manual work in 5
            days or you don&apos;t pay.
          </p>
        </div>

        <div className="mt-12 columns-1 sm:columns-2 lg:columns-3 gap-4">
          {items.map((item, i) => (
            <Card key={i} item={item} />
          ))}
        </div>

        <p className="mt-12 text-center text-xs text-muted-foreground/70">
          Outcomes vary by stack maturity and team size. Quotes reflect operator
          feedback during private beta.
        </p>
      </div>
    </section>
  );
}
