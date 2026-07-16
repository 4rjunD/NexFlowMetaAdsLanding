import type { Metadata } from "next";
import { LandingPage } from "@/components/landing-page";
import { roles } from "@/lib/roles";

export const metadata: Metadata = {
  title: roles.marketing.meta.title,
  description: roles.marketing.meta.description,
  openGraph: {
    title: roles.marketing.meta.title,
    description: roles.marketing.meta.description,
  },
};

export default function Page() {
  return <LandingPage role={roles.marketing} />;
}
