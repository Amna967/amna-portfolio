"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Check } from "lucide-react";
import TechnologyBadge from "@/components/ui/TechnologyBadge";
import ScreenshotPlaceholder from "@/components/ui/ScreenshotPlaceholder";
import DemoButton from "@/components/ui/DemoButton";
import GitHubButton from "@/components/ui/GitHubButton";
import SecondaryButton from "@/components/ui/SecondaryButton";

// Large, balanced featured layout for SupportFlow AI
export default function FeaturedProject({ project }) {
  const reduceMotion = useReducedMotion();
  const {
    id,
    title,
    subtitle,
    tagline,
    badge,
    shortDescription,
    overview,
    technologies = [],
    features = [],
    screenshots = [],
    screenshotLabel = "Screenshot",
    previewLabel = "Admin Dashboard Preview",
    previewBadge = "Primary view",
    detailsPath,
    demoUrl,
    githubUrl,
  } = project;

  const description = shortDescription || overview;
  const hasVisual = screenshots.length > 0;

  return (
    <article
      aria-labelledby={`${id}-title`}
      className="card-surface rounded-feature! overflow-hidden p-6 sm:p-8 lg:p-10"
    >
      <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-10">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 80 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          {badge ? (
            <span className="inline-flex rounded-full border border-line bg-background/60 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-accent">
              {badge}
            </span>
          ) : null}

          <h3
            id={`${id}-title`}
            className="mt-4 text-2xl font-bold tracking-tight text-foreground sm:text-3xl lg:text-4xl"
          >
            {title}
          </h3>
          {(subtitle || tagline) && (
            <p className="mt-2 text-base font-medium text-accent sm:text-lg">
              {subtitle || tagline}
            </p>
          )}

          {description && (
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
              {description}
            </p>
          )}

          {features.length > 0 && (
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {features.map((feature) => (
                <li key={feature} className="flex items-start gap-3 text-sm text-muted sm:text-base">
                  <Check
                    className="mt-0.5 h-5 w-5 shrink-0 text-accent"
                    aria-hidden="true"
                  />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          )}

          {technologies.length > 0 && (
            <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologies">
              {technologies.map((tech) => (
                <li key={tech}>
                  <TechnologyBadge>{tech}</TechnologyBadge>
                </li>
              ))}
            </ul>
          )}

          <div className="mt-8 flex flex-wrap gap-4">
            {detailsPath && (
              <SecondaryButton href={detailsPath} size="md">
                View Details
              </SecondaryButton>
            )}
            <DemoButton href={demoUrl} title={title} />
            <GitHubButton href={githubUrl} title={title} />
          </div>
        </motion.div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 80 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1, delay: 0.08, ease: "easeOut" }}
          className="min-w-0"
        >
          <div className="group rounded-card border border-line/80 bg-background/40 p-3 shadow-soft sm:p-4">
            <div className="mb-3 flex items-center justify-between gap-3 px-1">
              <p className="text-xs font-semibold uppercase tracking-widest text-accent">
                {previewLabel}
              </p>
              <span className="rounded-full border border-line bg-section/70 px-2.5 py-1 text-[11px] text-muted">
                {previewBadge}
              </span>
            </div>
            <ScreenshotPlaceholder
              screenshots={screenshots}
              count={1}
              max={1}
              label={screenshotLabel}
              className="grid-cols-1 sm:grid-cols-1"
              itemClassName="min-w-0"
              imageClassName={
                hasVisual
                  ? "transition-transform duration-500 ease-out motion-reduce:transform-none group-hover:scale-[1.015]"
                  : undefined
              }
            />
          </div>
        </motion.div>
      </div>
    </article>
  );
}
