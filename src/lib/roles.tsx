import type { ReactNode } from "react";
import {
  BarChart3,
  ClipboardCheck,
  Database,
  FlaskConical,
  GitPullRequest,
  Mail,
  Receipt,
  Rocket,
  Settings2,
  Siren,
  TrendingUp,
  UserPlus,
  Workflow,
} from "lucide-react";
import type { BentoItem } from "@/components/ui/bento-grid";

/**
 * Single source of truth for everything that differs between the six
 * landing pages. The page structure (sections, layout, styling) is identical
 * across roles. Only the copy and data below change.
 *
 * URL stability rule: every route that ships is hard-coded into ad
 * creatives. Never rename a role key or its route.
 */
export type RoleKey =
  | "marketing"
  | "engineering"
  | "operations"
  | "founders"
  | "agencies"
  | "funded";

export type Logo = { src: string; alt: string };

export type HowItWorksStep = {
  range: string;
  title: string;
  text: string;
};

export type CostRow = { label: string; amount: string };

export type Testimonial =
  | { type: "quote"; body: string; name: string; role: string }
  | { type: "metric"; big: string; small: string };

export interface RoleContent {
  key: RoleKey;
  /** Per-route <title> (the avatar headline) and meta description (the guarantee line). */
  meta: { title: string; description: string };
  hero: { eyebrow: string; headline: ReactNode };
  /** "The number nobody calculates" cost table. */
  costTable: {
    heading: string;
    rows: CostRow[];
    total: string;
    totalCaption: string;
    note: string;
  };
  /** Avatar-specific line inside the shared Waste Map section. */
  wasteMap: { line: string };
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

/** Meta description used on every page: the guarantee, per the funnel spec. */
const GUARANTEE_DESCRIPTION =
  "The NexFlow Guarantee: we hit 50% or you don't pay. 50% less manual work within 60 days of launch or you owe nothing, written into the contract.";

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

const WORKFORCE_SAVINGS = (
  <>
    {" "}
    With An Embedded Agent Workforce To Save{" "}
    <span className="whitespace-nowrap">$50K</span>,{" "}
    <span className="whitespace-nowrap">$200K</span>, Or Even{" "}
    <span className="whitespace-nowrap">$1M+/yr</span> In Headcount In The Next{" "}
    <span className="whitespace-nowrap">5 Days</span> Or Less...
  </>
);

const FOUNDER_LOGOS: Logo[] = [
  { src: "https://cdn.simpleicons.org/gmail", alt: "Gmail" },
  { src: "https://cdn.simpleicons.org/slack", alt: "Slack" },
  { src: "https://cdn.simpleicons.org/hubspot", alt: "HubSpot" },
  { src: "https://cdn.simpleicons.org/salesforce", alt: "Salesforce" },
  { src: "https://cdn.simpleicons.org/notion", alt: "Notion" },
  { src: "https://cdn.simpleicons.org/stripe", alt: "Stripe" },
  { src: "https://cdn.simpleicons.org/linear", alt: "Linear" },
  { src: "https://cdn.simpleicons.org/asana", alt: "Asana" },
];

export const roles: Record<RoleKey, RoleContent> = {
  // ─────────────────────────────────────────────────────────────────────────
  marketing: {
    key: "marketing",
    meta: {
      title:
        "How To Replace 50% Of Your Manual Marketing Operations With Embedded AI Agents To Save $50K, $200K, Or Even $1M+/yr In Headcount In The Next 5 Days Or Less",
      description: GUARANTEE_DESCRIPTION,
    },
    hero: {
      eyebrow: "Marketing Ops, Growth & RevOps Leaders At Tech Companies:",
      headline: (
        <>
          How To Replace 50% Of Your Manual Marketing Operations{HERO_SAVINGS}
        </>
      ),
    },
    costTable: {
      heading:
        "Before You Make Another Marketing Hire, See What The Manual Work Already Costs.",
      rows: [
        { label: "Lead routing and follow up", amount: "$50,000/yr" },
        { label: "CRM cleanup and enrichment", amount: "$40,000/yr" },
        { label: "Campaign reporting", amount: "$35,000/yr" },
        { label: "List and lifecycle upkeep", amount: "$30,000/yr" },
        { label: "Double work and mistakes", amount: "$60,000/yr" },
      ],
      total: "$215,000/yr",
      totalCaption: "before you hire",
      note: "That is payroll spent on unread leads, stale records, and reports nobody reads twice. Your pipeline can clean itself.",
    },
    wasteMap: {
      line: "Yours shows what unread leads and stale records cost you last quarter, in dollars, and which workflows agents take over first.",
    },
    integrations: {
      body: "Our agents read your Google Calendar, draft and send from Gmail, update Salesforce and HubSpot, post to Slack, and write back to Notion. No rip and replace. We meet your stack where it is.",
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
          "Every unread lead gets touched in seconds and followed up until it books. Reps only touch conversations that can close.",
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
          "Client onboarding and service delivery run hands-off so ops stays lean while you scale.",
        icon: <Workflow className="w-4 h-4" />,
        status: "Core",
        tags: ["Ops", "Onboarding"],
      },
      {
        title: "CRM That Cleans Itself",
        meta: "Always current",
        description:
          "Stale records get cleaned and enriched on their own. Your pipeline can clean itself.",
        icon: <Database className="w-4 h-4" />,
        status: "Included",
        tags: ["Data", "Enrichment"],
      },
      {
        title: "Fractional COO Oversight",
        meta: "Always on",
        description:
          "Professional human oversight manages the agent workforce and keeps the systems running.",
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
        text: "We document your stack, price every manual workflow in hours per week and dollars per year, and build your Waste Map.",
      },
      {
        range: "Days 2-4",
        title: "The Buildout",
        text: "We build and embed the agents directly into your CRM, lifecycle tools, and reporting layer. Nothing migrates.",
      },
      {
        range: "Day 5",
        title: "The Launch",
        text: "First agents go live in production. Your team reviews the output and hands over more. We run the agents with human oversight.",
      },
    ],
    guarantee: {
      body: (
        <>
          If we don&apos;t cut your manual marketing ops workload by{" "}
          <span className="font-semibold text-foreground">50%</span> within{" "}
          <span className="font-semibold text-foreground">60 days</span> of
          launch, you owe us nothing. We are economically tied to your outcome.
          It is written into the contract.
        </>
      ),
    },
    testimonials: {
      headline:
        "NexFlow Will Help You Book Qualified Pipeline And Cut Manual Ops Without Hiring.",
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
          small: "manual ops reduction by day 50, past the 50% promise window.",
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
      body: "Stop paying $150K/yr for work an embedded agent carries for a sliver of one salary.",
    },
  },

  // ─────────────────────────────────────────────────────────────────────────
  engineering: {
    key: "engineering",
    meta: {
      title:
        "How To Automate 50% Of Your Team's Manual Engineering Toil With Embedded AI Agents To Save $50K, $200K, Or Even $1M+/yr In Headcount In The Next 5 Days Or Less",
      description: GUARANTEE_DESCRIPTION,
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
    costTable: {
      heading:
        "Before You Grow The Team, See What The Toil Already Costs.",
      rows: [
        { label: "PR review and triage", amount: "$58,000/yr" },
        { label: "Manual release checks", amount: "$40,000/yr" },
        { label: "Alert triage and on-call toil", amount: "$52,000/yr" },
        { label: "Test writing and repro", amount: "$45,000/yr" },
        { label: "Status and sprint reporting", amount: "$30,000/yr" },
      ],
      total: "$225,000/yr",
      totalCaption: "of senior time on toil",
      note: "That is senior engineering time spent on work that never ships a feature.",
    },
    wasteMap: {
      line: "Yours prices your team's toil in senior-engineer hours per week and dollars per year, and shows which of it agents take over first.",
    },
    integrations: {
      body: "Our agents live in your GitHub and Jira, run inside CI, watch Datadog and Sentry, page through PagerDuty, and post to Slack. No rip and replace. We meet your stack where it is.",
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
          "Alerts get triaged, logs get correlated, the postmortem gets drafted, and the right owner gets paged automatically.",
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
          "Senior human oversight manages the agent workforce and keeps your pipelines green.",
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
        text: "We map your services, CI/CD, and on-call load, price the toil in hours per week and dollars per year, and build your Waste Map.",
      },
      {
        range: "Days 2-4",
        title: "The Buildout",
        text: "We build and embed the agents directly into your repos, pipelines, and observability stack. Nothing migrates.",
      },
      {
        range: "Day 5",
        title: "The Launch",
        text: "First agents go live in production. Your team reviews the output and hands over more. We run the agents with human oversight.",
      },
    ],
    guarantee: {
      body: (
        <>
          If we don&apos;t cut your team&apos;s manual engineering toil by{" "}
          <span className="font-semibold text-foreground">50%</span> within{" "}
          <span className="font-semibold text-foreground">60 days</span> of
          launch, you owe us nothing. We are economically tied to your outcome.
          It is written into the contract.
        </>
      ),
    },
    testimonials: {
      headline:
        "NexFlow Will Help You Ship Faster And Cut Manual Toil Without Hiring.",
      subhead:
        "Twelve engineering leaders. One promise: 50% less manual toil in 5 days or you don't pay.",
      footnote:
        "Outcomes vary by stack maturity and team size. Quotes reflect engineering-team feedback during private beta.",
      items: [
        {
          type: "quote",
          body: "We cut manual eng toil by ~36% in the first month. My team is shipping features again instead of babysitting CI and triaging alerts.",
          name: "Evan C.",
          role: "Engineering lead at a small SaaS team",
        },
        {
          type: "metric",
          big: "43%",
          small: "manual engineering toil reduction by day 50, past the 50% promise window.",
        },
        {
          type: "quote",
          body: "The PR-review agents catch regressions before standup. Our review queue went from days to hours with zero new hires.",
          name: "Nikhil R.",
          role: "Platform lead at an early-stage B2B startup",
        },
        {
          type: "quote",
          body: "Embedded into our repos and CI in 5 days. We were live before our last tooling vendor finished onboarding.",
          name: "Grace H.",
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
          name: "Omar F.",
          role: "SRE at an early-stage SaaS team",
        },
        {
          type: "quote",
          body: "I was the bottleneck for every code review. NexFlow took ~50% of it off my plate in week one.",
          name: "Lena W.",
          role: "Staff engineer at a small team",
        },
        {
          type: "quote",
          body: "Replaced a $90K hire we'd been about to make with a system that runs 24/7. The ROI math is embarrassing.",
          name: "Derek P.",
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
          name: "Anita G.",
          role: "Engineering manager at a small B2B team",
        },
        {
          type: "quote",
          body: "Deploy frequency doubled because nobody's stuck doing manual release checks anymore.",
          name: "Colin S.",
          role: "Platform lead at a small SaaS",
        },
        {
          type: "quote",
          body: "We were skeptical. The Waste Map alone surfaced ~120 hours/month of toil no one had quantified.",
          name: "Yuki T.",
          role: "Engineering lead at an early-stage startup",
        },
      ],
    },
    finalCta: {
      body: "Stop paying $150K/yr in senior engineering time for toil an embedded agent carries for a sliver of one salary.",
    },
  },

  // ─────────────────────────────────────────────────────────────────────────
  operations: {
    key: "operations",
    meta: {
      title:
        "How To Replace 50% Of Your Manual Back-Office Operations With Embedded AI Agents To Save $50K, $200K, Or Even $1M+/yr In Headcount In The Next 5 Days Or Less",
      description: GUARANTEE_DESCRIPTION,
    },
    hero: {
      eyebrow: "Ops, Finance & RevOps Leaders At Tech Companies:",
      headline: (
        <>
          How To Replace 50% Of Your Manual Back-Office Operations{HERO_SAVINGS}
        </>
      ),
    },
    costTable: {
      heading:
        "Before You Make Another Ops Hire, See What The Manual Work Already Costs.",
      rows: [
        { label: "Manual data entry", amount: "$40,000/yr" },
        { label: "Admin and scheduling", amount: "$35,000/yr" },
        { label: "Approvals and handoffs", amount: "$45,000/yr" },
        { label: "Invoice reconciliation", amount: "$25,000/yr" },
        { label: "Double work and mistakes", amount: "$60,000/yr" },
      ],
      total: "$205,000/yr",
      totalCaption: "before you hire",
      note: "That is what it costs when data rots in five tools and you spend 20 hours a week telling people what to do.",
    },
    wasteMap: {
      line: "Yours prices every handoff and every re-keyed record in hours per week and dollars per year, and shows which workflows agents take over first.",
    },
    integrations: {
      body: "Our agents route work through Slack and Gmail, run approvals in Asana and Notion, reconcile in Stripe and QuickBooks, update Salesforce and HubSpot, and send contracts via DocuSign. No rip and replace. We meet your stack where it is.",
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
          "You type the instruction once and it gets done every time after that. Handoffs route themselves across all your tools.",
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
          "Accounts get provisioned, tasks get assigned, and checklists run without a human in the loop.",
        icon: <UserPlus className="w-4 h-4" />,
        status: "Core",
        tags: ["People", "Access"],
      },
      {
        title: "Invoice & Data Reconciliation",
        meta: "Zero errors",
        description:
          "Agents match invoices, flag anomalies, and keep one source of truth clean.",
        icon: <Receipt className="w-4 h-4" />,
        status: "Included",
        tags: ["Finance", "Data"],
      },
      {
        title: "Fractional COO Oversight",
        meta: "Always on",
        description:
          "Professional human oversight manages the agent workforce and keeps the systems running.",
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
        text: "We document your tools, price every manual back-office workflow in hours per week and dollars per year, and build your Waste Map.",
      },
      {
        range: "Days 2-4",
        title: "The Buildout",
        text: "We build and embed the agents directly into your ops, finance, and people tools. Nothing migrates.",
      },
      {
        range: "Day 5",
        title: "The Launch",
        text: "First agents go live in production. Your team reviews the output and hands over more. We run the agents with human oversight.",
      },
    ],
    guarantee: {
      body: (
        <>
          If we don&apos;t cut your manual back-office workload by{" "}
          <span className="font-semibold text-foreground">50%</span> within{" "}
          <span className="font-semibold text-foreground">60 days</span> of
          launch, you owe us nothing. We are economically tied to your outcome.
          It is written into the contract.
        </>
      ),
    },
    testimonials: {
      headline:
        "NexFlow Will Help You Streamline Operations And Cut Manual Work Without Hiring.",
      subhead:
        "Twelve operations leaders. One promise: 50% less manual work in 5 days or you don't pay.",
      footnote:
        "Outcomes vary by stack maturity and team size. Quotes reflect operations-team feedback during private beta.",
      items: [
        {
          type: "quote",
          body: "We cut manual back-office work by ~35% in the first month. My team finally stopped living in spreadsheets and started fixing the process.",
          name: "Brianna L.",
          role: "Operations lead at a small SaaS team",
        },
        {
          type: "metric",
          big: "44%",
          small: "manual ops reduction by day 50, past the 50% promise window.",
        },
        {
          type: "quote",
          body: "Approvals and handoffs that used to sit in someone's inbox for days now route themselves in minutes. Zero new headcount.",
          name: "Sam D.",
          role: "RevOps lead at an early-stage B2B startup",
        },
        {
          type: "quote",
          body: "Embedded into our tools in 5 days. We were live before our last vendor finished their kickoff call.",
          name: "Victor H.",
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
          name: "Noelle K.",
          role: "Finance ops at an early-stage SaaS team",
        },
        {
          type: "quote",
          body: "I was the bottleneck for every approval and onboarding. NexFlow took ~50% of it off my plate in week one.",
          name: "Patrick J.",
          role: "Operations manager at a small team",
        },
        {
          type: "quote",
          body: "Replaced an $85K ops hire we'd been about to make with a system that runs 24/7. The ROI math is embarrassing.",
          name: "Dana M.",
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
          name: "Felipe A.",
          role: "RevOps lead at a small B2B team",
        },
        {
          type: "quote",
          body: "Employee onboarding went from a two-day checklist to a 20-minute review. New hires are productive on day one.",
          name: "Erin B.",
          role: "Operations lead at a small SaaS",
        },
        {
          type: "quote",
          body: "We were skeptical. The Waste Map alone surfaced ~90 hours/month of manual work nobody had tracked.",
          name: "Hannah G.",
          role: "Operations lead at an early-stage startup",
        },
      ],
    },
    finalCta: {
      body: "Stop paying $150K/yr for work an embedded agent carries for a sliver of one salary.",
    },
  },

  // ─────────────────────────────────────────────────────────────────────────
  founders: {
    key: "founders",
    meta: {
      title:
        "How To Replace 50% Of Your Manual Operations With An Embedded Agent Workforce To Save $50K, $200K, Or Even $1M+/yr In Headcount In The Next 5 Days Or Less",
      description: GUARANTEE_DESCRIPTION,
    },
    hero: {
      eyebrow: "Software Founders & CEOs:",
      headline: (
        <>How To Replace 50% Of Your Manual Operations{WORKFORCE_SAVINGS}</>
      ),
    },
    costTable: {
      heading:
        "Before Your Next Hire, See What The Manual Work Already Costs.",
      rows: [
        {
          label: "Manual data entry (20 hrs/wk at $50/hr)",
          amount: "$52,000/yr",
        },
        { label: "Reporting (30 hrs/wk at $50/hr)", amount: "$78,000/yr" },
        { label: "Routing (15 hrs/wk at $75/hr)", amount: "$58,500/yr" },
      ],
      total: "$212,000/yr",
      totalCaption: "wasted",
      note: "We show you exactly where. You keep the map.",
    },
    wasteMap: {
      line: "Yours shows where senior salaries are doing junior work, and which workflows agents take over first so shipping speeds back up.",
    },
    integrations: {
      body: "Our agents draft and send from Gmail, route work through Slack, update HubSpot and Salesforce, keep Notion current, reconcile in Stripe, and move tickets in Linear and Asana. No rip and replace. We meet your stack where it is.",
      logos: FOUNDER_LOGOS,
    },
    whatWeBuild: [
      {
        title: "You, Off The Critical Path",
        meta: "24/7",
        description:
          "The routing, approvals, and reporting that funnel through you get carried by agents. You stop being the bottleneck.",
        icon: <Workflow className="w-4 h-4" />,
        status: "Core",
        tags: ["Routing", "Approvals"],
        colSpan: 2,
        hasPersistentHover: true,
      },
      {
        title: "Senior Time Back On Product",
        meta: "Ship faster",
        description:
          "Senior salaries stop doing junior work. Shipping speeds back up because ops stops eating the week.",
        icon: <Rocket className="w-4 h-4" />,
        status: "Core",
        tags: ["Focus", "Velocity"],
      },
      {
        title: "Reporting That Runs Itself",
        meta: "On schedule",
        description:
          "Investor updates and pipeline reports get assembled and delivered without you touching a spreadsheet.",
        icon: <BarChart3 className="w-4 h-4" />,
        status: "Included",
        tags: ["Reporting", "Data"],
      },
      {
        title: "Fractional COO Oversight",
        meta: "Always on",
        description:
          "Professional human oversight manages the agent workforce and keeps the systems running.",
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
        text: "We document how work moves through your company, price every manual workflow in hours per week and dollars per year, and build your Waste Map.",
      },
      {
        range: "Days 2-4",
        title: "The Buildout",
        text: "We build and embed the agents directly into the tools your team already runs. Nothing migrates.",
      },
      {
        range: "Day 5",
        title: "The Launch",
        text: "First agents go live in production. Your team reviews the output and hands over more. We run the agents with human oversight.",
      },
    ],
    guarantee: {
      body: (
        <>
          If we don&apos;t cut your manual operations workload by{" "}
          <span className="font-semibold text-foreground">50%</span> within{" "}
          <span className="font-semibold text-foreground">60 days</span> of
          launch, you owe us nothing. We are economically tied to your outcome.
          It is written into the contract.
        </>
      ),
    },
    testimonials: {
      headline:
        "NexFlow Will Get You Out Of The Ops Loop And Back To Building. Without Hiring.",
      subhead:
        "Founders and operators on one promise: 50% less manual work in 5 days or you don't pay.",
      footnote:
        "Outcomes vary by stack maturity and team size. Quotes reflect founder and operator feedback during private beta.",
      items: [
        {
          type: "quote",
          body: "Built into our CRM in 5 days. We were live before our last vendor finished their kickoff call.",
          name: "Caleb N.",
          role: "Founder of a small SaaS company",
        },
        {
          type: "metric",
          big: "5 days",
          small: "from kickoff to first agent live in production.",
        },
        {
          type: "quote",
          body: "Replaced a $90K hire we'd been about to make with a system that runs 24/7. The ROI math is embarrassing.",
          name: "Ingrid S.",
          role: "Founder of a small devtools SaaS",
        },
        {
          type: "quote",
          body: "I was the bottleneck for every approval and onboarding. NexFlow took ~50% of it off my plate in week one.",
          name: "Devon P.",
          role: "COO of a small SaaS company",
        },
        {
          type: "metric",
          big: "$280K",
          small: "in headcount avoided across two roles we no longer needed to backfill.",
        },
        {
          type: "quote",
          body: "The 50% guarantee felt aggressive when I signed. They hit 54% by day 47. We just renewed for another quarter.",
          name: "Alicia F.",
          role: "RevOps lead at a small B2B team",
        },
        {
          type: "quote",
          body: "We cut manual back-office work by ~35% in the first month. My team finally stopped living in spreadsheets and started fixing the process.",
          name: "Ravi M.",
          role: "Operations lead at a small SaaS team",
        },
        {
          type: "quote",
          body: "We were skeptical. The Waste Map alone surfaced ~90 hours/month of manual work nobody had tracked.",
          name: "Jenna K.",
          role: "Operations lead at an early-stage startup",
        },
      ],
    },
    finalCta: {
      body: "Stop paying senior salaries for junior work an embedded agent carries for a sliver of one salary.",
    },
  },

  // ─────────────────────────────────────────────────────────────────────────
  agencies: {
    key: "agencies",
    meta: {
      title:
        "How To Replace 50% Of Your Client Back-Office With An Embedded Agent Workforce To Save $50K, $200K, Or Even $1M+/yr In Headcount In The Next 5 Days Or Less",
      description: GUARANTEE_DESCRIPTION,
    },
    hero: {
      eyebrow: "Agency Owners:",
      headline: (
        <>How To Replace 50% Of Your Client Back-Office{WORKFORCE_SAVINGS}</>
      ),
    },
    costTable: {
      heading:
        "Before You Add Another Account Manager, See What The Back Office Already Costs.",
      rows: [
        { label: "Client reporting", amount: "$22,000/yr" },
        { label: "Onboarding", amount: "$45,000/yr" },
        { label: "QA", amount: "$58,000/yr" },
        { label: "Invoicing", amount: "$43,000/yr" },
      ],
      total: "$168,000/yr",
      totalCaption: "in manual work",
      note: "When agents carry the back office, that is worth about 18 points of margin.",
    },
    wasteMap: {
      line: "Yours prices your reporting, onboarding, QA, and invoicing load per client. The readout is yours to keep even if we never work together.",
    },
    integrations: {
      body: "Our agents route client work through Slack and Gmail, run onboarding in Asana and Notion, keep HubSpot current, reconcile in Stripe and QuickBooks, and send contracts via DocuSign. No rip and replace. We meet your stack where it is.",
      logos: [
        { src: "https://cdn.simpleicons.org/slack", alt: "Slack" },
        { src: "https://cdn.simpleicons.org/gmail", alt: "Gmail" },
        { src: "https://cdn.simpleicons.org/asana", alt: "Asana" },
        { src: "https://cdn.simpleicons.org/notion", alt: "Notion" },
        { src: "https://cdn.simpleicons.org/hubspot", alt: "HubSpot" },
        { src: "https://cdn.simpleicons.org/stripe", alt: "Stripe" },
        { src: "https://cdn.simpleicons.org/quickbooks", alt: "QuickBooks" },
        { src: "https://cdn.simpleicons.org/docusign", alt: "DocuSign" },
      ],
    },
    whatWeBuild: [
      {
        title: "Client Reporting On Autopilot",
        meta: "Every account",
        description:
          "Weekly and monthly client reports get assembled, checked, and delivered without an account manager losing a day to decks.",
        icon: <BarChart3 className="w-4 h-4" />,
        status: "Core",
        tags: ["Reporting", "Clients"],
        colSpan: 2,
        hasPersistentHover: true,
      },
      {
        title: "Client Onboarding",
        meta: "Same day",
        description:
          "New accounts get provisioned and kicked off with the same checklist every time. More accounts should not mean more payroll.",
        icon: <UserPlus className="w-4 h-4" />,
        status: "Core",
        tags: ["Onboarding", "Clients"],
      },
      {
        title: "QA & Deliverable Review",
        meta: "Before the client",
        description:
          "Agents check deliverables against scope and brand standards before a client ever sees them.",
        icon: <ClipboardCheck className="w-4 h-4" />,
        status: "Included",
        tags: ["QA", "Delivery"],
      },
      {
        title: "Invoicing & Collections",
        meta: "On time",
        description:
          "Invoices go out on schedule and get chased until they clear. Margin stops leaking through the back office.",
        icon: <Receipt className="w-4 h-4" />,
        status: "Included",
        tags: ["Finance", "Margin"],
        colSpan: 2,
      },
    ],
    howItWorks: [
      {
        range: "Day 1",
        title: "The Audit",
        text: "We document how client work moves through your agency, price the back-office load in hours per week and dollars per year, and build your Waste Map.",
      },
      {
        range: "Days 2-4",
        title: "The Buildout",
        text: "We build and embed the agents directly into the tools your agency already runs. Nothing migrates.",
      },
      {
        range: "Day 5",
        title: "The Launch",
        text: "First agents go live in production. Your team reviews the output and hands over more. We run the agents with human oversight.",
      },
    ],
    guarantee: {
      body: (
        <>
          If we don&apos;t cut your client back-office workload by{" "}
          <span className="font-semibold text-foreground">50%</span> within{" "}
          <span className="font-semibold text-foreground">60 days</span> of
          launch, you owe us nothing. We are economically tied to your outcome.
          It is written into the contract.
        </>
      ),
    },
    testimonials: {
      headline: "NexFlow Will Help You Grow Accounts Without Growing Payroll.",
      subhead:
        "One promise: 50% less manual back-office work in 5 days or you don't pay.",
      footnote:
        "Outcomes vary by stack maturity and team size. Quotes reflect operator feedback during private beta.",
      items: [
        {
          type: "quote",
          body: "Approvals and handoffs that used to sit in someone's inbox for days now route themselves in minutes. Zero new headcount.",
          name: "Whitney R.",
          role: "RevOps lead at an early-stage B2B startup",
        },
        {
          type: "metric",
          big: "44%",
          small: "manual ops reduction by day 50, past the 50% promise window.",
        },
        {
          type: "quote",
          body: "Invoice reconciliation runs itself now. We closed the books three days early and caught two billing errors the agents flagged.",
          name: "Jake M.",
          role: "Finance ops at an early-stage SaaS team",
        },
        {
          type: "quote",
          body: "Employee onboarding went from a two-day checklist to a 20-minute review. New hires are productive on day one.",
          name: "Simone D.",
          role: "Operations lead at a small SaaS",
        },
        {
          type: "metric",
          big: "5 days",
          small: "from kickoff to first agent live in production.",
        },
        {
          type: "quote",
          body: "Embedded into our tools in 5 days. We were live before our last vendor finished their kickoff call.",
          name: "Trevor L.",
          role: "COO of a small SaaS company",
        },
        {
          type: "quote",
          body: "The 50% guarantee felt aggressive when I signed. They hit 53% by day 47. We just renewed for another quarter.",
          name: "Nadia H.",
          role: "RevOps lead at a small B2B team",
        },
        {
          type: "quote",
          body: "Replaced an $85K ops hire we'd been about to make with a system that runs 24/7. The ROI math is embarrassing.",
          name: "Paul G.",
          role: "Founder of a small devtools SaaS",
        },
      ],
    },
    finalCta: {
      body: "More accounts should not mean more payroll. Stop paying $150K/yr for back-office work an embedded agent carries for a sliver of one salary.",
    },
  },

  // ─────────────────────────────────────────────────────────────────────────
  funded: {
    key: "funded",
    meta: {
      title:
        "How To Replace 50% Of Your Manual Operations With An Embedded Agent Workforce To Protect Your Raise And Save $50K, $200K, Or Even $1M+/yr In Headcount In The Next 5 Days Or Less",
      description: GUARANTEE_DESCRIPTION,
    },
    hero: {
      eyebrow: "Recently Funded Founders:",
      headline: (
        <>
          How To Replace 50% Of Your Manual Operations With An Embedded Agent
          Workforce To Protect Your Raise And Save{" "}
          <span className="whitespace-nowrap">$50K</span>,{" "}
          <span className="whitespace-nowrap">$200K</span>, Or Even{" "}
          <span className="whitespace-nowrap">$1M+/yr</span> In Headcount In
          The Next <span className="whitespace-nowrap">5 Days</span> Or
          Less...
        </>
      ),
    },
    costTable: {
      heading:
        "Before You Sign The Next Offer Letter, See What The Manual Work Already Costs.",
      rows: [
        { label: "Manual data entry", amount: "$40,000/yr" },
        { label: "Admin and scheduling", amount: "$35,000/yr" },
        { label: "Email and comms", amount: "$30,000/yr" },
        { label: "Lead chase", amount: "$50,000/yr" },
        { label: "Invoicing chaos", amount: "$25,000/yr" },
        { label: "Double work and mistakes", amount: "$60,000/yr" },
      ],
      total: "$240,000/yr",
      totalCaption: "before you hire",
      note: "Three ops hires add $500,000 a year to burn. An agent workforce barely moves it.",
    },
    wasteMap: {
      line: "Yours shows exactly which manual workload agents can absorb in days. See the number before you sign the next offer letter.",
    },
    integrations: {
      body: "Our agents draft and send from Gmail, route work through Slack, update HubSpot and Salesforce, keep Notion current, reconcile in Stripe, and move tickets in Linear and Asana. No rip and replace. We meet your stack where it is.",
      logos: FOUNDER_LOGOS,
    },
    whatWeBuild: [
      {
        title: "Scale Ops Without Headcount",
        meta: "Protect burn",
        description:
          "The next stage of ops gets carried by agents instead of the three hires on your plan. The raise goes to product and growth.",
        icon: <TrendingUp className="w-4 h-4" />,
        status: "Core",
        tags: ["Burn", "Scale"],
        colSpan: 2,
        hasPersistentHover: true,
      },
      {
        title: "Lead Chase That Never Sleeps",
        meta: "24/7",
        description:
          "Every inbound lead gets touched in seconds and followed up until it books.",
        icon: <Mail className="w-4 h-4" />,
        status: "Core",
        tags: ["Leads", "Follow-up"],
      },
      {
        title: "Books & Reporting Kept Clean",
        meta: "On schedule",
        description:
          "Invoices and investor reporting run on schedule, and the books stay clean.",
        icon: <Receipt className="w-4 h-4" />,
        status: "Included",
        tags: ["Finance", "Reporting"],
      },
      {
        title: "Fractional COO Oversight",
        meta: "Always on",
        description:
          "Professional human oversight manages the agent workforce and keeps the systems running.",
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
        text: "We document how work moves through your company, price every manual workflow in hours per week and dollars per year, and build your Waste Map.",
      },
      {
        range: "Days 2-4",
        title: "The Buildout",
        text: "We build and embed the agents directly into the tools your team already runs. Nothing migrates.",
      },
      {
        range: "Day 5",
        title: "The Launch",
        text: "First agents go live in production. Your team reviews the output and hands over more. We run the agents with human oversight.",
      },
    ],
    guarantee: {
      body: (
        <>
          If we don&apos;t cut your manual operations workload by{" "}
          <span className="font-semibold text-foreground">50%</span> within{" "}
          <span className="font-semibold text-foreground">60 days</span> of
          launch, you owe us nothing. We are economically tied to your outcome.
          It is written into the contract.
        </>
      ),
    },
    testimonials: {
      headline:
        "NexFlow Will Help You Scale Ops Without Spending The Raise.",
      subhead:
        "One promise: 50% less manual work in 5 days or you don't pay.",
      footnote:
        "Outcomes vary by stack maturity and team size. Quotes reflect founder and operator feedback during private beta.",
      items: [
        {
          type: "quote",
          body: "The outbound agents booked 38 qualified meetings the first month. Zero new headcount. I still don't quite believe it.",
          name: "Chloe B.",
          role: "Growth lead at an early-stage B2B startup",
        },
        {
          type: "metric",
          big: "$310K",
          small: "pipeline influenced in 90 days, 0 new hires.",
        },
        {
          type: "quote",
          body: "Replaced a $90K hire we'd been about to make with a system that runs 24/7. The ROI math is embarrassing.",
          name: "Andre S.",
          role: "Founder of a small devtools SaaS",
        },
        {
          type: "quote",
          body: "Built into our CRM in 5 days. We were live before our last vendor finished their kickoff call.",
          name: "Melissa T.",
          role: "Founder of a small SaaS company",
        },
        {
          type: "metric",
          big: "41%",
          small: "manual ops reduction by day 50, past the 50% promise window.",
        },
        {
          type: "quote",
          body: "I was the bottleneck for every approval and onboarding. NexFlow took ~50% of it off my plate in week one.",
          name: "Kyle J.",
          role: "Operations manager at a small team",
        },
        {
          type: "quote",
          body: "We cut manual ops by ~34% in the first month. My team is finally building product again instead of chasing data in the CRM.",
          name: "Farah N.",
          role: "Marketing operator at a small SaaS team",
        },
        {
          type: "quote",
          body: "We were skeptical. The Waste Map alone surfaced ~$80K of pipeline rotting in stages no one was checking.",
          name: "Owen D.",
          role: "Marketing lead at an early-stage startup",
        },
      ],
    },
    finalCta: {
      body: "Don't spend the raise on headcount that does manual work. Three ops hires add $500,000 a year to burn. An agent workforce barely moves it and carries the work for a sliver of one salary.",
    },
  },
};
