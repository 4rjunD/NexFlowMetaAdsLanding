"use client";

import { MoveRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { fbqTrack } from "@/lib/fbq";
import type { RoleKey } from "@/lib/roles";

/**
 * Primary call-to-action. Fires a Lead event (tagged with the role) on click,
 * since the actual booking completes off-site on Calendly — this is the
 * conversion signal Meta optimizes against.
 */
export function CTAButton({
  href,
  label,
  role,
}: {
  href: string;
  label: string;
  role: RoleKey;
}) {
  return (
    <Button asChild size="lg" className="gap-3 h-12 text-base px-6 sm:px-8">
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => fbqTrack("Lead", { content_name: role })}
      >
        {label} <MoveRight className="w-4 h-4" />
      </a>
    </Button>
  );
}
