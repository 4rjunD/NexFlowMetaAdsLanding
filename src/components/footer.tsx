import { CALENDLY_URL } from "@/lib/constants";

const footerBookingUrl = `${CALENDLY_URL}?utm_source=site&utm_medium=footer&utm_campaign=nexflow_footer`;

/** Shared footer rendered on every landing page. */
export function Footer() {
  return (
    <footer className="w-full border-t border-border">
      <div className="container mx-auto px-4 py-10 sm:py-12">
        <div className="flex flex-col items-center gap-6 text-center sm:flex-row sm:items-start sm:justify-between sm:text-left">
          <div className="max-w-sm">
            <p className="text-sm font-semibold text-foreground">NexFlow</p>
            <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
              Embedded AI agent infrastructure for tech companies. 50% less
              manual work in 5 days — or you don&apos;t pay.
            </p>
          </div>
          <div className="flex flex-col items-center gap-2 sm:items-end">
            <a
              href={footerBookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-medium text-foreground underline-offset-4 hover:underline"
            >
              Book a strategy call
            </a>
            <p className="text-xs text-muted-foreground/70">
              © 2026 NexFlow. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
