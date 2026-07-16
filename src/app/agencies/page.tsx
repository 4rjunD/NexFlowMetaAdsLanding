import type { Metadata } from "next";
import { LandingPage } from "@/components/landing-page";
import { roles } from "@/lib/roles";

export const metadata: Metadata = {
  title: roles.agencies.meta.title,
  description: roles.agencies.meta.description,
  openGraph: {
    title: roles.agencies.meta.title,
    description: roles.agencies.meta.description,
  },
};

export default function Page() {
  return <LandingPage role={roles.agencies} />;
}
