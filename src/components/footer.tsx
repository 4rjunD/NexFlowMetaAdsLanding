/**
 * Shared footer: one line plus copyright. No nav, no links that leak away
 * from the conversion path.
 */
export function Footer() {
  return (
    <footer className="w-full border-t border-border pb-20 md:pb-0">
      <div className="container mx-auto flex flex-col items-center gap-2 px-4 py-8 text-center sm:flex-row sm:justify-between sm:text-left">
        <p className="text-xs leading-relaxed text-muted-foreground">
          NexFlow. Embedded agent workforces. 50% less manual work in 5 days or
          you don&apos;t pay.
        </p>
        <p className="text-xs text-muted-foreground/70">
          © 2026 NexFlow. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
