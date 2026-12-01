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
    heading: "Building Digital Products & Intelligent Automations.",
    subtitle: "Full-Stack Developer | AI Integration & Automation",
    intro:
      "I build responsive web applications, integrate APIs, and develop intelligent automation workflows using modern technologies.",
  },

  about: {
    paragraphs: [
      "I'm a Full-Stack Developer passionate about building practical web applications and intelligent solutions.",

      "I work with technologies like React.js, Next.js, JavaScript, Python/FastAPI, and PostgreSQL to develop responsive user interfaces, backend APIs, and full-stack applications.",

      "I'm particularly interested in AI integration and workflow automation, using tools like AI and n8n to make applications smarter and processes more efficient.",

      "I believe in continuous learning, problem-solving, and adapting to new technologies. I enjoy exploring solutions independently, understanding how things work, and turning ideas into functional applications.",

      "My goal is to contribute to meaningful projects, grow as a developer, and build technology that solves real-world problems.",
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
