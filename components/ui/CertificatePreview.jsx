"use client";

import { useState } from "react";
import { ZoomIn } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import ImageLightbox from "@/components/ui/ImageLightbox";

export default function CertificatePreview({
  src,
  alt,
  label,
  className,
  revealDirection = "left",
  animated = true,
}) {
  const reduceMotion = useReducedMotion() ?? false;
  const [open, setOpen] = useState(false);
  const clipHidden =
    revealDirection === "right" ? "inset(0 0 0 100%)" : "inset(0 100% 0 0)";
  const isAnimated = animated && !reduceMotion;

  return (
    <>
      <motion.div
        initial={isAnimated ? { opacity: 0.001, clipPath: clipHidden, rotateX: 8 } : false}
        whileInView={
          isAnimated ? { opacity: 1, clipPath: "inset(0 0 0 0)", rotateX: 0 } : undefined
        }
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformPerspective: 1200 }}
        className={cn(
          "card-surface mx-auto w-full max-w-md p-4 sm:p-5",
          isAnimated && "motion-reduce:[clip-path:inset(0_0_0_0)] motion-reduce:opacity-100",
          className,
        )}
      >
        <p className="text-xs font-semibold uppercase tracking-widest text-accent">
          {label}
        </p>
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="group mt-4 block w-full overflow-hidden rounded-card border border-line bg-background/50 text-left transition duration-300 hover:border-accent/45 hover:shadow-glow focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          aria-label={`Open full preview: ${label}`}
        >
          <div className="relative">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={src}
              alt={alt}
              loading="lazy"
              className={cn(
                "mx-auto block h-auto max-h-[340px] w-full max-w-full object-contain sm:max-h-[380px]",
                !reduceMotion && "transition-transform duration-500 ease-out group-hover:scale-[1.02]",
              )}
            />
            <div
              aria-hidden="true"
              className={cn(
                "pointer-events-none absolute inset-0 flex items-end justify-end bg-gradient-to-t from-background/35 via-transparent to-transparent p-3 opacity-0",
                !reduceMotion && "transition-opacity duration-300 group-hover:opacity-100",
                "group-focus-visible:opacity-100",
              )}
            >
              <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-background/80 px-2.5 py-1 text-[11px] font-medium text-[#F8FAFC] backdrop-blur-sm">
                <ZoomIn className="h-3.5 w-3.5 text-accent" />
                Preview
              </span>
            </div>
          </div>
        </button>
      </motion.div>

      <ImageLightbox open={open} onClose={() => setOpen(false)} src={src} alt={alt} label={label} />
    </>
  );
}
