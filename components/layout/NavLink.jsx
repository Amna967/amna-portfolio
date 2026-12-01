"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

export default function NavLink({ href, label, isActive, onClick }) {
  const [hoverDir, setHoverDir] = useState(null); // "left" | "right" | null

  function handleMouseEnter(event) {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const rect = event.currentTarget.getBoundingClientRect();
    setHoverDir(event.clientX < rect.left + rect.width / 2 ? "left" : "right");
  }

  function handleMouseLeave() {
    setHoverDir(null);
  }

  const fromLeft = hoverDir === "left";
  const fromRight = hoverDir === "right";
  const hovered = fromLeft || fromRight;

  // Left entry: text moves upward; replacement enters from below.
  // Right entry: text moves downward; replacement enters from above.
  return (
    <a
      href={href}
      onClick={onClick}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      aria-current={isActive ? "true" : undefined}
      className={cn(
        "group relative rounded-full border border-transparent bg-transparent px-3.5 py-2 text-sm font-medium transition-[color,border-color,background-color,box-shadow] duration-500 ease-in-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
        isActive ? "text-foreground" : "text-muted",
        "hover:border-accent/35 hover:bg-primary/15 hover:text-foreground/90 hover:shadow-[0_4px_18px_rgb(96_165_250/0.12)]",
      )}
    >
      <span className="relative block overflow-hidden" aria-hidden="true">
        <span
          className="block transition-transform duration-500 ease-in-out motion-reduce:!translate-y-0 motion-reduce:transition-none"
          style={{
            transform: fromLeft
              ? "translateY(-100%)"
              : fromRight
                ? "translateY(100%)"
                : "translateY(0%)",
          }}
        >
          {label}
        </span>
        <span
          className="absolute inset-0 block transition-[transform,opacity] duration-500 ease-in-out motion-reduce:hidden"
          style={{
            transform: hovered
              ? "translateY(0%)"
              : fromLeft
                ? "translateY(100%)"
                : fromRight
                  ? "translateY(-100%)"
                  : "translateY(100%)",
            opacity: hovered ? 1 : 0,
          }}
        >
          {label}
        </span>
      </span>
      <span className="sr-only">{label}</span>
      <span
        aria-hidden="true"
        className={cn(
          "absolute inset-x-4 bottom-1 h-px origin-center scale-x-0 bg-accent/55 transition-transform duration-500 ease-in-out motion-reduce:transition-none",
          isActive && "scale-x-100",
          "group-hover:scale-x-100 group-focus-visible:scale-x-100",
        )}
      />
    </a>
  );
}
