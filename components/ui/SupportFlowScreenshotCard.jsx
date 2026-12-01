"use client";

import { useEffect, useState } from "react";
import { X, ZoomIn } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

export default function SupportFlowScreenshotCard({
  src,
  alt,
  label,
  className,
  delay = 0,
}) {
  const reduceMotion = useReducedMotion() ?? false;
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return undefined;

    const onKeyDown = (event) => {
      if (event.key === "Escape") setOpen(false);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <>
      <motion.article
        initial={reduceMotion ? false : { opacity: 0, y: 80 }}
        whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 1, delay, ease: "easeOut" }}
        className={cn(
          "card-surface card-hover flex h-full flex-col p-4 sm:p-5",
          className,
        )}
      >
        <p className="text-xs font-semibold uppercase tracking-widest text-accent">
          {label}
        </p>
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="group mt-4 block w-full overflow-hidden rounded-card border border-line bg-background/60 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          aria-label={`Open full preview: ${label}`}
        >
          <div className="relative">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={src}
              alt={alt}
              loading="lazy"
              className={cn(
                "block h-auto w-full max-w-full",
                !reduceMotion &&
                  "transition-transform duration-500 ease-out group-hover:scale-[1.01]",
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
      </motion.article>

      {open ? (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-background/85 p-4 backdrop-blur-sm sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={label}
          onClick={() => setOpen(false)}
        >
          <div
            className="relative max-h-full max-w-full"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="absolute -top-3 -right-3 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface text-[#F8FAFC] shadow-soft transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:-top-4 sm:-right-4"
              aria-label="Close preview"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
            <p className="mb-3 pr-10 text-sm font-semibold text-[#F8FAFC] sm:text-base">
              {label}
            </p>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={src}
              alt={alt}
              className="max-h-[calc(90vh-3rem)] w-auto max-w-[92vw] rounded-card border border-line bg-background/40 object-contain shadow-card"
            />
          </div>
        </div>
      ) : null}
    </>
  );
}
