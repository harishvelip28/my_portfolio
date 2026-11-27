import type { Project } from "../types";

export const projects: Project[] = [
  {
    title: "B2B Travel Booking Engine",
    description:
      "A booking engine for travel agents to search, quote and book hotels and holiday packages, built at Tiniva.",
    tech: ["Angular 14", "Angular Universal (SSR)", "TypeScript", "Angular Material", "Cashfree", "AWS S3"],
    github: "",
    live: "",
    slug: "b2b-booking-engine",
    highlights: [
      "Hotel and holiday-package search, pre-booking and booking confirmation",
      "Quotations, itineraries and PDF vouchers for agents",
      "Agent wallet, markups and Cashfree payments",
      "Server-side rendering with Angular Universal for SEO and first-load speed",
      "Map views with Leaflet",
    ],
  },
  {
    title: "HolidaysAI",
    description:
      "A B2C holiday-planning website where travellers build trips with AI and book packages online, built at Tiniva.",
    tech: ["Angular 14", "Angular Universal (SSR)", "Tailwind CSS", "Cashfree", "Google Maps"],
    github: "",
    live: "",
    slug: "holidays-ai",
    highlights: [
      "“Plan with AI” and “Chat with AI” trip builders",
      "Dynamic packages combining hotels, transfers, activities and cruises",
      "Destination pages and static packages",
      "Online payment with Cashfree, plus quotation save and share",
    ],
  },
  {
    title: "Hotel Extranet",
    description:
      "An admin portal where hotels and travel suppliers manage properties, inventory and prices, white-labelled for multiple travel clients at Tiniva.",
    tech: ["Angular 11", "TypeScript", "Angular Material", "RxJS", "Stripe", "AWS S3"],
    github: "",
    live: "",
    slug: "hotel-extranet",
    highlights: [
      "Property onboarding, inventory, rate plans, pricing and promotions",
      "Tax configuration, bookings, reports and audit logs",
      "Role-based access control with custom Angular directives",
      "Supplier content mapping (TBO, Hotelbeds) and OTA/channel-manager screens",
      "CSV report exports and dashboards",
    ],
  },
  {
    title: "Portfolio Website",
    description:
      "This site: a responsive, accessible portfolio built with React and TypeScript, with theme switching, routed project pages, automated tests and CI.",
    tech: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Vite",
      "React Router",
      "Vitest",
    ],
    github: "https://github.com/harishvelip28/my_portfolio",
    live: "https://harishhanumantvelip.vercel.app/",
    slug: "portfolio-website",
    highlights: [
      "Light and dark theme that follows the system setting and remembers the visitor’s choice",
      "Project pages at /projects/:slug, lazy-loaded, with per-page titles, a 404 page and an error boundary",
      "Typed content in src/data, so updating jobs, skills or projects never touches a component",
      "Tests for components, hooks and the real route table, plus an automated accessibility scan",
      "GitHub Actions runs lint, type checks, tests and the build on every push, with deploys on Vercel",
    ],
  },
  {
    title: "Cricket Auction Web App",
    description:
      "An AI-assisted cricket auction application that automates player valuation and manages the auction flow.",
    tech: ["React", "Tailwind CSS", "AI"],
    github: "https://github.com/harishvelip28/spl-auction",
    live: "https://spl-auction2.vercel.app/",
    slug: "cricket-auction",
    highlights: [
      "AI-assisted automated player valuation",
      "Auction flow management built in React",
    ],
  },
  {
    title: "Library Management System",
    description:
      "A simple book management system with a full MEAN stack: add, update, search and delete books.",
    tech: ["MongoDB", "Express", "Angular", "Node.js"],
    github: "",
    live: "",
    slug: "library-management",
    highlights: [
      "Full MEAN stack: MongoDB, Express, Angular and Node.js",
      "Add, update, search and delete books",
    ],
  },
];
