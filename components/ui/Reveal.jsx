"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

// Extra room around the clip so shadows and glows are not cut off
const EDGE = "50px";

const fadeOffsets = {
  up: "translate-y-[75px] opacity-0",
  down: "-translate-y-[75px] opacity-0",
  left: "-translate-x-[56px] opacity-0",
  right: "translate-x-[56px] opacity-0",
  none: "opacity-0",
};

const wipeStyles = {
  left: {
    hidden: { clipPath: "inset(0 100% 0 0)", opacity: 0.001 },
    visible: { clipPath: "inset(0 0% 0 0)", opacity: 1 },
  },
  right: {
    hidden: { clipPath: "inset(0 0 0 100%)", opacity: 0.001 },
    visible: { clipPath: "inset(0 0 0 0%)", opacity: 1 },
  },
  up: {
    hidden: { clipPath: "inset(100% 0 0 0)", opacity: 0.001 },
    visible: { clipPath: "inset(0% 0 0 0)", opacity: 1 },
  },
  down: {
    hidden: { clipPath: "inset(0 0 100% 0)", opacity: 0.001 },
    visible: { clipPath: "inset(0 0 0% 0)", opacity: 1 },
  },
};

// Slides in from the screen edge (100vw is always fully off-screen) while wiping open
const edgeStyles = {
  left: {
    hidden: {
      transform: "translateX(-100vw)",
      clipPath: `inset(-${EDGE} calc(100% + ${EDGE}) -${EDGE} -${EDGE})`,
    },
    visible: {
      transform: "translateX(0)",
      clipPath: `inset(-${EDGE})`,
    },
  },
  right: {
    hidden: {
      transform: "translateX(100vw)",
      clipPath: `inset(-${EDGE} -${EDGE} -${EDGE} calc(100% + ${EDGE}))`,
    },
    visible: {
      transform: "translateX(0)",
      clipPath: `inset(-${EDGE})`,
    },
  },
};

// Scroll reveal played once. Uses IntersectionObserver + CSS transitions.
export default function Reveal({
  children,
  delay = 0,
  className,
  direction = "up",
  variant = "fade", // "fade" | "wipe" | "edge"
  curtain = false,
  animated = true,
}) {
  const normalizedDelay = Math.min(Math.max(delay, 0), 0.8);
  const ref = useRef(null);
  const [visible, setVisible] = useState(!animated);

  useEffect(() => {
    if (!animated) return;
    const element = ref.current;
    if (!element) return;

    if (typeof IntersectionObserver === "undefined") {
      const frame = requestAnimationFrame(() => setVisible(true));
      return () => cancelAnimationFrame(frame);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [animated]);

  const isAnimated = animated !== false;
  const isWipe = isAnimated && variant === "wipe";
  const isEdge = isAnimated && variant === "edge";
  const wipe = isWipe ? wipeStyles[direction] || wipeStyles.left : null;
  const edge = isEdge
    ? edgeStyles[direction === "right" ? "right" : "left"]
    : null;
  const hiddenFade = fadeOffsets[direction] || fadeOffsets.up;

  const releaseWillChange = (event) => {
    if (
      isAnimated &&
      (event.propertyName === "transform" ||
        event.propertyName === "clip-path" ||
        event.propertyName === "opacity")
    ) {
      event.currentTarget.style.willChange = "auto";
    }
  };

  const curtainElement =
    isAnimated && curtain ? (
      <span
        aria-hidden="true"
        style={{ transitionDelay: `${normalizedDelay}s` }}
        className={cn(
          "pointer-events-none absolute inset-x-0 -top-2 h-24 bg-gradient-to-b from-background/35 via-background/10 to-transparent transition-opacity duration-[1000ms] [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] motion-reduce:opacity-0 motion-reduce:transition-none",
          visible ? "opacity-0" : "opacity-100",
        )}
      />
    ) : null;

  // Wipe and edge: the OUTER wrapper is observed (it never moves or gets clipped),
  // the INNER div carries the animation.
  if (isWipe || isEdge) {
    const state = isEdge
      ? visible
        ? edge.visible
        : edge.hidden
      : visible
        ? wipe.visible
        : wipe.hidden;

    return (
      <div ref={ref} className={cn("relative", className)}>
        <div
          style={{
            transitionDelay: `${normalizedDelay}s`,
            willChange: isEdge ? "transform, clip-path" : "opacity, clip-path",
            ...state,
          }}
          onTransitionEnd={releaseWillChange}
          className={cn(
            "relative h-full",
            isEdge
              ? "transition-[transform,clip-path] duration-[1200ms] [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
              : "transition-[opacity,clip-path] duration-[1000ms] [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] motion-reduce:opacity-100 motion-reduce:transition-none",
          )}
        >
          {children}
          {curtainElement}
        </div>
      </div>
    );
  }

  return (
    <div
      ref={ref}
      style={{
        transitionDelay: isAnimated ? `${normalizedDelay}s` : undefined,
        willChange: isAnimated ? "transform, opacity" : undefined,
      }}
      onTransitionEnd={releaseWillChange}
      className={cn(
        "relative",
        isAnimated
          ? "transition-[opacity,transform] duration-[1100ms] [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] motion-reduce:translate-x-0 motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none"
          : "opacity-100",
        isAnimated &&
          (visible ? "translate-x-0 translate-y-0 opacity-100" : hiddenFade),
        className,
      )}
    >
      {children}
      {curtainElement}
    </div>
  );
}
