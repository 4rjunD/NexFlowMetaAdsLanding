import type { Metadata } from "next";
import { LandingPage } from "@/components/landing-page";
import { roles } from "@/lib/roles";

export const metadata: Metadata = {
  title: roles.operations.meta.title,
  description: roles.operations.meta.description,
  openGraph: {
    title: roles.operations.meta.title,
    description: roles.operations.meta.description,
  },
};

export default function Page() {
  return <LandingPage role={roles.operations} />;
}
