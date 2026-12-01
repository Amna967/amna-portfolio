import { Play } from "lucide-react";
import PrimaryButton from "@/components/ui/PrimaryButton";
import { cn } from "@/lib/utils";

function isPlaceholderUrl(href) {
  return typeof href === "string" && href.includes("_REPLACE_LATER");
}

function isUsableUrl(href) {
  if (!href || isPlaceholderUrl(href)) return false;
  return /^(https?:\/\/|\/|mailto:)/.test(href);
}

// Opens a real demo link in a new tab. Placeholder or missing URLs are kept
// safely inactive (no "#" fake navigation).
export default function DemoButton({
  href,
  title,
  label = "Watch Demo",
  size = "md",
  className,
}) {
  if (!isUsableUrl(href)) {
    const text = isPlaceholderUrl(href) ? "Demo link coming soon" : "Demo link not set";
    if (process.env.NODE_ENV !== "development" && !isPlaceholderUrl(href)) return null;
    return (
      <span
        aria-disabled="true"
        title={isPlaceholderUrl(href) ? "Add the real demo URL in data/projects.js" : undefined}
        className={cn(
          "inline-flex cursor-not-allowed items-center justify-center gap-2 rounded-button border border-dashed border-line text-sm text-[#94A3B8] opacity-80",
          size === "sm" ? "px-4 py-2" : "px-6 py-3",
          className,
        )}
      >
        <Play className="h-4 w-4" aria-hidden="true" />
        {isPlaceholderUrl(href) ? "Watch Demo (coming soon)" : text}
      </span>
    );
  }

  return (
    <PrimaryButton
      href={href}
      external={!href.startsWith("/")}
      icon={Play}
      size={size}
      className={className}
      aria-label={title ? `${label}: ${title} (opens in a new tab)` : undefined}
    >
      {label}
    </PrimaryButton>
  );
}
