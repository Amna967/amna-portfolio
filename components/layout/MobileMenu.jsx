"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";

export default function MobileMenu({
  isOpen,
  onClose,
  links,
  activeId,
  contactHref,
}) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (event) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          id="mobile-menu"
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.2 }}
          className="mx-auto mt-2 w-full max-w-6xl px-1 sm:px-0 lg:hidden"
        >
          <nav
            aria-label="Mobile navigation"
            className="rounded-3xl border border-line/80 bg-section/90 p-3 shadow-[0_12px_36px_rgb(2_6_23/0.24)] backdrop-blur-xl"
          >
            <div className="flex flex-col gap-1">
              {links.map((link) => {
                const isActive = activeId === link.id;
                return (
                  <a
                    key={link.id}
                    href={link.href}
                    onClick={onClose}
                    aria-current={isActive ? "true" : undefined}
                    className={cn(
                      "rounded-2xl px-4 py-3 text-sm font-medium transition-[color,background-color,border-color] duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
                      isActive
                        ? "bg-primary/12 text-foreground"
                        : "text-muted hover:bg-white/[0.03] hover:text-foreground/90",
                    )}
                  >
                    {link.label}
                  </a>
                );
              })}
            </div>

            <a
              href="https://wa.me/923251588150"
              target="_blank"
              rel="noopener noreferrer"
              onClick={onClose}
              className="mt-3 flex items-center justify-center gap-2 rounded-2xl border border-accent/35 bg-primary/15 px-4 py-3 text-sm font-medium text-foreground transition-[color,border-color,background-color,box-shadow] duration-200 hover:border-accent/55 hover:bg-primary/20 hover:shadow-[0_4px_18px_rgb(96_165_250/0.1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <span>Contact Me</span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4 w-4"
                aria-hidden="true"
              >
                <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
              </svg>
            </a>
          </nav>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
