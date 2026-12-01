import Link from "next/link";
import { cn } from "@/lib/utils";

const sizes = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3 text-sm",
};

export default function SecondaryButton({
  href,
  children,
  icon: Icon,
  size = "md",
  external = false,
  className,
  ...props
}) {
  const classes = cn(
    "inline-flex cursor-pointer items-center justify-center gap-2 rounded-button border border-line bg-transparent font-semibold text-foreground transition duration-200 hover:-translate-y-0.5 hover:border-accent/60 hover:text-accent",
    sizes[size],
    className,
  );

  const content = (
    <>
      {children}
      {Icon && <Icon className="h-4 w-4" aria-hidden="true" />}
    </>
  );

  if (href) {
    const Component = href.startsWith("/") && !props.download ? Link : "a";
    return (
      <Component
        href={href}
        className={classes}
        {...(external && { target: "_blank", rel: "noopener noreferrer" })}
        {...props}
      >
        {content}
      </Component>
    );
  }

  return (
    <button type="button" className={classes} {...props}>
      {content}
    </button>
  );
}
