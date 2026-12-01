import SecondaryButton from "@/components/ui/SecondaryButton";
import { GitHubIcon } from "@/components/ui/icons";
import { cn } from "@/lib/utils";

function isPlaceholderUrl(href) {
  return typeof href === "string" && href.includes("_REPLACE_LATER");
}

function isUsableUrl(href) {
  if (!href || isPlaceholderUrl(href)) return false;
  return /^(https?:\/\/|\/|mailto:)/.test(href);
}

// Opens a real repository link in a new tab. Missing/placeholder URLs are
// hidden in production and shown as inactive reminders in development.
export default function GitHubButton({
  href,
  title,
  label = "GitHub",
  size = "md",
  className,
}) {
  if (!isUsableUrl(href)) {
    if (process.env.NODE_ENV !== "development" && !isPlaceholderUrl(href)) return null;
    return (
      <span
        aria-disabled="true"
        className={cn(
          "inline-flex items-center justify-center gap-2 rounded-button border border-dashed border-line text-sm text-[#94A3B8] opacity-80",
          size === "sm" ? "px-4 py-2" : "px-6 py-3",
          className,
        )}
      >
        <GitHubIcon className="h-4 w-4" aria-hidden="true" />
        {isPlaceholderUrl(href) ? "GitHub (coming soon)" : "GitHub link not set"}
      </span>
    );
  }

  return (
    <SecondaryButton
      href={href}
      external={!href.startsWith("/")}
      icon={GitHubIcon}
      size={size}
      className={className}
      aria-label={
        title ? `${label} repository: ${title} (opens in a new tab)` : undefined
      }
    >
      {label}
    </SecondaryButton>
  );
}
