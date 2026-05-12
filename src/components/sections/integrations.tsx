import { LogoCloud } from "@/components/ui/logo-cloud-4";

const logos = [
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
];

export function Integrations() {
  return (
    <section className="w-full py-16 sm:py-20">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
            Integrations
          </p>
          <h2 className="mt-3 text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight text-foreground">
            Plugs into the tools your team already uses.
          </h2>
          <p className="mt-4 text-base sm:text-lg leading-relaxed text-muted-foreground">
            Our agents read your Google Calendar, draft and send from Gmail, update
            Salesforce and HubSpot, post to Slack, and write back to Notion. No
            rip-and-replace — we meet your stack where it is.
          </p>
        </div>

        <div className="mt-10 sm:mt-12">
          <LogoCloud logos={logos} />
        </div>
      </div>
    </section>
  );
}
