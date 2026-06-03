import { Star } from "lucide-react";
import type { RoleContent, Testimonial } from "@/lib/roles";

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

function Card({ item }: { item: Testimonial }) {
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

export function Testimonials({ role }: { role: RoleContent }) {
  const { headline, subhead, footnote, items } = role.testimonials;
  return (
    <section className="w-full py-16 sm:py-20">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
            Here&apos;s Endless Proof
          </p>
          <h2 className="mt-3 text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight text-foreground">
            {headline}
          </h2>
          <p className="mt-4 text-base sm:text-lg leading-relaxed text-muted-foreground">
            {subhead}
          </p>
        </div>

        <div className="mt-12 columns-1 sm:columns-2 lg:columns-3 gap-4">
          {items.map((item, i) => (
            <Card key={i} item={item} />
          ))}
        </div>

        <p className="mt-12 text-center text-xs text-muted-foreground/70">
          {footnote}
        </p>
      </div>
    </section>
  );
}
