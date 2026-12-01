"use client";

import { CalendarDays, GraduationCap, School } from "lucide-react";
import { education } from "@/data/education";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import DegreeGallery from "@/components/ui/DegreeGallery";

export default function EducationSection() {
  const item = education[0];

  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="section-y overflow-x-clip"
    >
      <div className="container-page">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
          <Reveal animated={false}>
            <SectionHeading
              id="education-heading"
              label="Education"
              title="Academic background"
              description="The foundation behind my work in software development."
            />
          </Reveal>

          <Reveal animated={false}>
            <article className="card-surface flex gap-5 p-6 sm:p-8">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-button bg-primary/15 text-accent">
                <GraduationCap className="h-6 w-6" aria-hidden="true" />
              </span>

              <div className="min-w-0">
                <h3 className="text-xl font-semibold text-foreground sm:text-2xl">
                  {item.degree}
                </h3>

                <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted">
                  <span className="inline-flex items-center gap-2 font-medium text-accent">
                    <School className="h-4 w-4" aria-hidden="true" />
                    {item.institution}
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <CalendarDays className="h-4 w-4" aria-hidden="true" />
                    {item.period}
                  </span>
                </div>

                <p className="mt-4 leading-relaxed text-muted">
                  {item.details}
                </p>
              </div>
            </article>
          </Reveal>
        </div>

        <div className="mt-14">
          <DegreeGallery />
        </div>
      </div>
    </section>
  );
}
