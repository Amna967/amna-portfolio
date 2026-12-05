// Central site configuration. Edit values here; components read from this file.
// Empty strings ("") mean "not provided yet" and the UI will hide that item.

export const siteConfig = {
  name: "Amna",
  logo: "AMNA.",
  title: "Full-Stack Developer | AI Integration & Automation",
  description:
    "Portfolio of Amna, a Full-Stack Developer specializing in AI integration and workflow automation, building responsive web applications with Next.js, FastAPI, and n8n.",

  // Your deployed site URL (used for SEO). Set NEXT_PUBLIC_SITE_URL after deployment.
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",

  hero: {
    heading: "Full-stack developer. I build web apps and n8n automations.",
    subtitle: "Open to paid internships, freelance and full-time roles",
    intro:
      "I work with React, Next.js, FastAPI and PostgreSQL. Recently I built SupportFlow AI, a ticketing system that classifies and prioritises support requests.",
  },

  about: {
    paragraphs: [
      "I work across the full stack with React, Next.js, FastAPI and PostgreSQL, from the user interface to the API and the database.",
      "I also use AI and n8n to automate workflows. In SupportFlow AI, AI sorts each support ticket by category and priority, and agents can start a reply from an AI draft.",
      "I learn by building things and working out how they function on my own.",
    ],
  },

  // TODO: replace with your real details
  email: "iam.amnaminal@gmail.com",
  socials: {
    github: "https://github.com/Amna967",
    linkedin: "https://www.linkedin.com/in/amna-webdev",
  },

  // Put your CV in public/cv/ and keep the file name in sync with this path
  cvPath: "/cv/Amna-CV.pdf",

  // Formspree form ID, set in .env.local (see .env.local.example)
  formspreeId: process.env.NEXT_PUBLIC_FORMSPREE_ID || "",
};
