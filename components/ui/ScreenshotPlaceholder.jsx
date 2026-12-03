import Image from "next/image";
import { Image as ImageIcon } from "lucide-react";
import { cn } from "@/lib/utils";

// Shows real screenshots when the `screenshots` array has items,
// otherwise shows clean placeholder boxes.
//   screenshots: [{ src: "/images/projects/<folder>/file.png", alt: "..." }]
//   count:       how many placeholders to show when there are no screenshots
//   max:         maximum number of items to display
//   compact:     fixed 2-column thumbnails (used inside small cards)
export default function ScreenshotPlaceholder({
  screenshots = [],
  count = 3,
  max = 6,
  compact = false,
  label = "Screenshot",
  className,
  itemClassName,
  frameClassName,
  imageClassName,
  placeholderText,
}) {
  const hasImages = screenshots.length > 0;
  const items = hasImages
    ? screenshots.slice(0, max)
    : Array.from({ length: count }, (_, index) => ({ placeholder: index }));

  const hasSingleColumn = /\bgrid-cols-1\b/.test(className);

  return (
    <ul
      className={cn(
        "grid gap-4",
        compact ? "grid-cols-2 gap-3" : !hasSingleColumn && "sm:grid-cols-2",
        className,
      )}
    >
      {items.map((item, index) => {
        // In the large layout, an odd first item spans the full width
        const spansFullWidth =
          !compact && items.length % 2 === 1 && index === 0;

        return (
          <li
            key={item.src ?? `placeholder-${index}`}
            className={cn(spansFullWidth && "sm:col-span-2", itemClassName)}
          >
            <div
              className={cn(
                "relative aspect-video overflow-hidden rounded-card border bg-background/60",
                item.src
                  ? "border-line"
                  : "border-dashed border-accent/35 bg-[linear-gradient(145deg,rgb(23_37_84/0.35),rgb(17_24_39/0.75))]",
                frameClassName,
              )}
            >
              {item.src ? (
                <>
                  {/* Spacer: purane browsers (aspect-ratio na samajhne wale) ke liye 16:9 height */}
                  <div aria-hidden="true" style={{ paddingTop: "56.25%" }} />
                  <Image
                    src={item.src}
                    alt={item.alt ?? `${label} ${index + 1}`}
                    fill
                    sizes="(min-width: 1024px) 560px, (min-width: 640px) 50vw, 100vw"
                    className={cn("object-cover", imageClassName)}
                  />
                </>
              ) : (
                <div
                  role="img"
                  aria-label={`${label} placeholder`}
                  className="flex h-full flex-col items-center justify-center gap-3 px-4 text-center"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-full border border-accent/25 bg-primary/10 text-accent/80">
                    <ImageIcon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="max-w-[28rem] break-words text-[11px] font-semibold uppercase tracking-[0.18em] text-accent/90 sm:text-xs">
                    {label}
                  </span>
                  <span className="text-xs text-[#94A3B8]">
                    {placeholderText || "Screenshot coming soon"}
                  </span>
                </div>
              )}
            </div>
          </li>
        );
      })}
    </ul>
  );
}
