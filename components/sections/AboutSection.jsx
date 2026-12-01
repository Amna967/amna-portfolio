import { Briefcase, GraduationCap, MapPin, Target, User } from "lucide-react";
import { siteConfig } from "@/data/site";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";
import Image from "next/image";

const atAGlanceItems = [
  {
    icon: GraduationCap,
    label: "Education",
    value: "Virtual University of Pakistan",
    detail: "2021–2025",
  },
  {
    icon: Briefcase,
    label: "Internship",
    value: "Frontend Development & API Integration Intern",
    detail: "August–October 2026",
  },
  {
    icon: Target,
    label: "Career Focus",
    value: "Full-Stack Developer / AI Automation Developer",
  },
  {
    icon: MapPin,
    label: "Work Preference",
    value: "Remote or On-site",
  },
];

const strengths = [
  "Problem-solving",
  "Learning New Technologies",
  "Building Practical Applications",
];

export default function AboutSection() {
  const { paragraphs } = siteConfig.about;

  return (
    <section id="about" aria-labelledby="about-heading" className="section-y">
      <div className="container-page">
        <div className="grid gap-10 md:grid-cols-2 md:items-center md:gap-12 lg:gap-16">
          {/* Text: right side on desktop, above the photo on mobile */}
          <div>
            <Reveal variant="wipe" direction="left">
              <SectionHeading
                id="about-heading"
                label="About Me"
                title="Building intelligent digital experiences with purpose."
                titleClassName="text-[1.75rem] sm:text-[2rem] lg:text-[2.5rem] lg:leading-tight"
              />
            </Reveal>

            <div className="mt-8 space-y-5 text-[0.9375rem] leading-relaxed sm:text-base">
              {paragraphs.map((paragraph, index) => (
                <Reveal
                  key={paragraph}
                  variant="wipe"
                  direction="left"
                  delay={0.15 + index * 0.15}
                  className="max-w-prose"
                >
                  <p className="text-muted">{paragraph}</p>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Photo: left side on desktop, below the text on mobile */}
          <Reveal
            variant="wipe"
            direction="left"
            className="mx-auto w-full max-w-[320px] sm:max-w-[360px] md:order-first md:mx-0 md:justify-self-start"
          >
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-feature border border-line shadow-soft">
              <Image
                src="/images/profile.png"
                alt="Amna's profile photo"
                fill
                priority
                sizes="(max-width: 640px) 320px, 360px"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>

        <div className="mt-14 sm:mt-16">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-widest text-accent">
              At a Glance
            </p>
          </Reveal>

          <ul className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {atAGlanceItems.map((item, index) => {
              const Icon = item.icon;
              return (
                <li key={item.label}>
                  <Reveal
                    delay={Math.min(index * 0.16, 0.64)}
                    className="h-full"
                  >
                    <div
                      className={cn(
                        "card-surface h-full p-5",
                        "transition duration-300 ease-out",
                        "[@media(hover:hover)]:hover:-translate-y-1 [@media(hover:hover)]:hover:border-accent/50 [@media(hover:hover)]:hover:shadow-glow",
                      )}
                    >
                      <span className="flex h-10 w-10 items-center justify-center rounded-button bg-primary/15 text-accent transition-colors duration-300">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <p className="mt-4 text-xs font-semibold uppercase tracking-widest text-accent">
                        {item.label}
                      </p>
                      <p
                        className="mt-1 text-sm font-semibold leading-snug sm:text-base"
                        style={{ color: "#F8FAFC" }}
                      >
                        {item.value}
                      </p>
                      {item.detail && (
                        <p className="mt-1 text-sm text-muted">{item.detail}</p>
                      )}
                    </div>
                  </Reveal>
                </li>
              );
            })}
          </ul>

          <div className="mt-8 flex flex-wrap gap-3">
            {strengths.map((strength, index) => (
              <Reveal key={strength} delay={0.16 + index * 0.16}>
                <span className="inline-flex items-center rounded-full border border-line bg-base/40 px-4 py-2 text-sm font-medium text-muted">
                  {strength}
                </span>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
