import { Check } from "lucide-react";
import TechnologyBadge from "@/components/ui/TechnologyBadge";
import ScreenshotPlaceholder from "@/components/ui/ScreenshotPlaceholder";
import DemoButton from "@/components/ui/DemoButton";
import GitHubButton from "@/components/ui/GitHubButton";

// Reusable card for every non-featured project.
// To add a GitHub project, just add an entry to data/projects.js.
export default function ProjectCard({ project }) {
  const {
    id,
    title,
    tagline,
    overview,
    technologies = [],
    features = [],
    screenshots = [],
    screenshotLabel = "Screenshot",
    demoUrl,
    githubUrl,
  } = project;

  return (
    <article
      aria-labelledby={`${id}-title`}
      className="card-surface card-hover flex h-full flex-col p-6"
    >
      <ScreenshotPlaceholder
        screenshots={screenshots}
        count={2}
        max={2}
        compact
        label={screenshotLabel}
      />

      <h3
        id={`${id}-title`}
        className="mt-6 text-xl font-semibold text-foreground"
      >
        {title}
      </h3>
      {tagline && (
        <p className="mt-1 text-sm font-medium text-accent">{tagline}</p>
      )}
      {overview && (
        <p className="mt-3 leading-relaxed text-muted">{overview}</p>
      )}

      {features.length > 0 && (
        <ul className="mt-4 space-y-2">
          {features.slice(0, 4).map((feature) => (
            <li
              key={feature}
              className="flex items-start gap-2 text-sm text-muted"
            >
              <Check
                className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                aria-hidden="true"
              />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      )}

      {technologies.length > 0 && (
        <ul className="mt-5 flex flex-wrap gap-2">
          {technologies.map((tech) => (
            <li key={tech}>
              <TechnologyBadge>{tech}</TechnologyBadge>
            </li>
          ))}
        </ul>
      )}

      <div className="mt-auto flex flex-wrap gap-3 pt-6">
        <DemoButton href={demoUrl} title={title} size="sm" />
        <GitHubButton href={githubUrl} title={title} size="sm" />
      </div>
    </article>
  );
}
