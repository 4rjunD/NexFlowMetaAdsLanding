import type { Metadata } from "next";
import { LandingPage } from "@/components/landing-page";
import { roles } from "@/lib/roles";

export const metadata: Metadata = {
  title: roles.engineering.meta.title,
  description: roles.engineering.meta.description,
  openGraph: {
    title: roles.engineering.meta.title,
    description: roles.engineering.meta.description,
  },
};

export default function Page() {
  return <LandingPage role={roles.engineering} />;
}
