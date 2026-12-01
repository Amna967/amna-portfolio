import { Mail } from "lucide-react";
import { siteConfig } from "@/data/site";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/icons";
import { cn } from "@/lib/utils";

// Reads links from data/site.js. Items with an empty URL are hidden.
export default function SocialLinks({ showEmail = false, className }) {
  const items = [
    {
      label: "GitHub profile",
      href: siteConfig.socials.github,
      icon: GitHubIcon,
      external: true,
    },
    {
      label: "LinkedIn profile",
      href: siteConfig.socials.linkedin,
      icon: LinkedInIcon,
      external: true,
    },
    showEmail &&
      siteConfig.email && {
        label: "Send an email",
        href: `mailto:${siteConfig.email}`,
        icon: Mail,
        external: false,
      },
  ].filter((item) => item && item.href);

  return (
    <ul className={cn("flex items-center gap-3", className)}>
      {items.map(({ label, href, icon: Icon, external }) => (
        <li key={label}>
          <a
            href={href}
            aria-label={label}
            className="flex h-11 w-11 items-center justify-center rounded-button border border-line text-muted transition duration-200 hover:-translate-y-0.5 hover:border-accent/60 hover:text-accent"
            {...(external && { target: "_blank", rel: "noopener noreferrer" })}
          >
            <Icon className="h-5 w-5" aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  );
}
