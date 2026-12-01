"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import AmnaLogo from "@/components/brand/AmnaLogo";
import { siteConfig } from "@/data/site";
import SocialLinks from "@/components/ui/SocialLinks";

// Extra room around the clip so the keyboard focus ring is not cut off
const PAD = "8px";

export default function Footer() {
  const year = new Date().getFullYear();
  const brandRef = useRef(null);
  const [visible, setVisible] = useState(false);

  // Play the wipe + flash once, when the logo area scrolls into view
  useEffect(() => {
    const element = brandRef.current;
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
      { threshold: 0.1 },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <footer className="border-t border-line bg-background">
      <div className="container-page py-12">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          {/* The outer div is observed (never clipped); the inner div wipes in */}
          <div ref={brandRef}>
            <div
              style={{
                clipPath: visible
                  ? `inset(-${PAD})`
                  : `inset(-${PAD} calc(100% + ${PAD}) -${PAD} -${PAD})`,
              }}
              className="relative inline-block transition-[clip-path] duration-[1800ms] [transition-timing-function:cubic-bezier(0.65,0,0.35,1)] motion-reduce:transition-none"
            >
            
            
              <Link
                href="/#home"
                aria-label={`${siteConfig.name} - back to top`}
                className="inline-flex"
              >
                <AmnaLogo
                  className="gap-4 sm:gap-5"
                  markClassName="h-20 w-20 sm:h-28 sm:w-28"
                  wordmarkClassName="text-5xl! sm:text-7xl!"
                />
              </Link>
              {/* Flash: a light streak that sweeps across once, after the wipe finishes */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 overflow-hidden rounded-lg"
              >
                <span
                  style={{
                    transform: visible
                      ? "translateX(400%) skewX(-12deg)"
                      : "translateX(-150%) skewX(-12deg)",
                    transitionDelay: "1s",
                  }}
                  className="absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/35 to-transparent transition-transform duration-[1200ms] ease-in-out motion-reduce:transition-none"
                />
              </span>
            </div>

            <p className="mt-2 text-sm text-muted">{siteConfig.title}</p>
          </div>

          <SocialLinks showEmail />
        </div>

        <p className="mt-10 border-t border-line pt-6 text-sm text-muted">
          © {year} {siteConfig.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
