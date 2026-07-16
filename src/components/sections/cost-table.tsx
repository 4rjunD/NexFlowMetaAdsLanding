import type { RoleContent } from "@/lib/roles";

/**
 * "The number nobody calculates": 4-6 line items of manual work priced per
 * year, summing to a big circled total, matched to the avatar. Rebuilt live
 * on the audit call with the prospect's real hours and salaries.
 */
export function CostTable({ role }: { role: RoleContent }) {
  const { heading, rows, total, totalCaption, note } = role.costTable;
  return (
    <section className="w-full py-16 sm:py-20 border-t border-border">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
            The Number Nobody Calculates
          </p>
          <h2 className="mt-3 text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight text-foreground">
            {heading}
          </h2>
          <p className="mt-4 text-base sm:text-lg leading-relaxed text-muted-foreground">
            These are typical numbers for a 15 to 40 person team. On your free
            audit call we rebuild this table with your real hours and salaries,
            line by line.
          </p>
        </div>

        <div className="mx-auto mt-10 max-w-xl rounded-2xl border border-border bg-background p-7 sm:p-9">
          <ul className="flex flex-col gap-3">
            {rows.map((row) => (
              <li
                key={row.label}
                className="flex items-baseline justify-between gap-3 text-[15px] sm:text-base text-foreground"
              >
                <span>{row.label}</span>
                <span
                  aria-hidden="true"
                  className="flex-1 border-b-2 border-dotted border-border translate-y-[-3px]"
                />
                <span className="whitespace-nowrap font-medium tabular-nums">
                  {row.amount}
                </span>
              </li>
            ))}
          </ul>

          <div className="relative mt-8 px-2 py-6 text-center">
            <svg
              className="pointer-events-none absolute inset-0 h-full w-full"
              viewBox="0 0 400 110"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <ellipse
                cx="200"
                cy="55"
                rx="192"
                ry="48"
                fill="none"
                stroke="currentColor"
                strokeWidth="4"
                strokeLinecap="round"
                className="text-foreground"
              />
            </svg>
            <p className="text-3xl sm:text-4xl font-semibold tracking-tight text-foreground tabular-nums">
              {total}
            </p>
            <p className="mt-1 text-sm font-medium uppercase tracking-widest text-muted-foreground">
              {totalCaption}
            </p>
          </div>

          <p className="mt-5 text-center text-sm leading-relaxed text-muted-foreground">
            {note}
          </p>
        </div>
      </div>
    </section>
  );
}
