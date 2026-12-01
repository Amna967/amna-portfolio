import TechnologyBadge from "@/components/ui/TechnologyBadge";
import { cn } from "@/lib/utils";

export default function SkillCard({ title, skills, icon: Icon, className }) {
  return (
    <div className={cn("card-surface card-hover h-full p-6", className)}>
      <div className="flex items-center gap-3">
        {Icon && (
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-button bg-primary/15 text-accent">
            <Icon className="h-5 w-5" aria-hidden="true" />
          </span>
        )}
        <h3 className="text-lg font-semibold text-foreground">{title}</h3>
      </div>

      <ul className="mt-5 flex flex-wrap gap-2">
        {skills.map((skill) => (
          <li key={skill}>
            <TechnologyBadge>{skill}</TechnologyBadge>
          </li>
        ))}
      </ul>
    </div>
  );
}
