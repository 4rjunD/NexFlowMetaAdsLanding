import type { Metadata } from "next";
import { LandingPage } from "@/components/landing-page";
import { roles } from "@/lib/roles";

// The root path carries the marketing-ops copy so existing ads pointing at
// the bare domain keep working. URL is stable: ad creatives hard-code it.
export const metadata: Metadata = {
  title: roles.marketing.meta.title,
  description: roles.marketing.meta.description,
  openGraph: {
    title: roles.marketing.meta.title,
    description: roles.marketing.meta.description,
  },
};

export default function Home() {
  return <LandingPage role={roles.marketing} />;
}
