"use client";

import { useState } from "react";
import { ZoomIn } from "lucide-react";
import { useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import ImageLightbox from "@/components/ui/ImageLightbox";
import Reveal from "@/components/ui/Reveal";

const degreeImages = [
  {
    key: "closed",
    src: "/images/degree-closed.jpg",
    alt: "Closed degree cover",
    label: "Degree Cover",
  },
  {
    key: "open",
    src: "/images/degree-open.png",
    alt: "Open degree certificate",
    label: "Open Degree",
  },
  {
    key: "personal",
    src: "/images/my-degree.png",
    alt: "Amna holding her degree",
    label: "Degree Moment",
  },
];

function ImageButton({
  image,
  onClick,
  className,
  imageClassName,
  priority = false,
}) {
  const reduceMotion = useReducedMotion() ?? false;
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "group relative block w-full overflow-hidden rounded-card border border-line bg-background/50 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent",
        className,
      )}
      aria-label={`Open full preview: ${image.label}`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={image.src}
        alt={image.alt}
        loading={priority ? "eager" : "lazy"}
        className={cn(
          "block h-full w-full object-contain",
          !reduceMotion &&
            "transition-transform duration-500 ease-out group-hover:scale-[1.015]",
          imageClassName,
        )}
      />
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-0 flex items-end justify-end bg-gradient-to-t from-background/35 via-transparent to-transparent p-3 opacity-0",
          !reduceMotion &&
            "transition-opacity duration-300 group-hover:opacity-100",
          "group-focus-visible:opacity-100",
        )}
      >
        <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-background/80 px-2.5 py-1 text-[11px] font-medium text-[#F8FAFC] backdrop-blur-sm">
          <ZoomIn className="h-3.5 w-3.5 text-accent" />
          Preview
        </span>
      </div>
    </button>
  );
}

export default function DegreeGallery({ animated = true }) {
  const [activeImage, setActiveImage] = useState(null);

  return (
    <>
      {/* No overflow-hidden here, so the images can travel in from the screen edges */}
      <article className="card-surface p-5 sm:p-6">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-accent">
              Degree Gallery
            </p>
            <h3 className="mt-2 text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
              Bachelor&apos;s Degree in Computer Science
            </h3>
          </div>
        </div>

        <div className="mt-6 grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-stretch">
          {/* Big image: slides in from the LEFT edge */}
          <Reveal
            variant="edge"
            direction="left"
            animated={animated}
            className="h-full"
          >
            <div className="card-surface h-full p-3">
              <ImageButton
                image={degreeImages[2]}
                onClick={() => setActiveImage(degreeImages[2])}
                className="aspect-[4/5] max-h-[300px] bg-background/30 sm:max-h-[320px] lg:h-full lg:max-h-none"
                imageClassName="p-2"
                priority
              />
            </div>
          </Reveal>

          {/* Closed and Open degree: slide in from the RIGHT edge */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            {[degreeImages[0], degreeImages[1]].map((image, index) => (
              <Reveal
                key={image.key}
                variant="edge"
                direction="right"
                delay={index * 0.15}
                animated={animated}
                className="h-full"
              >
                <div className="card-surface h-full p-3">
                  <ImageButton
                    image={image}
                    onClick={() => setActiveImage(image)}
                    className="aspect-[4/5] max-h-[300px] bg-background/30 sm:max-h-[320px]"
                    imageClassName="p-2"
                  />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </article>

      <ImageLightbox
        open={!!activeImage}
        onClose={() => setActiveImage(null)}
        src={activeImage?.src}
        alt={activeImage?.alt}
        label={activeImage?.label}
      />
    </>
  );
}
