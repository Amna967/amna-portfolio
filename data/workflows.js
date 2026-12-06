// Add your n8n workflows here, ONE object per workflow. Maximum 5 are shown.
// Use ONLY real details. Any field you leave out is hidden on the page.

export const MAX_WORKFLOWS = 5;

export const workflows = [
  {
    slug: "ai-lead-manager",
    title: "AI-Powered Lead Manager",
    summary:
      "n8n workflow for managing leads with Google Sheets, AI-generated emails, Gmail, and status updates.",
    overview:
      "An n8n workflow that reads leads from Google Sheets, checks their details, writes a personalised email with AI, sends it through Gmail and updates the lead's status. Leads without an email address are handled separately.",
    problem:
      "Lead management tasks such as checking lead information, writing emails, sending follow-ups, and updating lead status can require repeated manual effort.",
    steps: [
      "Manage leads using Google Sheets.",
      "Check lead information automatically.",
      "Generate personalized emails using AI.",
      "Send emails through Gmail.",
      "Update lead status automatically.",
      "Handle leads with missing email information.",
    ],
    tools: [
      "n8n",
      "AI",
      "Google Sheets",
      "Gmail",
      "Prompt Engineering",
    ],
    screenshots: [
      {
        src: "/images/projects/n8n-workflows/ai-lead-manager-workflow.PNG",
        alt: "AI-Powered Lead Manager n8n workflow",
      },
      {
        src: "/images/projects/n8n-workflows/ai-lead-manager-google-sheets.PNG",
        alt: "AI-Powered Lead Manager Google Sheets",
      },
      {
        src: "/images/projects/n8n-workflows/ai-lead-manager-email-output..PNG",
        alt: "AI-Powered Lead Manager email output",
      },
    ],
    demoUrl: "https://lnkd.in/p/dmQ6DuZU",
    githubUrl: "https://github.com/Amna967/ai-lead-manager-automation",
  },
  {
    slug: "competitor-pricing-intelligence-hub",
    title: "Automated Competitor Pricing & Market Intelligence Hub",
    summary:
      "n8n workflow for competitor pricing data, market analysis with Gemini AI, reporting, and failure notifications.",
    overview:
      "An n8n workflow that pulls competitor product data from a REST API, cleans it with JavaScript and stores the price history in Google Sheets. Gemini AI then writes a market analysis with pricing recommendations, which is sent as an emailed report. If an API request fails, it sends a failure notification.",
    problem:
      "Tracking competitor pricing and turning raw product data into useful market intelligence can be time-consuming when handled manually.",
    steps: [
      "Fetch competitor product data through REST API.",
      "Clean and process product information using JavaScript.",
      "Store pricing history in Google Sheets.",
      "Generate market analysis, pricing recommendations, and competitive insights using Gemini AI.",
      "Compile reports and deliver them through Gmail.",
      "Send failure notifications when API requests fail.",
    ],
    tools: [
      "n8n",
      "Gemini AI",
      "JavaScript",
      "REST API",
      "Google Sheets",
      "Gmail",
    ],
    screenshots: [
      {
        src: "/images/projects/n8n-workflows/competitor-intelligence-workflow.PNG",
        alt: "Competitor pricing and market intelligence n8n workflow",
      },
      {
        src: "/images/projects/n8n-workflows/competitor-pricing-google-sheet.PNG",
        alt: "Competitor pricing Google Sheet",
      },
      {
        src: "/images/projects/n8n-workflows/competitor-pricing-report-email.PNG",
        alt: "Competitor pricing report email",
      },
      {
        src: "/images/projects/n8n-workflows/competitor-api-failure-email.PNG",
        alt: "Competitor pricing API failure email notification",
      },
    ],
    demoUrl: "https://lnkd.in/p/dYxP8B2c",
    githubUrl: "https://github.com/Amna967/automated-competitor-pricing-market-intelligence-hub",
  },
  {
    slug: "customer-support-email-automation",
    title: "AI-Powered Customer Support Email Automation",
    summary:
      "n8n workflow that classifies customer queries with Gemini AI, routes them, and sends Gmail responses.",
    overview:
      "An n8n workflow that receives customer messages from a React app through a webhook. Gemini AI classifies each query and writes a reply, a Switch node routes it by category, and Gmail sends the response. API failures are handled.",
    problem:
      "Customer support emails can require manual classification, response drafting, and routing before a reply is sent.",
    steps: [
      "Receive customer messages from a React application.",
      "Classify queries using Gemini AI.",
      "Generate professional email responses.",
      "Route queries by category using a Switch Node.",
      "Send responses through Gmail.",
      "Communicate through webhooks.",
      "Handle API failures.",
    ],
    tools: [
      "n8n",
      "Gemini AI",
      "React.js",
      "JavaScript",
      "Gmail",
      "REST APIs",
      "Webhooks",
      "JSON",
    ],
    screenshots: [
      {
        src: "/images/projects/n8n-workflows/customer-support-email-workflow.PNG",
        alt: "Customer support email automation n8n workflow",
      },
      {
        src: "/images/projects/n8n-workflows/customer-query-classification.PNG",
        alt: "Customer query classification in n8n workflow",
      },
      {
        src: "/images/projects/n8n-workflows/customer-support-email-response.PNG",
        alt: "Customer support email response output",
      },
    ],
    demoUrl: "https://lnkd.in/p/dtVeN4uS",
    githubUrl: "https://github.com/Amna967/n8n-ai-customer-support-automation",
  },
];
