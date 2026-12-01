"use client";

import { motion, MotionConfig } from "framer-motion";
import {
  ArrowRight,
  Mail,
  Monitor,
  Server,
  Sparkles,
  Workflow,
} from "lucide-react";
import { siteConfig } from "@/data/site";
import { skillCategories } from "@/data/skills";
import { fadeUp, staggerContainer } from "@/lib/animations";
import PrimaryButton from "@/components/ui/PrimaryButton";
import SecondaryButton from "@/components/ui/SecondaryButton";
import SocialLinks from "@/components/ui/SocialLinks";

// The side card is built from data/skills.js, so it never shows invented info
const highlightIcons = {
  Frontend: Monitor,
  Backend: Server,
  "AI & Automation": Workflow,
};

const highlights = skillCategories.filter(
  (category) => highlightIcons[category.title],
);

export default function HeroSection() {
  return (
    <MotionConfig reducedMotion="user">
      <section
        id="home"
        aria-labelledby="hero-heading"
        className="bg-hero-glow relative overflow-hidden"
      >
        {/* Faint grid, fading out toward the bottom */}
        <div
          aria-hidden="true"
          className="bg-grid-faint pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]"
        />

        <div className="container-page relative grid min-h-svh items-center gap-12 pb-20 pt-32 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          {/* Left: main message */}
          <div className="relative">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-x-6 -inset-y-8 sm:-inset-x-10"
            >
              {[
                { left: "8%", top: "12%", size: 3, delay: 0, duration: 4.8 },
                { left: "22%", top: "28%", size: 2, delay: 1.1, duration: 5.4 },
                { left: "36%", top: "8%", size: 2, delay: 0.6, duration: 4.4 },
                { left: "48%", top: "22%", size: 3, delay: 1.8, duration: 5.8 },
                { left: "62%", top: "14%", size: 2, delay: 0.3, duration: 4.9 },
                { left: "74%", top: "30%", size: 2, delay: 1.4, duration: 5.2 },
                { left: "16%", top: "58%", size: 2, delay: 2.1, duration: 5.6 },
                { left: "34%", top: "66%", size: 3, delay: 0.9, duration: 5.1 },
                { left: "56%", top: "60%", size: 2, delay: 1.7, duration: 4.7 },
                { left: "70%", top: "72%", size: 2, delay: 0.5, duration: 5.5 },
                { left: "84%", top: "54%", size: 3, delay: 1.2, duration: 5.9 },
                { left: "44%", top: "78%", size: 2, delay: 2.3, duration: 4.6 },
              ].map((star, i) => (
                <motion.span
                  key={i}
                  className="absolute rounded-full bg-white/80 shadow-[0_0_10px_rgba(96,165,250,0.35)] motion-reduce:animate-none"
                  style={{
                    left: star.left,
                    top: star.top,
                    width: star.size,
                    height: star.size,
                  }}
                  animate={{ opacity: [0.15, 0.55, 0.15], scale: [0.85, 1.35, 0.85] }}
                  transition={{
                    duration: star.duration,
                    delay: star.delay,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
              ))}
            </div>

            <motion.div
              initial={{ clipPath: "inset(0 100% 0 0)", opacity: 0.001 }}
              animate={{ clipPath: "inset(0 0% 0 0)", opacity: 1 }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
              className="motion-reduce:[clip-path:inset(0_0_0_0)] motion-reduce:opacity-100"
            >
              <motion.div
                variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1, delayChildren: 0.12 } } }}
                initial="hidden"
                animate="visible"
              >
                <motion.p
                  variants={fadeUp}
                  className="inline-flex items-center gap-2 rounded-full border border-line bg-section/70 px-4 py-1.5 text-xs font-medium text-accent sm:text-sm"
                >
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                  {siteConfig.hero.subtitle}
                </motion.p>

                <motion.h1
                  id="hero-heading"
                  variants={fadeUp}
                  className="text-gradient mt-6 pb-1 text-4xl font-extrabold leading-[1.15] tracking-tight sm:text-5xl lg:text-6xl xl:text-7xl"
                >
                  {siteConfig.hero.heading}
                </motion.h1>

                <motion.p
                  variants={fadeUp}
                  className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg"
                >
                  {siteConfig.hero.intro}
                </motion.p>

                <motion.div
                  variants={fadeUp}
                  className="mt-8 flex flex-wrap items-center gap-4"
                >
                  <PrimaryButton href="#projects" icon={ArrowRight}>
                    View Projects
                  </PrimaryButton>
                  <SecondaryButton href="#contact" icon={Mail}>
                    Contact Me
                  </SecondaryButton>
                </motion.div>

                <motion.div variants={fadeUp} className="mt-8">
                  <SocialLinks />
                </motion.div>
              </motion.div>
            </motion.div>
          </div>

          {/* Right: focus areas card (no profile photo needed) */}
          <motion.aside
            aria-label="Technology focus"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
            className="card-surface rounded-feature p-6 sm:p-8"
          >
            <p className="text-xs font-semibold uppercase tracking-widest text-accent">
              What I work with
            </p>

            <ul className="mt-6 space-y-6">
              {highlights.map((category) => {
                const Icon = highlightIcons[category.title];
                return (
                  <li key={category.title} className="flex gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-button bg-primary/15 text-accent">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h2 className="text-base font-semibold text-foreground">
                        {category.title}
                      </h2>
                      <ul className="mt-2 flex flex-wrap gap-2">
                        {category.skills.slice(0, 3).map((skill) => (
                          <li
                            key={skill}
                            className="rounded-full border border-line bg-background/60 px-3 py-1 text-xs text-muted"
                          >
                            {skill}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </li>
                );
              })}
            </ul>
          </motion.aside>
        </div>
      </section>
    </MotionConfig>
  );
}
