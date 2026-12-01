// Featured and GitHub projects. n8n workflows live in data/workflows.js.
// To add a new project: copy the object below, paste it into the array, and edit it.
// Leave external demo URLs as placeholder constants until real URLs are added.
// Screenshots: put images in public/images/projects/<folder>/ and list them like:
//   { src: "/images/projects/supportflow-ai/dashboard.png", alt: "Admin dashboard" }
// Projects with featured: true use the large layout; all others use the card layout.

export const SUPPORTFLOW_MAIN_LINKEDIN_DEMO_URL_REPLACE_LATER =
  "https://lnkd.in/p/dZ4ZmuX7";
export const SUPPORTFLOW_N8N_DEMO_URL_REPLACE_LATER =
  "https://lnkd.in/p/dB3Z4ZRw";

export const projects = [
  {
    id: "supportflow-ai",
    featured: true,
    title: "SupportFlow AI",
    subtitle: "AI-Assisted Customer Support Platform",
    tagline: "AI-Assisted Customer Support Platform",
    shortDescription:
      "A role-based customer support ticketing platform with dedicated Admin, Agent, and Customer dashboards, Gemini AI assistance, and outbound n8n webhook integration.",
    overview:
      "SupportFlow AI is a full-stack, role-based customer support ticketing platform where customers submit tickets, admins manage and assign work, and agents respond and resolve issues with AI-assisted workflows.",
    problem:
      "Support teams need a structured way to receive customer requests, assign them to the right person, and keep track of their status.",
    solution:
      "A role-based platform with separate Customer, Admin, and Agent dashboards for ticket management, enhanced with Gemini AI and n8n automation.",
    technologies: [
      "Next.js",
      "React",
      "FastAPI",
      "PostgreSQL",
      "Gemini AI",
      "n8n Webhooks",
    ],
    features: [
      "Role-based Admin, Agent, and Customer dashboards",
      "Ticket creation, assignment, messaging, and lifecycle tracking",
      "Gemini AI ticket classification and reply draft assistance",
      "Signed n8n webhook triggered on ticket creation",
    ],
    screenshotLabel: "ADMIN_DASHBOARD_SCREENSHOT_REPLACE_LATER",
    screenshots: [
      {
        src: "/images/projects/supportflow-ai/admin-dashboard.PNG",
        alt: "SupportFlow AI admin dashboard",
      },
    ],
    detailsPath: "/projects/supportflow-ai",
    demoUrl: SUPPORTFLOW_MAIN_LINKEDIN_DEMO_URL_REPLACE_LATER,
    n8nDemoUrl: SUPPORTFLOW_N8N_DEMO_URL_REPLACE_LATER,
    githubUrl: "https://github.com/Amna967/supportflow-ai",
  },
  {
    id: "e-shop",
    featured: true,
    title: "E-Commerce Store",
    subtitle: "React E-Commerce Web Application",
    tagline: "React E-Commerce Web Application",
    shortDescription:
      "A responsive React e-commerce storefront with product browsing, category filtering, product detail pages, cart management, and live DummyJSON API integration.",
    overview:
      "E-Commerce Store is a React.js and Vite storefront that fetches live product data from the DummyJSON REST API. It includes a browsable product catalog, category-based filtering, detailed product pages, and a shopping cart experience designed for a smooth user flow.",
    technologies: [
      "React.js",
      "JavaScript",
      "Vite",
      "REST API",
      "DummyJSON",
    ],
    features: [
      "Product browsing with live DummyJSON catalog data",
      "Category filtering for faster product discovery",
      "Product detail pages with pricing and descriptions",
      "Shopping cart with quantity and item management",
      "REST API integration for dynamic storefront content",
    ],
    screenshotLabel: "E-Commerce Store Preview",
    previewLabel: "E-Commerce Store Preview",
    previewBadge: "Storefront view",
    screenshots: [
      {
        src: "/images/projects/eshop/eshop-home.PNG",
        alt: "E-Commerce Store homepage",
      },
    ],
    detailsPath: "/projects/e-shop",
    demoUrl: "https://e-shop-psi-two.vercel.app/",
    githubUrl: "https://github.com/Amna967/E-Shop",
  },
];
