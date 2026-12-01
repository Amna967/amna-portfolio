import {
  BrainCircuit,
  Layers,
  MonitorSmartphone,
  PlugZap,
  Server,
} from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import TechnologyBadge from "@/components/ui/TechnologyBadge";
import { cn } from "@/lib/utils";

const coreTechnologies = [
  "React.js",
  "Next.js",
  "JavaScript",
  "Python / FastAPI",
  "PostgreSQL",
  "MySQL",
  "Gemini AI",
  "n8n",
];

const serviceCards = [
  {
    id: "frontend",
    position: "top",
    title: "Frontend Development",
    description: "Responsive and modern web interfaces.",
    technologies: ["React.js", "Next.js", "JavaScript", "Tailwind CSS"],
    icon: MonitorSmartphone,
  },
  {
    id: "backend",
    position: "left",
    title: "Backend Development",
    description: "Building APIs and server-side functionality.",
    technologies: ["Python / FastAPI", "SQLAlchemy", "PostgreSQL", "MySQL"],
    icon: Server,
  },
  {
    id: "api",
    position: "right",
    title: "API Integration",
    description: "Connecting applications with external services.",
    technologies: ["REST APIs", "Axios", "JWT Authentication"],
    icon: PlugZap,
  },
  {
    id: "ai",
    position: "bottom",
    title: "AI Integration & Automation",
    description: "Adding AI capabilities and automating workflows.",
    technologies: ["Gemini AI", "n8n", "Webhooks"],
    icon: BrainCircuit,
  },
];

const positionClasses = {
  top: "lg:col-start-2 lg:row-start-1",
  left: "lg:col-start-1 lg:row-start-2",
  right: "lg:col-start-3 lg:row-start-2",
  bottom: "lg:col-start-2 lg:row-start-3",
};

function ServiceIcon({ icon: Icon, size = "md" }) {
  const isLarge = size === "lg";

  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-full border border-accent/25 bg-primary/12 text-accent shadow-[0_0_0_1px_rgba(96,165,250,0.1),0_0_24px_rgba(96,165,250,0.18)] transition-[box-shadow,border-color,background-color] duration-300 group-hover:border-accent/40 group-hover:shadow-[0_0_0_1px_rgba(96,165,250,0.16),0_0_34px_rgba(96,165,250,0.28)]",
        isLarge ? "h-14 w-14 sm:h-16 sm:w-16" : "h-12 w-12",
      )}
    >
      <Icon
        className={cn(isLarge ? "h-7 w-7 sm:h-8 sm:w-8" : "h-6 w-6")}
        aria-hidden="true"
        strokeWidth={1.8}
      />
    </span>
  );
}

function ServiceCard({ title, description, technologies, icon, center = false }) {
  return (
    <article
      className={cn(
        "card-surface group relative h-full overflow-hidden border-line/90",
        "transition-[transform,border-color,box-shadow] duration-300 ease-out [@media(hover:hover)]:hover:-translate-y-1 [@media(hover:hover)]:hover:border-accent/45 [@media(hover:hover)]:hover:shadow-glow",
        center &&
          "border-accent/25 bg-[linear-gradient(145deg,rgba(37,53,99,0.72),rgba(17,24,39,0.88))]",
        center ? "p-6 sm:p-7 lg:p-8" : "p-5 sm:p-6",
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/35 to-transparent"
      />
      <div className={cn("flex gap-4", center && "flex-col items-center text-center sm:gap-5")}>
        <ServiceIcon icon={icon} size={center ? "lg" : "md"} />
        <div className={cn("min-w-0", center && "w-full")}>
          <h3
            className={cn(
              "font-semibold tracking-tight text-[#F8FAFC]",
              center ? "text-xl sm:text-2xl" : "text-lg sm:text-xl",
            )}
          >
            {title}
          </h3>
          <p
            className={cn(
              "mt-2 leading-relaxed",
              center
                ? "mx-auto max-w-md text-sm sm:text-base"
                : "text-sm text-muted sm:text-[0.95rem]",
            )}
            style={center ? { color: "#E2E8F0" } : undefined}
          >
            {description}
          </p>
          <ul
            className={cn(
              "mt-4 flex flex-wrap gap-2",
              center ? "justify-center" : "",
            )}
            aria-label={`${title} technologies`}
          >
            {technologies.map((tech) => (
              <li key={tech}>
                <TechnologyBadge
                  className={cn(
                    "border-line/90",
                    center
                      ? "border-accent/20 bg-background/45 text-[#E2E8F0]"
                      : "bg-background/55 text-muted",
                  )}
                >
                  {tech}
                </TechnologyBadge>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  );
}

export default function ServicesSection() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="section-y bg-background"
    >
      <div className="container-page">
        <Reveal>
          <SectionHeading
            id="services-heading"
            label="What I can help you with"
            title="Turning Ideas Into Digital Solutions"
            description="From modern web experiences to intelligent automation, explore the solutions I can build with technology."
            align="center"
            className="max-w-3xl"
          />
        </Reveal>

        <div className="relative mt-12 sm:mt-14 lg:mt-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 hidden lg:block"
          >
            <div className="absolute left-1/2 top-[16.5%] h-[14%] w-px -translate-x-1/2 bg-gradient-to-b from-accent/10 via-accent/45 to-accent/10" />
            <div className="absolute left-1/2 bottom-[16.5%] h-[14%] w-px -translate-x-1/2 bg-gradient-to-b from-accent/10 via-accent/45 to-accent/10" />
            <div className="absolute top-1/2 left-[17%] h-px w-[13%] -translate-y-1/2 bg-gradient-to-r from-accent/10 via-accent/45 to-accent/10" />
            <div className="absolute top-1/2 right-[17%] h-px w-[13%] -translate-y-1/2 bg-gradient-to-r from-accent/10 via-accent/45 to-accent/10" />
            <div className="absolute left-1/2 top-1/2 h-28 w-28 -translate-x-1/2 -translate-y-1/2 rounded-full border border-accent/10 bg-accent/[0.03] blur-[1px]" />
          </div>

          <div className="grid gap-5 sm:gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.12fr)_minmax(0,1fr)] lg:grid-rows-[auto_auto_auto] lg:items-stretch lg:gap-7">
            <Reveal className="lg:col-start-2 lg:row-start-2" delay={0.08}>
              <ServiceCard
                center
                title="Core Technologies"
                description="Technologies I use to build digital solutions."
                technologies={coreTechnologies}
                icon={Layers}
              />
            </Reveal>

            {serviceCards.map((card, index) => (
              <Reveal
                key={card.id}
                delay={0.14 + index * 0.08}
                className={cn("h-full", positionClasses[card.position])}
              >
                <ServiceCard
                  title={card.title}
                  description={card.description}
                  technologies={card.technologies}
                  icon={card.icon}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
