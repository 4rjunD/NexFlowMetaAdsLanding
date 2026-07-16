import type { Metadata } from "next";
import { LandingPage } from "@/components/landing-page";
import { roles } from "@/lib/roles";

export const metadata: Metadata = {
  title: roles.funded.meta.title,
  description: roles.funded.meta.description,
  openGraph: {
    title: roles.funded.meta.title,
    description: roles.funded.meta.description,
  },
};

export default function Page() {
  return <LandingPage role={roles.funded} />;
}
