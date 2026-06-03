import type { Metadata } from "next";
import { LandingPage } from "@/components/landing-page";
import { roles } from "@/lib/roles";

// The root path mirrors the marketing page so existing ads pointing at the
// bare domain keep working. New ad sets should use the named routes below.
export const metadata: Metadata = {
  title: roles.marketing.meta.title,
  description: roles.marketing.meta.description,
};

export default function Home() {
  return <LandingPage role={roles.marketing} />;
}
