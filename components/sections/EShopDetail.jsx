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
    description: "The landing page of the store.",
  },
  {
    label: "Products Listing",
    src: "/images/projects/eshop/eshop-products.PNG",
    alt: "E-Commerce Store products listing screenshot",
    description:
      "Products come from the DummyJSON API, and a category filter narrows the list.",
  },
  {
    label: "Product Details",
    src: "/images/projects/eshop/eshop-product-details.PNG",
    alt: "E-Commerce Store product details screenshot",
    description: "Each product has its own page with price and description.",
  },
  {
    label: "Shopping Cart",
    src: "/images/projects/eshop/eshop-cart.PNG",
    alt: "E-Commerce Store shopping cart screenshot",
    description:
      "The cart lists the chosen items, and quantities and items can be managed.",
  },
];

const features = [
  {
    title: "Product Browsing",
    description: "Product listing loaded from DummyJSON.",
    icon: Store,
  },
  {
    title: "Category Filtering",
    description: "Filter products by category.",
    icon: Filter,
  },
  {
    title: "Product Details",
    description: "A page for each product with price and description.",
    icon: Layers,
  },
  {
    title: "Shopping Cart",
    description: "Add products to the cart and manage quantities and items.",
    icon: ShoppingCart,
  },
  {
    title: "REST API Integration",
    description: "Product data is fetched from the DummyJSON REST API.",
    icon: ExternalLink,
  },
];

const technologies = ["React.js", "JavaScript", "Vite", "REST API", "DummyJSON"];

const overviewCards = [
  {
    title: "Purpose",
    description:
      "A storefront where you can browse products, open one and use a cart.",
  },
  {
    title: "Implementation",
    description:
      "Built with React and Vite. Product data comes from the DummyJSON REST API.",
  },
  {
    title: "User Flow",
    description:
      "Homepage, then the product list with a category filter, then a product page, then the cart.",
  },
];

function BackToProjects() {
  return (
    <Link
      href="/#projects"
      className="inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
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
                Case study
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
                Storefront built with React
              </motion.p>
              <motion.p
                variants={heroItem}
                className="mt-5 max-w-2xl text-base leading-relaxed text-foreground sm:text-lg"
              >
                A responsive storefront built with React and Vite. It loads products from the DummyJSON API and has category filtering, product pages and a cart.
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
                  <span className="rounded-full border border-line bg-section/70 px-2.5 py-1 text-[11px] text-muted">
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
                label="Overview"
                title="A small storefront"
                description="The project covers the basic shopping flow: browse products, open a product, and use a cart. It is built with React, Vite and data from the DummyJSON REST API."
              />
            </Reveal>
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {overviewCards.map((card, index) => (
                <Reveal key={card.title} delay={Math.min(index * 0.12, 0.24)} className="h-full">
                  <article className="card-surface card-hover h-full p-6">
                    <p className="text-xs font-semibold uppercase tracking-widest text-accent">
                      {card.title}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-foreground sm:text-base">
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
                label="Screenshots"
                title="The shopping flow, screen by screen"
                description="Homepage, products, product page and cart."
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
                        <h3 className="mt-2 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                          {shot.label}
                        </h3>
                        <p className="mt-4 text-base leading-relaxed text-foreground">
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
                label="Features"
                title="What it does"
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
                      <h3 className="mt-4 text-lg font-semibold text-foreground">
                        {feature.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-foreground sm:text-base">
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
                label="Tech stack"
                title="What it is built with"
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
                Try it
              </p>
              <h2
                id="cta-heading"
                className="mt-3 text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
              >
                Live store and source code
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-foreground">
                Open the live demo, or read the code on GitHub.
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
