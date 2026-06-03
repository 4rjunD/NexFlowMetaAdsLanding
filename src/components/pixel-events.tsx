"use client";

import { useEffect } from "react";
import { fbqTrack } from "@/lib/fbq";
import type { RoleKey } from "@/lib/roles";

/**
 * Fires a ViewContent event tagged with the landing-page role on mount.
 * PageView is fired globally in layout.tsx; this lets Events Manager
 * segment traffic and conversions per landing page (marketing / engineering /
 * operations) so each can have its own custom conversion and audience.
 */
export function PixelEvents({ role }: { role: RoleKey }) {
  useEffect(() => {
    fbqTrack("ViewContent", {
      content_name: role,
      content_category: "landing",
    });
  }, [role]);

  return null;
}
