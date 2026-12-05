import { cn } from "@/lib/utils";

// Small pill used for technologies and skills across the site
export default function TechnologyBadge({ children, className }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-line bg-background/60 px-3 py-1.5 text-xs font-medium text-foreground sm:text-sm",
        className,
      )}
    >
      {children}
    </span>
  );
}
