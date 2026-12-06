"use client";

import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import {
  ArrowLeft,
  Bot,
  CheckCircle2,
  ShieldCheck,
  Workflow,
} from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import SupportFlowScreenshotCard from "@/components/ui/SupportFlowScreenshotCard";
import TechnologyBadge from "@/components/ui/TechnologyBadge";
import DemoButton from "@/components/ui/DemoButton";
import {
  SUPPORTFLOW_MAIN_LINKEDIN_DEMO_URL_REPLACE_LATER,
  SUPPORTFLOW_N8N_DEMO_URL_REPLACE_LATER,
} from "@/data/projects";

const timelineSteps = [
  {
    title: "Customer Creates Ticket",
    description:
      "Customer submits a support request with a title, description, priority and category. Attachments can also be included.",
  },
  {
    title: "AI Analyzes Ticket",
    description:
      "Gemini AI analyzes the ticket and suggests a category, priority and summary. The customer can review and apply the suggestions.",
  },
  {
    title: "Admin Assigns Ticket",
    description:
      "Admin reviews the submitted ticket and assigns it to an active support agent.",
  },
  {
    title: "Agent Handles Ticket",
    description:
      "The agent reviews the ticket, responds to the customer, adds internal notes and updates ticket status. Gemini AI can also generate a reply draft for the agent to review.",
  },
  {
    title: "Ticket Resolution & Closure",
    description:
      "The agent marks the ticket as resolved. The customer can then close the resolved ticket.",
  },
];

const dashboardGroups = [
  {
    key: "admin",
    title: "Admin Dashboard",
    description:
      "Primary operational view for monitoring ticket volume, assignments, activity, and management workflows.",
    primary: true,
    screenshots: [
      {
        label: "Admin Dashboard",
        src: "/images/projects/supportflow-ai/admin-dashboard.PNG",
        alt: "SupportFlow AI admin dashboard",
      },
      {
        label: "Ticket Management",
        src: "/images/projects/supportflow-ai/admin-tickets.PNG",
        alt: "SupportFlow AI admin tickets view",
      },
      {
        label: "Ticket Details & Monitoring",
        src: "/images/projects/supportflow-ai/admin-ticket-details.PNG",
        alt: "SupportFlow AI admin ticket details view",
      },
      {
        label: "AI Insights",
        src: "/images/projects/supportflow-ai/admin-ai-insights.PNG",
        alt: "SupportFlow AI admin AI insights view",
      },
    ],
  },
  {
    key: "agent",
    title: "Agent Dashboard",
    description:
      "Workspace for assigned tickets, customer conversations, internal notes, and status updates.",
    screenshots: [
      {
        label: "Agent Dashboard",
        src: "/images/projects/supportflow-ai/agent-dashboard.PNG",
        alt: "SupportFlow AI agent dashboard",
      },
    ],
  },
  {
    key: "customer",
    title: "Customer Dashboard",
    description:
      "Customer-facing view for creating tickets, tracking progress, and responding in ticket conversations.",
    screenshots: [
      {
        label: "Customer Dashboard",
        src: "/images/projects/supportflow-ai/customer-dashboard.PNG",
        alt: "SupportFlow AI customer dashboard",
      },
    ],
  },
];

const aiCards = [
  {
    title: "AI Ticket Classification",
    icon: Bot,
    description:
      "When a customer writes a ticket, Gemini suggests a category, priority and summary from the title and description. The customer can review and apply them before submitting.",
    note: "Suggestions only. The system never assigns tickets or sends replies on its own.",
    screenshot: {
      label: "AI Ticket Classification & Priority Detection",
      src: "/images/projects/supportflow-ai/create-ticket-ai.PNG",
      alt: "SupportFlow AI create ticket with AI classification suggestions",
    },
  },
  {
    title: "AI Reply Draft Generation",
    icon: CheckCircle2,
    description:
      "In the agent's ticket workspace, Gemini can draft a reply from the ticket context. The draft goes into the composer, and the agent edits and sends it.",
    note: "No reply is ever sent by AI on its own.",
    screenshot: {
      label: "AI-Generated Reply Suggestions",
      src: "/images/projects/supportflow-ai/ai-reply-draft.PNG",
      alt: "SupportFlow AI agent reply draft generated with AI",
    },
  },
];

const techGroups = [
  {
    title: "Frontend",
    items: ["Next.js", "React", "JavaScript", "Tailwind CSS", "Zustand", "TanStack Query", "Axios", "Zod"],
  },
  {
    title: "Backend",
    items: ["Python", "FastAPI", "SQLAlchemy", "Alembic"],
  },
  { title: "Database", items: ["PostgreSQL"] },
  { title: "AI", items: ["Google Gemini AI"] },
  { title: "Automation Integration", items: ["n8n Webhooks"] },
  {
    title: "Authentication",
    items: ["JWT HttpOnly Cookies", "Role-Based Access Control"],
  },
];

function BackToProjects() {
  return (
    <Link
      href="/#projects"
      className="inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
    >
      <ArrowLeft className="h-4 w-4" aria-hidden="true" />
      Back to Projects
    </Link>
  );
}

function Timeline() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="relative mt-10">
      {/* Desktop horizontal */}
      <div className="hidden lg:block">
        <div
          aria-hidden="true"
          className="absolute left-[10%] right-[10%] top-6 h-px bg-accent/30"
        />
        <ol className="grid grid-cols-5 gap-6">
          {timelineSteps.map((step, index) => (
            <motion.li
              key={step.title}
              initial={reduceMotion ? false : { opacity: 0, y: 20 }}
              whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.45, delay: index * 0.08, ease: "easeOut" }}
              className="relative flex flex-col items-center text-center"
            >
              <span className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full border border-accent/45 bg-primary/20 text-sm font-bold text-accent shadow-[0_0_0_6px_#F8F7F9]">
                {index + 1}
              </span>
              <h3 className="mt-5 text-base font-semibold text-foreground">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-foreground">
                {step.description}
              </p>
            </motion.li>
          ))}
        </ol>
      </div>

      {/* Mobile / tablet vertical */}
      <ol className="relative space-y-6 lg:hidden">
        <div
          aria-hidden="true"
          className="absolute bottom-2 left-6 top-2 w-px bg-accent/30"
        />
        {timelineSteps.map((step, index) => (
          <motion.li
            key={step.title}
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.45, delay: index * 0.06, ease: "easeOut" }}
            className="relative flex gap-4 pl-1 sm:gap-5"
          >
            <span className="relative z-10 mt-0.5 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-accent/45 bg-primary/20 text-sm font-bold text-accent shadow-[0_0_0_6px_#F8F7F9]">
              {index + 1}
            </span>
            <div className="min-w-0 pt-1">
              <h3 className="text-base font-semibold text-foreground">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-foreground">
                {step.description}
              </p>
            </div>
          </motion.li>
        ))}
      </ol>
    </div>
  );
}

export default function SupportFlowDetail() {
  const reduceMotion = useReducedMotion();

  return (
    <article className="bg-hero-glow">
      <div className="container-page pb-24 pt-28 sm:pt-32">
        <div className="mx-auto max-w-6xl">
          <BackToProjects />

          <header className="mt-8 max-w-4xl">
            <span className="inline-flex rounded-full border border-line bg-background/60 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-accent">
              Case study
            </span>
            <h1 className="text-gradient mt-4 pb-1 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
              SupportFlow AI
            </h1>
            <p className="mt-3 text-lg font-medium text-accent sm:text-xl">
              Support ticketing with AI triage
            </p>
            <p className="mt-5 max-w-3xl text-base leading-relaxed text-foreground sm:text-lg">
              Customers submit tickets, admins assign them, and agents reply and close them. Gemini AI helps sort tickets and draft replies.
            </p>
            <div className="mt-7 flex flex-wrap gap-4">
              <DemoButton
                href={SUPPORTFLOW_MAIN_LINKEDIN_DEMO_URL_REPLACE_LATER}
                title="SupportFlow AI"
                label="Watch Demo"
              />
              <a
                href="https://lnkd.in/p/dg2yNzdZ"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-button border border-line px-6 py-3 text-sm font-medium text-foreground transition duration-200 hover:-translate-y-0.5 hover:border-accent/60 hover:text-accent"
              >
                <Workflow className="h-4 w-4" aria-hidden="true" />
                n8n Demo
              </a>
            </div>
          </header>

          <Reveal>
            <section aria-labelledby="overview-heading" className="mt-14">
              <SectionHeading
                id="overview-heading"
                label="Overview"
                title="How it works"
                description="SupportFlow AI is a ticketing system for support teams. Customers submit requests, admins assign them to agents, and agents reply until the ticket is closed. Each role has its own dashboard. Gemini AI helps with sorting and replies, and a webhook notifies n8n when a ticket is created."
              />
            </section>
          </Reveal>

          <section aria-labelledby="dashboards-heading" className="mt-16">
            <Reveal>
              <SectionHeading
                id="dashboards-heading"
                label="Dashboards"
                title="One for each role"
                description="Admins track tickets and assignments, agents work on their assigned tickets, and customers create tickets and follow the replies."
              />
            </Reveal>
            <div className="mt-8 space-y-8">
              {dashboardGroups.map((group) => (
                <div key={group.key} className="min-w-0">
                  <Reveal>
                    <div className="mb-4 max-w-3xl">
                      <p className="text-xs font-semibold uppercase tracking-widest text-accent">
                        {group.primary ? "Primary Dashboard" : "Supporting Dashboard"}
                      </p>
                      <h3 className="mt-2 text-lg font-semibold text-foreground">
                        {group.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-foreground">
                        {group.description}
                      </p>
                    </div>
                  </Reveal>
                  <div
                    className={`grid gap-6 ${
                      group.screenshots.length > 1 ? "md:grid-cols-2" : "md:max-w-3xl"
                    }`}
                  >
                    {group.screenshots.map((shot, index) => (
                      <SupportFlowScreenshotCard
                        key={shot.src}
                        src={shot.src}
                        alt={shot.alt}
                        label={shot.label}
                        delay={Math.min(index * 0.08, 0.24)}
                        className={group.primary ? "border-accent/35" : undefined}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section aria-labelledby="lifecycle-heading" className="mt-16">
            <Reveal>
              <SectionHeading
                id="lifecycle-heading"
                label="Ticket Lifecycle"
                title="From submission to closure"
                description="Five steps, with AI help when a ticket is created and when an agent writes a reply."
              />
            </Reveal>
            <Timeline />
          </section>

          <section aria-labelledby="ai-heading" className="mt-16">
            <Reveal>
              <SectionHeading
                id="ai-heading"
                label="Gemini AI"
                title="AI suggests, people decide"
                description="Gemini does two things: it suggests a category, priority and summary for a new ticket, and it drafts replies for agents. A person reviews both before anything is sent."
              />
            </Reveal>
            <div className="mt-8 grid gap-6 lg:grid-cols-2">
              {aiCards.map((card) => {
                const Icon = card.icon;
                return (
                  <div key={card.title} className="h-full">
                    <article className="card-surface card-hover flex h-full flex-col p-6">
                      <div className="flex items-center gap-3">
                        <span className="flex h-11 w-11 items-center justify-center rounded-button bg-primary/15 text-accent">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <h3 className="text-lg font-semibold text-foreground">
                          {card.title}
                        </h3>
                      </div>
                      <p className="mt-4 text-sm leading-relaxed text-foreground sm:text-base">
                        {card.description}
                      </p>
                      <div className="mt-5">
                        <SupportFlowScreenshotCard
                          src={card.screenshot.src}
                          alt={card.screenshot.alt}
                          label={card.screenshot.label}
                          delay={0.08}
                          className="bg-background/30"
                        />
                      </div>
                      <p className="mt-4 rounded-card border border-line bg-background/45 px-4 py-3 text-sm text-muted">
                        <span className="font-medium text-foreground">Note: </span>
                        {card.note}
                      </p>
                    </article>
                  </div>
                );
              })}
            </div>
          </section>

          <section aria-labelledby="n8n-heading" className="mt-16">
            <Reveal>
              <SectionHeading
                id="n8n-heading"
                label="n8n webhook"
                title="Triggered when a ticket is created"
                description="When a customer creates a ticket, the backend sends a signed webhook to n8n."
              />
            </Reveal>
            <div className="card-surface mt-8 grid gap-6 p-6 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:p-8">
              <div>
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-button bg-primary/15 text-accent">
                    <Workflow className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="text-lg font-semibold text-foreground">
                    Ticket Created Webhook
                  </h3>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-foreground sm:text-base">
                  When a customer creates a ticket, the backend can send a signed{" "}
                  <span className="font-medium text-foreground">ticket.created</span>{" "}
                  webhook to a configured n8n endpoint. The payload has the ticket, the customer and the number of attachments. A signature header lets n8n verify the request.
                </p>
                <ul className="mt-5 space-y-3 text-sm text-foreground">
                  <li className="flex gap-3">
                    <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    <span>Trigger: ticket creation.</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    <span>Delivery: signed webhook, can be switched on or off in the configuration.</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    <span>Scope: only this event is wired up. The n8n workflow itself is not part of this repository.</span>
                  </li>
                </ul>
                <div className="mt-6">
                  <a
                    href="https://lnkd.in/p/dB3Z4ZRw"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-button border border-line px-5 py-2.5 text-sm font-medium text-foreground transition duration-200 hover:-translate-y-0.5 hover:border-accent/60 hover:text-accent"
                  >
                    <Workflow className="h-4 w-4" aria-hidden="true" />
                    Watch n8n Demo
                  </a>
                </div>
              </div>
              <div className="min-w-0">
                <SupportFlowScreenshotCard
                  src="/images/projects/supportflow-ai/n8n-workflow.PNG"
                  alt="n8n ticket.created webhook workflow for SupportFlow AI"
                  label="Automated Ticket Webhook Workflow"
                  delay={0.08}
                  className="bg-background/30"
                />
              </div>
            </div>
          </section>

          <section aria-labelledby="stack-heading" className="mt-16">
            <Reveal>
              <SectionHeading
                id="stack-heading"
                label="Tech stack"
                title="What it is built with"
              />
            </Reveal>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {techGroups.map((group, index) => (
                <Reveal key={group.title} delay={Math.min(index * 0.05, 0.25)} className="h-full">
                  <div className="card-surface h-full p-5">
                    <div className="flex items-center gap-2">
                      <ShieldCheck className="h-4 w-4 text-accent" aria-hidden="true" />
                      <h3 className="text-sm font-semibold uppercase tracking-widest text-accent">
                        {group.title}
                      </h3>
                    </div>
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {group.items.map((item) => (
                        <li key={item}>
                          <TechnologyBadge>{item}</TechnologyBadge>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              ))}
            </div>
          </section>

          <div className="mt-14 border-t border-line pt-8">
            <BackToProjects />
          </div>
        </div>
      </div>
    </article>
  );
}
