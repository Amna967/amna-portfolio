"use client";

import { useState } from "react";
import { ExternalLink, FileText, GraduationCap, ZoomIn } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import ImageLightbox from "@/components/ui/ImageLightbox";

export default function CredentialCard({ credential, delay = 0 }) {
  const reduceMotion = useReducedMotion() ?? false;
  const [open, setOpen] = useState(false);
  const isPdf = credential.type === "pdf";
  const Icon = credential.category === "University Recommendation" ? GraduationCap : FileText;
  const hasPrivacyNote = Boolean(credential.privacyNote);

  return (
    <>
      <motion.article
        initial={reduceMotion ? false : { opacity: 0, y: 30 }}
        whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8, delay, ease: "easeOut" }}
        className="card-surface group flex h-full flex-col p-4 sm:p-5 transition-[border-color,box-shadow] duration-300 hover:border-accent/45 hover:shadow-glow"
      >
        <div className="flex items-start justify-between gap-4">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-button border border-accent/25 bg-primary/15 text-accent">
            <Icon className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="rounded-full border border-line bg-background/50 px-2.5 py-1 text-[11px] font-medium uppercase tracking-wider text-muted">
            {isPdf ? "PDF" : "Image"}
          </span>
        </div>

        <p className="mt-4 text-xs font-semibold uppercase tracking-widest text-accent">
          {credential.category}
        </p>
        <h4 className="mt-2 text-sm font-semibold leading-snug text-foreground sm:text-base">
          {credential.title}
        </h4>

        {hasPrivacyNote ? (
          <div className="mt-4 flex min-h-[6rem] items-center rounded-card border border-dashed border-accent/25 bg-background/30 px-4 py-4">
            <p className="text-sm leading-relaxed text-muted">
              {credential.privacyNote}
            </p>
          </div>
        ) : credential.src && !isPdf ? (
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="mt-4 block overflow-hidden rounded-card border border-line bg-background/50 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            aria-label={`Open full preview: ${credential.title}`}
          >
            <div className="relative">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={credential.src}
                alt={credential.alt || credential.title}
                loading="lazy"
                className={cn(
                  "block h-36 w-full object-contain bg-background/30 p-2 sm:h-40",
                  !reduceMotion && "transition-transform duration-500 ease-out group-hover:scale-[1.02]",
                )}
              />
              <div
                aria-hidden="true"
                className={cn(
                  "pointer-events-none absolute inset-0 flex items-end justify-end bg-gradient-to-t from-background/30 via-transparent to-transparent p-3 opacity-0",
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
        ) : (
          <div className="mt-4 flex min-h-[6rem] items-center rounded-card border border-dashed border-accent/25 bg-background/30 px-4 py-4">
            <p className="text-sm leading-relaxed text-muted">
              Original document available for secure viewing in a new tab.
            </p>
          </div>
        )}

        <div className="mt-auto pt-5">
          {hasPrivacyNote ? null : isPdf ? (
            <a
              href={credential.src}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold text-accent transition-colors hover:text-[#93c5fd] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
              aria-label={`View PDF: ${credential.title} (opens in a new tab)`}
            >
              View PDF
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          ) : (
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="inline-flex items-center gap-2 text-sm font-semibold text-accent transition-colors hover:text-[#93c5fd] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              View Certificate
              <ZoomIn className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </motion.article>

      {!isPdf && !hasPrivacyNote ? (
        <ImageLightbox
          open={open}
          onClose={() => setOpen(false)}
          src={credential.src}
          alt={credential.alt || credential.title}
          label={credential.title}
        />
      ) : null}
    </>
  );
}
