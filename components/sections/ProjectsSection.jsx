import { projects } from "@/data/projects";
import { getWorkflows } from "@/lib/workflows";
import SectionHeading from "@/components/ui/SectionHeading";
import FeaturedProject from "@/components/ui/FeaturedProject";
import ProjectCard from "@/components/ui/ProjectCard";
import WorkflowCard from "@/components/ui/WorkflowCard";
import Reveal from "@/components/ui/Reveal";

const isDev = process.env.NODE_ENV === "development";
const featuredProjects = projects.filter((project) => project.featured);
const otherProjects = projects.filter((project) => !project.featured);

export default function ProjectsSection() {
  const workflows = getWorkflows();

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="section-y"
    >
      <div className="container-page">
        <Reveal>
          <SectionHeading
            id="projects-heading"
            label="Projects"
            title="Featured work"
            description="Full-stack and automation projects I have built."
          />
        </Reveal>

        <div className="mt-12 space-y-8">
          {featuredProjects.map((project) => (
            <FeaturedProject key={project.id} project={project} />
          ))}
        </div>

        {/* n8n workflows: appears only when data/workflows.js has entries */}
        {workflows.length > 0 ? (
          <div className="mt-16">
            <Reveal>
              <h3 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                n8n Automation Workflows
              </h3>
              <p className="mt-2 max-w-2xl text-muted">
                Three n8n workflows I built, each with a write-up and a GitHub repo.
              </p>
            </Reveal>

            <ul className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {workflows.map((workflow, index) => (
                <li key={workflow.slug}>
                  <Reveal
                    delay={Math.min(index * 0.16, 0.64)}
                    className="h-full"
                  >
                    <WorkflowCard workflow={workflow} />
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        ) : (
          isDev && (
            <p className="mt-16 rounded-card border border-dashed border-line px-4 py-3 text-sm text-muted">
              Dev hint (hidden in production): no n8n workflows added yet. Add
              up to 5 in data/workflows.js.
            </p>
          )
        )}

        {/* Additional GitHub projects (add them in data/projects.js) */}
        {otherProjects.length > 0 && (
          <ul className="mt-16 grid gap-8 md:grid-cols-2">
            {otherProjects.map((project, index) => (
              <li key={project.id}>
                <Reveal delay={Math.min(index * 0.16, 0.64)} className="h-full">
                  <ProjectCard project={project} />
                </Reveal>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
