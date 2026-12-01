"use client";

import { useCallback, useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import AmnaLogo from "@/components/brand/AmnaLogo";
import { siteConfig } from "@/data/site";
import { navLinks } from "@/data/navigation";
import MobileMenu from "@/components/layout/MobileMenu";
import NavLink from "@/components/layout/NavLink";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";

  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState("home");

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  const links = navLinks.map((link) => ({
    ...link,
    id: link.href.slice(1),
    href: isHome ? link.href : `/${link.href}`,
  }));
  const currentId = isHome ? activeId : null;
  const contactHref = isHome ? "#contact" : "/#contact";

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!isHome) return;

    const sections = navLinks
      .map((link) => document.getElementById(link.href.slice(1)))
      .filter(Boolean);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [isHome]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <div
        className={cn(
          "mx-auto flex h-14 w-full max-w-6xl items-center justify-between rounded-full border px-4 transition-[background-color,border-color,box-shadow] duration-300 sm:h-16 sm:px-6",
          "bg-section/75 border-line/80 shadow-[0_8px_30px_rgb(0_0_0/0.12)] backdrop-blur-xl",
          "hover:shadow-[0_10px_34px_rgb(15_23_42/0.22)]",
          (scrolled || menuOpen) &&
            "bg-section/90 border-accent/20 shadow-[0_10px_36px_rgb(2_6_23/0.28)]",
        )}
      >
        <a
          href={isHome ? "#home" : "/"}
          onClick={closeMenu}
          className="group shrink-0"
          aria-label={`${siteConfig.name} - back to top`}
        >
          <AmnaLogo hover />
        </a>

        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-0.5 lg:flex"
        >
          {links.map((link) => (
            <NavLink
              key={link.id}
              href={link.href}
              label={link.label}
              isActive={currentId === link.id}
            />
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href="https://wa.me/923251588150"
            target="_blank"
            rel="noopener noreferrer"
            onClick={closeMenu}
            className="hidden items-center justify-center gap-2 rounded-full border border-accent/35 bg-primary/15 px-4 py-2 text-sm font-medium text-foreground transition-[color,border-color,box-shadow,background-color] duration-200 hover:border-accent/55 hover:bg-primary/20 hover:shadow-[0_4px_18px_rgb(96_165_250/0.12)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent lg:inline-flex"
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

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-line/80 text-foreground transition-[color,border-color,box-shadow,background-color] duration-200 hover:border-accent/45 hover:text-accent hover:shadow-[0_4px_16px_rgb(96_165_250/0.08)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent lg:hidden"
          >
            {menuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <MobileMenu
        isOpen={menuOpen}
        onClose={closeMenu}
        links={links}
        activeId={currentId}
        contactHref={contactHref}
      />
    </header>
  );
}
