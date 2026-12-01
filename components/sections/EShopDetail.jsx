"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ExternalLink,
  Filter,
  Layers,
  ShoppingCart,
  Store,
} from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import SupportFlowScreenshotCard from "@/components/ui/SupportFlowScreenshotCard";
import TechnologyBadge from "@/components/ui/TechnologyBadge";
import DemoButton from "@/components/ui/DemoButton";
import GitHubButton from "@/components/ui/GitHubButton";
import { GitHubIcon } from "@/components/ui/icons";

const demoUrl = "https://e-shop-psi-two.vercel.app/";
const githubUrl = "https://github.com/Amna967/E-Shop";

const screenshots = [
  {
    label: "Homepage",
    src: "/images/projects/eshop/eshop-home.PNG",
    alt: "E-Commerce Store homepage screenshot",
    description:
      "The homepage introduces the storefront with a clean landing experience, setting the visual tone for browsing products and navigating the shop.",
  },
  {
    label: "Products Listing",
    src: "/images/projects/eshop/eshop-products.PNG",
    alt: "E-Commerce Store products listing screenshot",
    description:
      "The products page displays live catalog data from the DummyJSON REST API, giving users a clear browsing experience with filtering controls for product discovery.",
  },
  {
    label: "Product Details",
    src: "/images/projects/eshop/eshop-product-details.PNG",
    alt: "E-Commerce Store product details screenshot",
    description:
      "Each product detail view presents key information such as pricing, description, and purchase actions, helping users evaluate an item before adding it to the cart.",
  },
  {
    label: "Shopping Cart",
    src: "/images/projects/eshop/eshop-cart.PNG",
    alt: "E-Commerce Store shopping cart screenshot",
    description:
      "The cart page brings selected products together in one place, allowing users to review items and manage quantities as part of the shopping flow.",
  },
];

const features = [
  {
    title: "Product Browsing",
    description:
      "Browse a live storefront catalog powered by DummyJSON, with product cards that make it easy to scan items and move into details.",
    icon: Store,
  },
  {
    title: "Category Filtering",
    description:
      "Filter the product listing by category to narrow results quickly and create a more focused shopping experience.",
    icon: Filter,
  },
  {
    title: "Product Details",
    description:
      "Open dedicated product pages to view pricing, descriptions, and item-specific information before making a cart decision.",
    icon: Layers,
  },
  {
    title: "Shopping Cart",
    description:
      "Add products to the cart and manage selected items through a dedicated cart flow designed for clear purchase review.",
    icon: ShoppingCart,
  },
  {
    title: "REST API Integration",
    description:
      "Fetch and render dynamic product data through DummyJSON REST API requests, keeping the storefront content data-driven.",
    icon: ExternalLink,
  },
];

const technologies = ["React.js", "JavaScript", "Vite", "REST API", "DummyJSON"];

const overviewCards = [
  {
    title: "Purpose",
    description:
      "E-Commerce Store was built as a modern storefront experience where users can browse products, inspect details, and manage items in a cart through a clean, responsive interface.",
  },
  {
    title: "Implementation",
    description:
      "The application uses React.js with Vite for a fast frontend foundation, while DummyJSON provides REST API data for dynamic product listings and detail views.",
  },
  {
    title: "User Flow",
    description:
      "From homepage discovery to product filtering, detail review, and cart management, the interface is structured around a practical shopping journey.",
  },
];

function BackToProjects() {
  return (
    <Link
      href="/#projects"
      className="inline-flex items-center gap-2 text-sm font-medium text-[#94A3B8] transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
    >
      <ArrowLeft className="h-4 w-4" aria-hidden="true" />
      Back to Projects
    </Link>
  );
}

export default function EShopDetail() {
  const reduceMotion = useReducedMotion() ?? false;

  const heroContainer = {
    hidden: {},
    visible: {
      transition: { staggerChildren: reduceMotion ? 0 : 0.12 },
    },
  };

  const heroItem = {
    hidden: reduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: reduceMotion ? 0 : 0.8, ease: "easeOut" },
    },
  };

  return (
    <article className="bg-hero-glow">
      <div className="container-page pb-24 pt-28 sm:pt-32">
        <div className="mx-auto max-w-6xl">
          <BackToProjects />

          <motion.header
            variants={heroContainer}
            initial="hidden"
            animate="visible"
            className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:items-center"
          >
            <div className="max-w-3xl">
              <motion.span
                variants={heroItem}
                className="inline-flex rounded-full border border-line bg-background/60 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-accent"
              >
                Featured Project Case Study
              </motion.span>
              <motion.h1
                variants={heroItem}
                className="text-gradient mt-4 pb-1 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-5xl"
              >
                E-Commerce Store
              </motion.h1>
              <motion.p
                variants={heroItem}
                className="mt-3 text-lg font-medium text-accent sm:text-xl"
              >
                React E-Commerce Web Application
              </motion.p>
              <motion.p
                variants={heroItem}
                className="mt-5 max-w-2xl text-base leading-relaxed text-[#CBD5E1] sm:text-lg"
              >
                A responsive storefront built with React.js and Vite, integrating
                DummyJSON REST API data to deliver product browsing, category
                filtering, product details, and cart management in a polished
                shopping experience.
              </motion.p>
              <motion.ul
                variants={heroItem}
                className="mt-6 flex flex-wrap gap-2"
                aria-label="Technologies"
              >
                {technologies.map((tech) => (
                  <li key={tech}>
                    <TechnologyBadge>{tech}</TechnologyBadge>
                  </li>
                ))}
              </motion.ul>
              <motion.div variants={heroItem} className="mt-7 flex flex-wrap gap-4">
                <DemoButton href={demoUrl} title="E-Commerce Store" label="Live Demo" />
                <GitHubButton href={githubUrl} title="E-Commerce Store" />
              </motion.div>
            </div>

            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 40, scale: 0.97 }}
              animate={reduceMotion ? undefined : { opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: reduceMotion ? 0 : 0.9, delay: 0.15, ease: "easeOut" }}
              className="min-w-0"
            >
              <div className="rounded-feature border border-line/80 bg-background/40 p-3 shadow-soft sm:p-4">
                <div className="mb-3 flex items-center justify-between gap-3 px-1">
                  <p className="text-xs font-semibold uppercase tracking-widest text-accent">
                    Homepage Preview
                  </p>
                  <span className="rounded-full border border-line bg-section/70 px-2.5 py-1 text-[11px] text-[#94A3B8]">
                    Live storefront
                  </span>
                </div>
                <SupportFlowScreenshotCard
                  src="/images/projects/eshop/eshop-home.PNG"
                  alt="E-Commerce Store homepage preview"
                  label="E-Commerce Store Homepage"
                  delay={0}
                  className="bg-background/30"
                />
              </div>
            </motion.div>
          </motion.header>

          <section aria-labelledby="overview-heading" className="mt-16">
            <Reveal>
              <SectionHeading
                id="overview-heading"
                label="Project Overview"
                title="A practical storefront experience"
                description="E-Commerce Store focuses on the core flow of online shopping: discovering products, exploring details, and managing a cart. The project combines a React.js frontend, Vite tooling, and DummyJSON REST API data to deliver a responsive and dynamic e-commerce interface."
              />
            </Reveal>
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {overviewCards.map((card, index) => (
                <Reveal key={card.title} delay={Math.min(index * 0.12, 0.24)} className="h-full">
                  <article className="card-surface card-hover h-full p-6">
                    <p className="text-xs font-semibold uppercase tracking-widest text-accent">
                      {card.title}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
                      {card.description}
                    </p>
                  </article>
                </Reveal>
              ))}
            </div>
          </section>

          <section aria-labelledby="screenshots-heading" className="mt-16">
            <Reveal>
              <SectionHeading
                id="screenshots-heading"
                label="Screenshot Showcase"
                title="Key screens across the shopping flow"
                description="Each screen highlights a confirmed part of the E-Commerce Store experience, from landing and browsing to product evaluation and cart review."
              />
            </Reveal>
            <div className="mt-10 space-y-10">
              {screenshots.map((shot, index) => {
                const reverse = index % 2 === 1;
                return (
                  <div
                    key={shot.src}
                    className="grid items-center gap-6 lg:grid-cols-2 lg:gap-8"
                  >
                    <Reveal
                      delay={0.05}
                      className={reverse ? "lg:order-2" : undefined}
                    >
                      <div className="max-w-xl">
                        <p className="text-xs font-semibold uppercase tracking-widest text-accent">
                          Screen {index + 1}
                        </p>
                        <h3 className="mt-2 text-2xl font-semibold tracking-tight text-[#F8FAFC] sm:text-3xl">
                          {shot.label}
                        </h3>
                        <p className="mt-4 text-base leading-relaxed text-[#CBD5E1]">
                          {shot.description}
                        </p>
                      </div>
                    </Reveal>
                    <div className={reverse ? "lg:order-1" : undefined}>
                      <SupportFlowScreenshotCard
                        src={shot.src}
                        alt={shot.alt}
                        label={shot.label}
                        delay={Math.min(index * 0.1, 0.2)}
                        className="bg-background/30"
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          <section aria-labelledby="features-heading" className="mt-16">
            <Reveal>
              <SectionHeading
                id="features-heading"
                label="Core Features"
                title="Built around confirmed storefront functionality"
                description="The feature set below reflects implemented capabilities visible in the application and source code."
              />
            </Reveal>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <Reveal key={feature.title} delay={Math.min(index * 0.12, 0.48)} className="h-full">
                    <article className="card-surface card-hover flex h-full flex-col p-6">
                      <span className="flex h-11 w-11 items-center justify-center rounded-button bg-primary/15 text-accent">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <h3 className="mt-4 text-lg font-semibold text-[#F8FAFC]">
                        {feature.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
                        {feature.description}
                      </p>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </section>

          <section aria-labelledby="tech-heading" className="mt-16">
            <Reveal>
              <SectionHeading
                id="tech-heading"
                label="Technology Stack"
                title="Tools used to build the storefront"
                description="The stack below reflects the confirmed technologies used in the E-Commerce Store project."
              />
            </Reveal>
            <Reveal delay={0.08}>
              <div className="card-surface mt-8 p-6 sm:p-8">
                <ul className="flex flex-wrap gap-3" aria-label="Technology stack">
                  {technologies.map((tech) => (
                    <li key={tech} className="transition-transform duration-200 hover:-translate-y-0.5">
                      <TechnologyBadge className="px-4 py-2 text-sm">{tech}</TechnologyBadge>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </section>

          <Reveal>
            <section
              aria-labelledby="cta-heading"
              className="card-surface mt-16 overflow-hidden p-8 sm:p-10"
            >
              <p className="text-sm font-semibold uppercase tracking-widest text-accent">
                Explore the Project
              </p>
              <h2
                id="cta-heading"
                className="mt-3 text-2xl font-bold tracking-tight text-[#F8FAFC] sm:text-3xl"
              >
                View the live store or browse the source code
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#CBD5E1]">
                See the E-Commerce Store in action, or review the implementation details on GitHub.
              </p>
              <div className="mt-7 flex flex-wrap gap-4">
                <DemoButton href={demoUrl} title="E-Commerce Store" label="Live Demo" />
                <a
                  href={githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-button border border-line bg-transparent px-6 py-3 text-sm font-semibold text-foreground transition duration-200 hover:-translate-y-0.5 hover:border-accent/60 hover:text-accent"
                  aria-label="GitHub repository: E-Commerce Store (opens in a new tab)"
                >
                  GitHub
                  <GitHubIcon className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </section>
          </Reveal>

          <div className="mt-14 border-t border-line pt-8">
            <BackToProjects />
          </div>
        </div>
      </div>
    </article>
  );
}
