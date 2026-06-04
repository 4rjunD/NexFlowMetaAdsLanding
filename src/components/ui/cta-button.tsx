import { MoveRight } from "lucide-react";
import { Button } from "@/components/ui/button";

/**
 * Primary call-to-action. The Lead pixel event is fired globally by
 * PixelLeadListener (any Calendly-link click), so this is a plain link.
 */
export function CTAButton({ href, label }: { href: string; label: string }) {
  return (
    <Button asChild size="lg" className="gap-3 h-12 text-base px-6 sm:px-8">
      <a href={href} target="_blank" rel="noopener noreferrer">
        {label} <MoveRight className="w-4 h-4" />
      </a>
    </Button>
  );
}
