"use client";

import { Briefcase, CalendarDays, Check } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { experience } from "@/data/experience";
import SectionHeading from "@/components/ui/SectionHeading";
import TechnologyBadge from "@/components/ui/TechnologyBadge";
import Reveal from "@/components/ui/Reveal";
import CertificatePreview from "@/components/ui/CertificatePreview";

export default function ExperienceSection() {
  const reduceMotion = useReducedMotion() ?? false;

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="section-y overflow-x-clip bg-section"
    >
      <div className="container-page">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
          <Reveal animated={false}>
            <SectionHeading
              id="experience-heading"
              label="Experience"
              title="Professional experience"
              // description="Gaining practical experience, strengthening my skills, and turning knowledge into real-world development experience."
            />
          </Reveal>

          <ol className="relative space-y-8 before:absolute before:bottom-8 before:left-0 before:top-8 before:w-px before:bg-line">
            {experience.map((item, index) => (
              <li key={item.id} className="relative pl-8 sm:pl-10">
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-8 h-3 w-3 -translate-x-1/2 rounded-full bg-accent ring-4 ring-section"
                />

                <article className="card-surface p-6 sm:p-8">
                  <h3 className="text-xl font-semibold text-foreground sm:text-2xl">
                    {item.role}
                  </h3>

                  {(item.company || item.period) && (
                    <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted">
                      {item.company ? (
                        <span className="inline-flex items-center gap-2 font-medium text-accent">
                          <Briefcase className="h-4 w-4" aria-hidden="true" />
                          {item.company}
                        </span>
                      ) : null}
                      {item.period ? (
                        <span className="inline-flex items-center gap-2">
                          <CalendarDays
                            className="h-4 w-4"
                            aria-hidden="true"
                          />
                          {item.period}
                        </span>
                      ) : null}
                    </div>
                  )}

                  {item.summary ? (
                    <p className="mt-4 leading-relaxed text-muted">
                      {item.summary}
                    </p>
                  ) : null}

                  {item.highlights && item.highlights.length > 0 ? (
                    <ul className="mt-5 space-y-3">
                      {item.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="flex items-start gap-3 text-muted"
                        >
                          <Check
                            className="mt-0.5 h-5 w-5 shrink-0 text-accent"
                            aria-hidden="true"
                          />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}

                  {item.technologies && item.technologies.length > 0 ? (
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {item.technologies.map((tech) => (
                        <li key={tech}>
                          <TechnologyBadge>{tech}</TechnologyBadge>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </article>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] xl:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] xl:items-start">
          {experience[0]?.certificate ? (
            <Reveal variant="edge" direction="left" className="h-full">
              <CertificatePreview
                src={experience[0].certificate.src}
                alt={experience[0].certificate.alt}
                label={experience[0].certificate.label}
                revealDirection="left"
                animated={false}
              />
            </Reveal>
          ) : null}
          <Reveal
            variant="edge"
            direction="right"
            delay={0.15}
            className="h-full"
          >
            <article className="card-surface h-full p-6 sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-widest text-accent">
                Internship Focus
              </p>
              <h3 className="mt-3 text-xl font-semibold text-foreground sm:text-2xl">
                Frontend Development &amp; API Integration
              </h3>
              <p className="mt-4 leading-relaxed text-muted">
                Contributed to frontend development tasks and API integration
                work, building practical experience through real-world
                implementation and collaboration.
              </p>
              <ul className="mt-5 space-y-3 text-muted">
                <li className="flex items-start gap-3">
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                    aria-hidden="true"
                  />
                  <span>
                    Worked on frontend interface development and implementation.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                    aria-hidden="true"
                  />
                  <span>
                    Gained hands-on experience integrating APIs into application
                    workflows.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                    aria-hidden="true"
                  />
                  <span>
                    Strengthened practical development skills through real-world
                    project experience.
                  </span>
                </li>
              </ul>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
