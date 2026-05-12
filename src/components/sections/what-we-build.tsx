import { Database, Mail, Settings2, Workflow } from "lucide-react";
import { BentoGrid, type BentoItem } from "@/components/ui/bento-grid";

const items: BentoItem[] = [
  {
    title: "AI Lead Generation",
    meta: "24/7",
    description:
      "Automated outreach via email, SMS, and CRM logic that books meetings while you sleep.",
    icon: <Mail className="w-4 h-4" />,
    status: "Core",
    tags: ["Outbound", "Email", "CRM"],
    colSpan: 2,
    hasPersistentHover: true,
  },
  {
    title: "Automated Fulfillment",
    meta: "80% hands-off",
    description:
      "Client onboarding and service delivery automated for lean, scalable ops.",
    icon: <Workflow className="w-4 h-4" />,
    status: "Core",
    tags: ["Ops", "Onboarding"],
  },
  {
    title: "Proprietary B2B Database",
    meta: "Millions of records",
    description:
      "Verified decision-makers in your niche, scraped and enriched by AI.",
    icon: <Database className="w-4 h-4" />,
    status: "Included",
    tags: ["Data", "Enrichment"],
  },
  {
    title: "Fractional COO Oversight",
    meta: "Always on",
    description:
      "Professional oversight to manage the AI operations and keep the systems running.",
    icon: <Settings2 className="w-4 h-4" />,
    status: "Included",
    tags: ["Oversight", "SLA"],
    colSpan: 2,
  },
];

export function WhatWeBuild() {
  return (
    <section className="w-full py-16 sm:py-20">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
            What we build
          </p>
          <h2 className="mt-3 text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight text-foreground">
            We provide the system. You reap the rewards.
          </h2>
          <p className="mt-4 text-base sm:text-lg leading-relaxed text-muted-foreground">
            We don&apos;t sell consulting. We build tangible AI infrastructure
            directly into your existing tech stack.
          </p>
        </div>

        <div className="mt-10">
          <BentoGrid items={items} />
        </div>
      </div>
    </section>
  );
}
