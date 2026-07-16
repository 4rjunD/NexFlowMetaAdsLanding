import type { Metadata } from "next";
import { LandingPage } from "@/components/landing-page";
import { roles } from "@/lib/roles";

export const metadata: Metadata = {
  title: roles.founders.meta.title,
  description: roles.founders.meta.description,
  openGraph: {
    title: roles.founders.meta.title,
    description: roles.founders.meta.description,
  },
};

export default function Page() {
  return <LandingPage role={roles.founders} />;
}
