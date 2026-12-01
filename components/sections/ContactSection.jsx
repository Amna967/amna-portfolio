import { Mail } from "lucide-react";
import { siteConfig } from "@/data/site";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/icons";
import ContactForm from "@/components/sections/ContactForm";

// "https://www.linkedin.com/in/name" -> "linkedin.com/in/name"
const displayUrl = (url) =>
  url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

export default function ContactSection() {
  // Items with an empty value in data/site.js are hidden
  const contactItems = [
    siteConfig.email && {
      label: "Email",
      value: siteConfig.email,
      href: `mailto:${siteConfig.email}`,
      icon: Mail,
      external: false,
    },
    siteConfig.socials.linkedin && {
      label: "LinkedIn",
      value: displayUrl(siteConfig.socials.linkedin),
      href: siteConfig.socials.linkedin,
      icon: LinkedInIcon,
      external: true,
    },
    siteConfig.socials.github && {
      label: "GitHub",
      value: displayUrl(siteConfig.socials.github),
      href: siteConfig.socials.github,
      icon: GitHubIcon,
      external: true,
    },
  ].filter(Boolean);

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="section-y bg-section"
    >
      <div className="container-page grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
        <Reveal className="min-w-0">
          <SectionHeading
            id="contact-heading"
            label="Contact"
            title="Get in touch"
            description="Have an opportunity, a project, or a question? Send me a message or reach out through any of these channels."
          />

          <ul className="mt-8 space-y-4">
            {contactItems.map(
              ({ label, value, href, icon: Icon, external }) => (
                <li key={label}>
                  <a
                    href={href}
                    className="card-surface card-hover flex items-center gap-4 p-4"
                    {...(external && {
                      target: "_blank",
                      rel: "noopener noreferrer",
                    })}
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-button bg-primary/15 text-accent">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-xs font-semibold uppercase tracking-widest text-muted">
                        {label}
                      </span>
                      <span className="block truncate font-medium text-foreground">
                        {value}
                      </span>
                    </span>
                  </a>
                </li>
              ),
            )}
          </ul>
        </Reveal>

        <Reveal delay={0.16} className="min-w-0">
          <div className="card-surface rounded-feature! p-6 sm:p-8">
            <h3 className="text-xl font-semibold text-foreground">
              Send a message
            </h3>
            <div className="mt-6">
              <ContactForm />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
