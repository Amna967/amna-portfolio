import { ArrowRight } from "lucide-react";
import TechnologyBadge from "@/components/ui/TechnologyBadge";
import ScreenshotPlaceholder from "@/components/ui/ScreenshotPlaceholder";
import DemoButton from "@/components/ui/DemoButton";
import GitHubButton from "@/components/ui/GitHubButton";
import SecondaryButton from "@/components/ui/SecondaryButton";
import { getToolNames } from "@/lib/workflows";

const MAX_BADGES = 4;

// Clean summary card. Full details live on /projects/<slug>.
export default function WorkflowCard({ workflow }) {
  const { slug, title, summary, screenshots = [], demoUrl, githubUrl } = workflow;
  const tools = getToolNames(workflow);
  const visibleTools = tools.slice(0, MAX_BADGES);
  const hiddenCount = tools.length - visibleTools.length;

  return (
    <article
      aria-labelledby={`${slug}-title`}
      className="card-surface card-hover flex h-full flex-col p-5"
    >
      <ScreenshotPlaceholder
        screenshots={screenshots}
        count={1}
        max={1}
        label="Workflow screenshot"
      />

      <p className="mt-5 text-xs font-semibold uppercase tracking-widest text-accent">
        n8n Workflow
      </p>
      <h4
        id={`${slug}-title`}
        className="mt-1 text-lg font-semibold text-foreground"
      >
        {title}
      </h4>
      {summary && (
        <p className="mt-2 text-sm leading-relaxed text-muted">{summary}</p>
      )}

      {visibleTools.length > 0 && (
        <ul className="mt-4 flex flex-wrap gap-2">
          {visibleTools.map((tool) => (
            <li key={tool}>
              <TechnologyBadge>{tool}</TechnologyBadge>
            </li>
          ))}
          {hiddenCount > 0 && (
            <li>
              <TechnologyBadge>+{hiddenCount} more</TechnologyBadge>
            </li>
          )}
        </ul>
      )}

      <div className="mt-auto flex flex-wrap gap-3 pt-6">
        <SecondaryButton
          href={`/projects/${slug}`}
          icon={ArrowRight}
          size="sm"
          aria-label={`View details: ${title}`}
        >
          View Details
        </SecondaryButton>
        <DemoButton href={demoUrl} title={title} label="View on LinkedIn" size="sm" />
        <GitHubButton href={githubUrl} title={title} label="View on GitHub" size="sm" />
      </div>
    </article>
  );
}
