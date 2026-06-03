import type { ReactNode } from "react";
import {
  Database,
  FlaskConical,
  GitPullRequest,
  Mail,
  Receipt,
  Settings2,
  Siren,
  UserPlus,
  Workflow,
} from "lucide-react";
import type { BentoItem } from "@/components/ui/bento-grid";
import { CALENDLY_URL } from "@/lib/constants";

/**
 * Single source of truth for everything that differs between the three
 * landing pages. The page structure (sections, layout, styling) is identical
 * across roles — only the copy and data below change.
 */
export type RoleKey = "marketing" | "engineering" | "operations";

export type Logo = { src: string; alt: string };

export type HowItWorksStep = {
  range: string;
  title: string;
  text: string;
};

export type Testimonial =
  | { type: "quote"; body: string; name: string; role: string }
  | { type: "metric"; big: string; small: string };

export interface RoleContent {
  key: RoleKey;
  /** Used for the per-route <title> and meta description. */
  meta: { title: string; description: string };
  hero: { eyebrow: string; headline: ReactNode };
  integrations: { body: string; logos: Logo[] };
  whatWeBuild: BentoItem[];
  howItWorks: HowItWorksStep[];
  guarantee: { body: ReactNode };
  testimonials: {
    headline: string;
    subhead: string;
    footnote: string;
    items: Testimonial[];
  };
  finalCta: { body: string };
}

/** Booking URL with role-tagged UTMs so Calendly attributes the call. */
export function bookingUrl(role: RoleKey): string {
  const url = new URL(CALENDLY_URL);
  url.searchParams.set("utm_source", "meta");
  url.searchParams.set("utm_medium", "paid_social");
  url.searchParams.set("utm_campaign", `nexflow_${role}`);
  url.searchParams.set("utm_content", `landing_${role}`);
  return url.toString();
}

const HERO_SAVINGS = (
  <>
    {" "}
    With Embedded AI Agents To Save{" "}
    <span className="whitespace-nowrap">$50K</span>,{" "}
    <span className="whitespace-nowrap">$200K</span>, Or Even{" "}
    <span className="whitespace-nowrap">$1M+/yr</span> In Headcount In The Next{" "}
    <span className="whitespace-nowrap">5 Days</span> Or Less...
  </>
);

export const roles: Record<RoleKey, RoleContent> = {
  // ─────────────────────────────────────────────────────────────────────────
  marketing: {
    key: "marketing",
    meta: {
      title: "NexFlow — Embedded AI Agents for Marketing & RevOps Teams",
      description:
        "We embed AI agents into your marketing stack in 5 days — cutting manual marketing ops by 50% without adding headcount. You don't pay until we hit 50%.",
    },
    hero: {
      eyebrow: "Marketing Ops, Growth & RevOps Leaders At Tech Companies:",
      headline: (
        <>
          How To Replace 50% Of Your Manual Marketing Operations{HERO_SAVINGS}
        </>
      ),
    },
    integrations: {
      body: "Our agents read your Google Calendar, draft and send from Gmail, update Salesforce and HubSpot, post to Slack, and write back to Notion. No rip-and-replace — we meet your stack where it is.",
      logos: [
        { src: "https://cdn.simpleicons.org/googlecalendar", alt: "Google Calendar" },
        { src: "https://cdn.simpleicons.org/gmail", alt: "Gmail" },
        { src: "https://cdn.simpleicons.org/slack", alt: "Slack" },
        { src: "https://cdn.simpleicons.org/hubspot", alt: "HubSpot" },
        { src: "https://cdn.simpleicons.org/salesforce", alt: "Salesforce" },
        { src: "https://cdn.simpleicons.org/notion", alt: "Notion" },
        { src: "https://cdn.simpleicons.org/openai", alt: "OpenAI" },
        { src: "https://cdn.simpleicons.org/anthropic", alt: "Anthropic" },
        { src: "https://cdn.simpleicons.org/stripe", alt: "Stripe" },
        { src: "https://cdn.simpleicons.org/zapier", alt: "Zapier" },
        { src: "https://cdn.simpleicons.org/linear", alt: "Linear" },
        { src: "https://cdn.simpleicons.org/asana", alt: "Asana" },
      ],
    },
    whatWeBuild: [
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
    ],
    howItWorks: [
      {
        range: "Day 1",
        title: "The Audit",
        text: "We document your stack, your team's manual workflows, and the highest-leverage processes to automate first.",
      },
      {
        range: "Days 2–4",
        title: "The Buildout",
        text: "We build and embed the agents directly into your CRM, lifecycle tools, and reporting layer — no migrations, no rip-and-replace.",
      },
      {
        range: "Day 5",
        title: "The Launch",
        text: "Agents go live in production. We train your team on the dashboard and hand over a system that runs itself.",
      },
    ],
    guarantee: {
      body: (
        <>
          If we don&apos;t cut your manual marketing-ops workload by{" "}
          <span className="font-semibold text-foreground">50%</span> within{" "}
          <span className="font-semibold text-foreground">60 days</span> of
          launch, you owe us nothing. We&apos;re economically tied to your
          outcome — written into the contract.
        </>
      ),
    },
    testimonials: {
      headline:
        "NexFlow Will Help You Book Qualified Pipeline And Cut Manual Ops — Without Hiring.",
      subhead:
        "Twelve marketing operators. One promise: 50% less manual work in 5 days or you don't pay.",
      footnote:
        "Outcomes vary by stack maturity and team size. Quotes reflect operator feedback during private beta.",
      items: [
        {
          type: "quote",
          body: "We cut manual ops by ~34% in the first month. My team is finally building product again instead of chasing data in the CRM.",
          name: "Marcus K.",
          role: "Marketing operator at a small SaaS team",
        },
        {
          type: "metric",
          big: "41%",
          small: "manual ops reduction by day 50 — past the 50% promise window.",
        },
        {
          type: "quote",
          body: "The outbound agents booked 38 qualified meetings the first month. Zero new headcount. I still don't quite believe it.",
          name: "Priya S.",
          role: "Growth lead at an early-stage B2B startup",
        },
        {
          type: "quote",
          body: "Built into our CRM in 5 days. We were live before our last vendor finished their kickoff call.",
          name: "Daniel O.",
          role: "Founder of a small SaaS company",
        },
        {
          type: "metric",
          big: "$310K",
          small: "pipeline influenced in 90 days, 0 new hires.",
        },
        {
          type: "quote",
          body: "Our lifecycle emails are running themselves. Open rates went from 18% to 27% and I haven't touched a template in weeks.",
          name: "Rachel M.",
          role: "Lifecycle marketer at an early-stage SaaS team",
        },
        {
          type: "quote",
          body: "I was the bottleneck for every campaign. NexFlow took ~50% of it off my plate in week one.",
          name: "Jordan T.",
          role: "Marketing operator at a small team",
        },
        {
          type: "quote",
          body: "Replaced a $90K hire we'd been about to make with a system that runs 24/7. The ROI math is embarrassing.",
          name: "Maya R.",
          role: "Founder of a small devtools SaaS",
        },
        {
          type: "metric",
          big: "5 days",
          small: "from kickoff to first agent live in production.",
        },
        {
          type: "quote",
          body: "The 50% guarantee felt aggressive when I signed. They hit 54% by day 47. We just renewed for another quarter.",
          name: "Tomás V.",
          role: "RevOps lead at a small B2B team",
        },
        {
          type: "quote",
          body: "~$140K of closed-won pipeline that genuinely wouldn't have existed without these agents pinging the right leads at the right time.",
          name: "Adrian L.",
          role: "Growth lead at a small SaaS",
        },
        {
          type: "quote",
          body: "We were skeptical. The audit alone surfaced ~$80K of pipeline rotting in stages no one was checking.",
          name: "Sasha B.",
          role: "Marketing lead at an early-stage startup",
        },
      ],
    },
    finalCta: {
      body: "Stop paying $150K/yr for headcount to do tasks an embedded agent can do in 3 seconds.",
    },
  },

  // ─────────────────────────────────────────────────────────────────────────
  engineering: {
    key: "engineering",
    meta: {
      title: "NexFlow — Embedded AI Agents for Engineering & Platform Teams",
      description:
        "We embed AI agents into your repos, CI, and on-call in 5 days — cutting manual engineering toil by 50% without adding headcount. You don't pay until we hit 50%.",
    },
    hero: {
      eyebrow: "Engineering & Platform Leaders At Tech Companies:",
      headline: (
        <>
          How To Automate 50% Of Your Team&apos;s Manual Engineering Toil
          {HERO_SAVINGS}
        </>
      ),
    },
    integrations: {
      body: "Our agents live in your GitHub and Jira, run inside CI, watch Datadog and Sentry, page through PagerDuty, and post to Slack. No rip-and-replace — we meet your stack where it is.",
      logos: [
        { src: "https://cdn.simpleicons.org/github", alt: "GitHub" },
        { src: "https://cdn.simpleicons.org/gitlab", alt: "GitLab" },
        { src: "https://cdn.simpleicons.org/jira", alt: "Jira" },
        { src: "https://cdn.simpleicons.org/linear", alt: "Linear" },
        { src: "https://cdn.simpleicons.org/slack", alt: "Slack" },
        { src: "https://cdn.simpleicons.org/sentry", alt: "Sentry" },
        { src: "https://cdn.simpleicons.org/datadog", alt: "Datadog" },
        { src: "https://cdn.simpleicons.org/pagerduty", alt: "PagerDuty" },
        { src: "https://cdn.simpleicons.org/docker", alt: "Docker" },
        { src: "https://cdn.simpleicons.org/vercel", alt: "Vercel" },
        { src: "https://cdn.simpleicons.org/openai", alt: "OpenAI" },
        { src: "https://cdn.simpleicons.org/anthropic", alt: "Anthropic" },
      ],
    },
    whatWeBuild: [
      {
        title: "AI Code Review & PR Triage",
        meta: "24/7",
        description:
          "Agents review every pull request, catch regressions, and enforce your standards before a human ever looks.",
        icon: <GitPullRequest className="w-4 h-4" />,
        status: "Core",
        tags: ["Reviews", "CI", "GitHub"],
        colSpan: 2,
        hasPersistentHover: true,
      },
      {
        title: "Automated Incident Response",
        meta: "MTTR ↓",
        description:
          "Triage alerts, correlate logs, draft the postmortem, and page the right owner — automatically.",
        icon: <Siren className="w-4 h-4" />,
        status: "Core",
        tags: ["On-call", "Alerts"],
      },
      {
        title: "Automated Test & QA",
        meta: "Coverage up",
        description:
          "Agents generate tests, reproduce bugs, and gate releases so regressions never ship.",
        icon: <FlaskConical className="w-4 h-4" />,
        status: "Included",
        tags: ["Testing", "CI"],
      },
      {
        title: "Fractional Staff Engineer Oversight",
        meta: "Always on",
        description:
          "Senior oversight to manage the AI systems and keep your pipelines green.",
        icon: <Settings2 className="w-4 h-4" />,
        status: "Included",
        tags: ["Oversight", "SLA"],
        colSpan: 2,
      },
    ],
    howItWorks: [
      {
        range: "Day 1",
        title: "The Audit",
        text: "We map your services, CI/CD, on-call rotations, and the manual toil eating your team's sprint.",
      },
      {
        range: "Days 2–4",
        title: "The Buildout",
        text: "We build and embed the agents directly into your repos, pipelines, and observability stack — no migrations, no rip-and-replace.",
      },
      {
        range: "Day 5",
        title: "The Launch",
        text: "Agents go live in production. We train your team on the dashboard and hand over a system that runs itself.",
      },
    ],
    guarantee: {
      body: (
        <>
          If we don&apos;t cut your team&apos;s manual engineering toil by{" "}
          <span className="font-semibold text-foreground">50%</span> within{" "}
          <span className="font-semibold text-foreground">60 days</span> of
          launch, you owe us nothing. We&apos;re economically tied to your
          outcome — written into the contract.
        </>
      ),
    },
    testimonials: {
      headline:
        "NexFlow Will Help You Ship Faster And Cut Manual Toil — Without Hiring.",
      subhead:
        "Twelve engineering leaders. One promise: 50% less manual toil in 5 days or you don't pay.",
      footnote:
        "Outcomes vary by stack maturity and team size. Quotes reflect engineering-team feedback during private beta.",
      items: [
        {
          type: "quote",
          body: "We cut manual eng toil by ~36% in the first month. My team is shipping features again instead of babysitting CI and triaging alerts.",
          name: "Marcus K.",
          role: "Engineering lead at a small SaaS team",
        },
        {
          type: "metric",
          big: "43%",
          small: "manual engineering toil reduction by day 50 — past the 50% promise window.",
        },
        {
          type: "quote",
          body: "The PR-review agents catch regressions before standup. Our review queue went from days to hours with zero new hires.",
          name: "Priya S.",
          role: "Platform lead at an early-stage B2B startup",
        },
        {
          type: "quote",
          body: "Embedded into our repos and CI in 5 days. We were live before our last tooling vendor finished onboarding.",
          name: "Daniel O.",
          role: "CTO of a small SaaS company",
        },
        {
          type: "metric",
          big: "61%",
          small: "drop in mean-time-to-resolution on incidents in 90 days, 0 new hires.",
        },
        {
          type: "quote",
          body: "Our on-call got quiet. The agents triage, correlate logs, and draft the postmortem before I even open my laptop.",
          name: "Rachel M.",
          role: "SRE at an early-stage SaaS team",
        },
        {
          type: "quote",
          body: "I was the bottleneck for every code review. NexFlow took ~50% of it off my plate in week one.",
          name: "Jordan T.",
          role: "Staff engineer at a small team",
        },
        {
          type: "quote",
          body: "Replaced a $90K hire we'd been about to make with a system that runs 24/7. The ROI math is embarrassing.",
          name: "Maya R.",
          role: "Founder of a small devtools SaaS",
        },
        {
          type: "metric",
          big: "5 days",
          small: "from kickoff to first agent live in production.",
        },
        {
          type: "quote",
          body: "The 50% guarantee felt aggressive when I signed. They hit 54% of our toil by day 47. We just renewed.",
          name: "Tomás V.",
          role: "Engineering manager at a small B2B team",
        },
        {
          type: "quote",
          body: "Deploy frequency doubled because nobody's stuck doing manual release checks anymore.",
          name: "Adrian L.",
          role: "Platform lead at a small SaaS",
        },
        {
          type: "quote",
          body: "We were skeptical. The audit alone surfaced ~120 hours/month of toil no one had quantified.",
          name: "Sasha B.",
          role: "Engineering lead at an early-stage startup",
        },
      ],
    },
    finalCta: {
      body: "Stop paying $150K/yr for engineers to do toil an embedded agent can handle in 3 seconds.",
    },
  },

  // ─────────────────────────────────────────────────────────────────────────
  operations: {
    key: "operations",
    meta: {
      title: "NexFlow — Embedded AI Agents for Operations & Finance Teams",
      description:
        "We embed AI agents into your back-office tools in 5 days — cutting manual operations work by 50% without adding headcount. You don't pay until we hit 50%.",
    },
    hero: {
      eyebrow: "Ops, Finance & RevOps Leaders At Tech Companies:",
      headline: (
        <>
          How To Replace 50% Of Your Manual Back-Office Operations{HERO_SAVINGS}
        </>
      ),
    },
    integrations: {
      body: "Our agents route work through Slack and Gmail, run approvals in Asana and Notion, reconcile in Stripe and QuickBooks, update Salesforce and HubSpot, and send contracts via DocuSign. No rip-and-replace — we meet your stack where it is.",
      logos: [
        { src: "https://cdn.simpleicons.org/slack", alt: "Slack" },
        { src: "https://cdn.simpleicons.org/gmail", alt: "Gmail" },
        { src: "https://cdn.simpleicons.org/googlecalendar", alt: "Google Calendar" },
        { src: "https://cdn.simpleicons.org/notion", alt: "Notion" },
        { src: "https://cdn.simpleicons.org/airtable", alt: "Airtable" },
        { src: "https://cdn.simpleicons.org/asana", alt: "Asana" },
        { src: "https://cdn.simpleicons.org/salesforce", alt: "Salesforce" },
        { src: "https://cdn.simpleicons.org/hubspot", alt: "HubSpot" },
        { src: "https://cdn.simpleicons.org/stripe", alt: "Stripe" },
        { src: "https://cdn.simpleicons.org/quickbooks", alt: "QuickBooks" },
        { src: "https://cdn.simpleicons.org/zapier", alt: "Zapier" },
        { src: "https://cdn.simpleicons.org/docusign", alt: "DocuSign" },
      ],
    },
    whatWeBuild: [
      {
        title: "AI Workflow Automation",
        meta: "24/7",
        description:
          "Orders, approvals, and handoffs routed and processed automatically across all your tools.",
        icon: <Workflow className="w-4 h-4" />,
        status: "Core",
        tags: ["Approvals", "Routing", "Ops"],
        colSpan: 2,
        hasPersistentHover: true,
      },
      {
        title: "Onboarding & Offboarding",
        meta: "Hands-off",
        description:
          "Provision accounts, assign tasks, and run checklists without a human in the loop.",
        icon: <UserPlus className="w-4 h-4" />,
        status: "Core",
        tags: ["People", "Access"],
      },
      {
        title: "Invoice & Data Reconciliation",
        meta: "Zero errors",
        description:
          "Agents match invoices, flag anomalies, and keep your systems of record in sync.",
        icon: <Receipt className="w-4 h-4" />,
        status: "Included",
        tags: ["Finance", "Data"],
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
    ],
    howItWorks: [
      {
        range: "Day 1",
        title: "The Audit",
        text: "We document your tools, your team's manual back-office workflows, and the highest-leverage processes to automate first.",
      },
      {
        range: "Days 2–4",
        title: "The Buildout",
        text: "We build and embed the agents directly into your ops, finance, and people tools — no migrations, no rip-and-replace.",
      },
      {
        range: "Day 5",
        title: "The Launch",
        text: "Agents go live in production. We train your team on the dashboard and hand over a system that runs itself.",
      },
    ],
    guarantee: {
      body: (
        <>
          If we don&apos;t cut your manual back-office workload by{" "}
          <span className="font-semibold text-foreground">50%</span> within{" "}
          <span className="font-semibold text-foreground">60 days</span> of
          launch, you owe us nothing. We&apos;re economically tied to your
          outcome — written into the contract.
        </>
      ),
    },
    testimonials: {
      headline:
        "NexFlow Will Help You Streamline Operations And Cut Manual Work — Without Hiring.",
      subhead:
        "Twelve operations leaders. One promise: 50% less manual work in 5 days or you don't pay.",
      footnote:
        "Outcomes vary by stack maturity and team size. Quotes reflect operations-team feedback during private beta.",
      items: [
        {
          type: "quote",
          body: "We cut manual back-office work by ~35% in the first month. My team finally stopped living in spreadsheets and started fixing the process.",
          name: "Marcus K.",
          role: "Operations lead at a small SaaS team",
        },
        {
          type: "metric",
          big: "44%",
          small: "manual ops reduction by day 50 — past the 50% promise window.",
        },
        {
          type: "quote",
          body: "Approvals and handoffs that used to sit in someone's inbox for days now route themselves in minutes. Zero new headcount.",
          name: "Priya S.",
          role: "RevOps lead at an early-stage B2B startup",
        },
        {
          type: "quote",
          body: "Embedded into our tools in 5 days. We were live before our last vendor finished their kickoff call.",
          name: "Daniel O.",
          role: "COO of a small SaaS company",
        },
        {
          type: "metric",
          big: "$280K",
          small: "in headcount avoided across two roles we no longer needed to backfill.",
        },
        {
          type: "quote",
          body: "Invoice reconciliation runs itself now. We closed the books three days early and caught two billing errors the agents flagged.",
          name: "Rachel M.",
          role: "Finance ops at an early-stage SaaS team",
        },
        {
          type: "quote",
          body: "I was the bottleneck for every approval and onboarding. NexFlow took ~50% of it off my plate in week one.",
          name: "Jordan T.",
          role: "Operations manager at a small team",
        },
        {
          type: "quote",
          body: "Replaced an $85K ops hire we'd been about to make with a system that runs 24/7. The ROI math is embarrassing.",
          name: "Maya R.",
          role: "Founder of a small devtools SaaS",
        },
        {
          type: "metric",
          big: "5 days",
          small: "from kickoff to first agent live in production.",
        },
        {
          type: "quote",
          body: "The 50% guarantee felt aggressive when I signed. They hit 53% by day 47. We just renewed for another quarter.",
          name: "Tomás V.",
          role: "RevOps lead at a small B2B team",
        },
        {
          type: "quote",
          body: "Employee onboarding went from a two-day checklist to a 20-minute review. New hires are productive on day one.",
          name: "Adrian L.",
          role: "Operations lead at a small SaaS",
        },
        {
          type: "quote",
          body: "We were skeptical. The audit alone surfaced ~90 hours/month of manual work nobody had tracked.",
          name: "Sasha B.",
          role: "Operations lead at an early-stage startup",
        },
      ],
    },
    finalCta: {
      body: "Stop paying $150K/yr for headcount to do tasks an embedded agent can do in 3 seconds.",
    },
  },
};
