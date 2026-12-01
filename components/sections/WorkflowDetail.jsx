"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import DemoButton from "@/components/ui/DemoButton";
import GitHubButton from "@/components/ui/GitHubButton";
import SupportFlowScreenshotCard from "@/components/ui/SupportFlowScreenshotCard";
import Reveal from "@/components/ui/Reveal";
import { normalizeSteps, normalizeTools } from "@/lib/workflows";
import { cn } from "@/lib/utils";

function BackLink() {
  return (
    <Link
      href="/#projects"
      className="inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-accent"
    >
      <ArrowLeft className="h-4 w-4" aria-hidden="true" />
      Back to Projects
    </Link>
  );
}

function DetailSection({ id, title, children, reveal = true }) {
  const content = (
    <section aria-labelledby={`${id}-heading`} className="mt-12">
      <h2
        id={`${id}-heading`}
        className="text-xl font-bold tracking-tight text-foreground sm:text-2xl"
      >
        {title}
      </h2>
      <div className="mt-4">{children}</div>
    </section>
  );

  return reveal ? <Reveal>{content}</Reveal> : content;
}

export default function WorkflowDetail({ workflow }) {
  const {
    slug,
    title,
    summary,
    overview,
    problem,
    screenshots = [],
    demoUrl,
    githubUrl,
  } = workflow;

  const steps = normalizeSteps(workflow.steps);
  const tools = normalizeTools(workflow.tools);
  const reduceMotion = useReducedMotion() ?? false;

  return (
    <article className="bg-hero-glow">
      <div className="container-page pb-24 pt-28 sm:pt-32">
        <div className="mx-auto max-w-4xl">
          <BackLink />

          <header className="mt-8">
            <span className="inline-flex rounded-full border border-line bg-background/60 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-accent">
              n8n Workflow
            </span>
            <h1 className="text-gradient mt-4 pb-1 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
              {title}
            </h1>
            {summary && (
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
                {summary}
              </p>
            )}
            <div className="mt-6 flex flex-wrap gap-4">
              <DemoButton href={demoUrl} title={title} label="View on LinkedIn" />
              <GitHubButton href={githubUrl} title={title} label="View on GitHub" />
            </div>
          </header>

          {overview && (
            <DetailSection id={`${slug}-overview`} title="Overview">
              <p className="text-base leading-relaxed text-muted sm:text-lg">
                {overview}
              </p>
            </DetailSection>
          )}

          {problem && (
            <DetailSection id={`${slug}-problem`} title="Problem It Solves">
              <p className="text-base leading-relaxed text-muted sm:text-lg">
                {problem}
              </p>
            </DetailSection>
          )}

          {steps.length > 0 && (
            <DetailSection id={`${slug}-steps`} title="How It Works" reveal={false}>
              <ol className="space-y-4">
                {steps.map((step, index) => (
                  <motion.li
                    key={`${slug}-step-${index}`}
                    initial={reduceMotion ? false : { opacity: 0, y: 35 }}
                    whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.8, delay: index * 0.12, ease: "easeOut" }}
                    className="card-surface flex gap-4 p-5"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/15 text-sm font-bold text-accent">
                      {index + 1}
                    </span>
                    <div className="min-w-0">
                      {step.title && (
                        <h3 className="font-semibold text-foreground">
                          {step.title}
                        </h3>
                      )}
                      {step.description && (
                        <p
                          className={cn(
                            "leading-relaxed text-muted",
                            step.title && "mt-1",
                          )}
                        >
                          {step.description}
                        </p>
                      )}
                    </div>
                  </motion.li>
                ))}
              </ol>
            </DetailSection>
          )}

          {tools.length > 0 && (
            <DetailSection id={`${slug}-tools`} title="Tools & Integrations">
              <ul className="grid gap-4 sm:grid-cols-2">
                {tools.map((tool) => (
                  <li key={tool.name} className="card-surface p-4">
                    <p className="font-semibold text-foreground">{tool.name}</p>
                    {tool.description && (
                      <p className="mt-1 text-sm leading-relaxed text-muted">
                        {tool.description}
                      </p>
                    )}
                  </li>
                ))}
              </ul>
            </DetailSection>
          )}

          {screenshots.length > 0 && (
            <DetailSection
              id={`${slug}-screenshots`}
              title="Workflow Screenshots"
              reveal={false}
            >
              <div
                className={cn(
                  "grid gap-6",
                  screenshots.length > 1 && "md:grid-cols-2",
                )}
              >
                {screenshots.map((shot, index) => (
                  <SupportFlowScreenshotCard
                    key={shot.src ?? `${slug}-screenshot-${index}`}
                    src={shot.src}
                    alt={shot.alt ?? `${title} screenshot ${index + 1}`}
                    label={shot.alt ?? `Workflow screenshot ${index + 1}`}
                    delay={Math.min(index * 0.08, 0.24)}
                  />
                ))}
              </div>
            </DetailSection>
          )}

          <div className="mt-14 border-t border-line pt-8">
            <BackLink />
          </div>
        </div>
      </div>
    </article>
  );
}
