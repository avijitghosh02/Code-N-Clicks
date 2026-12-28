export const BRAND_CONTACT = {
  company: "Code N Clicks IT Solutions",
  shortName: "Code N Clicks",
  tagline: "Build What's Next.",
  email: "info@codenclicksit.in",
  phone: "+91 99039 60407",
  phoneHref: "tel:+919903960407",
  linkedin:
    "https://www.linkedin.com/company/code-n-clicks-it-solutions/posts/?feedView=all",
  instagram: "https://www.instagram.com/code.n.clicks/",
  domain: "https://codenclicksit.in",
} as const

export const NAV_DROPDOWN_SERVICES = [
  {
    group: "Engineering",
    items: [
      { label: "Custom Software", desc: "Web apps, CRMs & internal systems", href: "#capabilities" },
      { label: "E-Commerce & SaaS", desc: "High-speed commerce & multi-tenant apps", href: "#proof" },
      { label: "Design & Motion", desc: "Editorial UI & component systems", href: "#craft" },
    ],
  },
  {
    group: "Intelligence",
    items: [
      { label: "Applied AI & Agents", desc: "RAG copilots, extraction & evals", href: "#engineering" },
      { label: "Cloud & Automation", desc: "APIs, CI/CD & workflow orchestration", href: "#capabilities" },
      { label: "Security & Ownership", desc: "RBAC, audits & full IP handover", href: "#craft" },
    ],
  },
] as const

export const HERO_CLIENTS = [
  "Anime Paradise",
  "Pranabananda Textiles",
  "Abhijit Realtors",
  "Ritu Ivy Hotel",
  "Chitralekha Resort",
  "Namita Textiles",
  "Kebun Nuts",
] as const

export const IMPACT_METRICS = [
  { value: "+340%", label: "Lead velocity lift", source: "Anime Paradise" },
  { value: "0.8s", label: "Commerce load speed", source: "Edge Storefront" },
  { value: "-40%", label: "Shorter sales cycle", source: "Pranabananda CRM" },
  { value: "180K+", label: "Monthly visitors", source: "Peak Retail Scale" },
] as const

export interface CapabilityItem {
  id: string
  index: string
  title: string
  summary: string
  image: string
  imageAlt: string
  caption: string
  stack: string[]
  cadence: string
  reference: string
}

export const CAPABILITIES: CapabilityItem[] = [
  {
    id: "software",
    index: "01",
    title: "Custom Software",
    summary:
      "Domain-native web platforms, CRMs, and internal operational consoles designed cleanly around how your team actually works.",
    image: "/images/homepage/cap-software.jpg",
    imageAlt: "Engineers collaborating over interface architecture in a moody studio",
    caption: "Studio Architecture · Weekly staging builds",
    stack: ["TypeScript", "React", "Next.js", "PostgreSQL"],
    cadence: "4–10 weeks",
    reference: "Pranabananda Textiles CRM",
  },
  {
    id: "ai",
    index: "02",
    title: "Applied AI & Agents",
    summary:
      "Grounded RAG copilots, document extraction, and reliable tool-calling workflows evaluated for accuracy before production.",
    image: "/images/homepage/cap-ai.jpg",
    imageAlt: "Minimalist dark server racks carrying fiber optic infrastructure",
    caption: "Production AI · Retrieval, guardrails & evals",
    stack: ["Python", "LLMs", "pgvector", "Eval Suites"],
    cadence: "3–8 weeks",
    reference: "Ops & Knowledge Automation",
  },
  {
    id: "commerce",
    index: "03",
    title: "E-Commerce & SaaS",
    summary:
      "Conversion-focused mobile storefronts, instant faceted search, multi-tenant isolation, and resilient Stripe/UPI checkout.",
    image: "/images/homepage/cap-commerce.jpg",
    imageAlt: "Product designers reviewing a digital design system on a laptop",
    caption: "Product Systems · Sub-second storefronts",
    stack: ["Next.js", "Stripe", "Algolia", "AWS"],
    cadence: "5–12 weeks",
    reference: "Anime Paradise Platform",
  },
  {
    id: "automation",
    index: "04",
    title: "Cloud & Automation",
    summary:
      "Connect CRMs, invoicing, webhooks, and containerized infrastructure so repetitive manual work disappears quietly in the background.",
    image: "/images/homepage/cap-automation.jpg",
    imageAlt: "Close-up of clean automated test code running inside a dark IDE terminal",
    caption: "Reliability · CI/CD, observability & syncs",
    stack: ["Docker", "AWS", "Redis", "CI/CD"],
    cadence: "2–6 weeks",
    reference: "Workflow Modernisation",
  },
]

export interface EngineeringChapter {
  id: string
  index: string
  eyebrow: string
  title: string
  body: string
  artifactTitle: string
  artifactTag: string
}

export const ENGINEERING_CHAPTERS: EngineeringChapter[] = [
  {
    id: "architecture",
    index: "01",
    eyebrow: "Domain Architecture",
    title: "Clear system boundaries before a single line ships.",
    body: "We map data ownership, API contracts, permissions, and latency budgets up front so products stay effortless to evolve as your team and customer base grow.",
    artifactTitle: "architecture.map",
    artifactTag: "TYPE-SAFE CORE",
  },
  {
    id: "intelligence",
    index: "02",
    eyebrow: "Grounded AI Pipelines",
    title: "AI that cites its sources and knows when to ask a human.",
    body: "Rather than shipping fragile prompt demos, we wire hybrid retrieval, structured output validation, evaluation sets, and clear approval steps into everyday operations.",
    artifactTitle: "retrieval.trace",
    artifactTag: "96.2% GROUNDED",
  },
  {
    id: "reliability",
    index: "03",
    eyebrow: "Production Reliability",
    title: "Fast deploys, readable code, and calm mornings.",
    body: "Every launch ships with automated tests, staged rollouts, structured error traces, and clean documentation — giving your internal team full confidence and ownership.",
    artifactTitle: "release.ledger",
    artifactTag: "99.98% UPTIME",
  },
]

export const PROCESS_STEPS = [
  {
    index: "01",
    title: "Discovery & Scoping",
    window: "Week 1–2",
    summary:
      "Align on real business bottlenecks, technical boundaries, data readiness, and clear success metrics.",
  },
  {
    index: "02",
    title: "Editorial Design & Prototype",
    window: "Week 2–3",
    summary:
      "Build interactive flows, typography-first design tokens, and restrained motion validated with real stakeholders.",
  },
  {
    index: "03",
    title: "Engineering & AI Sprints",
    window: "Week 3–8",
    summary:
      "Ship production code and evaluated AI workflows weekly into a live staging link you can click and test.",
  },
  {
    index: "04",
    title: "Hardening & QA",
    window: "Week 8–9",
    summary:
      "Performance tuning, load and security checks, role-based access validation, and full observability.",
  },
  {
    index: "05",
    title: "Launch & Handover",
    window: "Week 9+",
    summary:
      "Zero-downtime rollout, active monitoring, complete repository IP ownership, and optional iteration sprints.",
  },
] as const

export interface CaseStudyItem {
  slug: string
  client: string
  headline: string
  category: string
  industry: string
  metricValue: string
  metricLabel: string
  image: string
  imageAlt: string
  imageNote: string
  challenge: string
  solution: string
  techUsed: string[]
  results: { metric: string; value: string }[]
  testimonial: string
  testimonialAuthor: string
  testimonialRole: string
}

export const CASE_STUDIES: CaseStudyItem[] = [
  {
    slug: "anime-paradise-ecommerce-platform",
    client: "Anime Paradise",
    headline: "Product-led commerce built for high-velocity mobile traffic.",
    category: "E-Commerce",
    industry: "Retail & Collectibles",
    metricValue: "+340%",
    metricLabel: "Lead generation",
    image: "/images/homepage/case-retail.jpg",
    imageAlt: "Architectural retail gallery showcasing storefronts and curated displays",
    imageNote: "Editorial sector photography",
    challenge:
      "Anime Paradise needed a fast, mobile-first platform capable of instant product discovery, real-time inventory management, and frictionless checkout during traffic spikes.",
    solution:
      "We engineered a structured storefront with fast faceted search, optimized media delivery, Stripe checkout flows, and a unified catalog and order admin console.",
    techUsed: ["Next.js", "TypeScript", "PostgreSQL", "AWS", "Stripe", "Algolia"],
    results: [
      { metric: "Lead Generation", value: "+340%" },
      { metric: "Page Load Time", value: "0.8s" },
      { metric: "Bounce Rate", value: "-62%" },
      { metric: "Monthly Visitors", value: "180K+" },
    ],
    testimonial:
      "Code N Clicks transformed our digital presence completely. The new platform generates more qualified leads in a week than our old site did in a month.",
    testimonialAuthor: "Anime Paradise Team",
    testimonialRole: "Founders, Anime Paradise",
  },
  {
    slug: "pranabananda-textiles-crm-system",
    client: "Pranabananda Textiles",
    headline: "Custom B2B sales CRM replacing spreadsheet friction.",
    category: "Custom CRM",
    industry: "Textiles & Manufacturing",
    metricValue: "-40%",
    metricLabel: "Sales cycle",
    image: "/images/homepage/case-textiles.jpg",
    imageAlt: "Tactile woven textile folds photographed in editorial natural light",
    imageNote: "Editorial sector photography",
    challenge:
      "Growing B2B order volumes overwhelmed spreadsheets, causing missed follow-ups, opaque deal stages, and slow management reporting.",
    solution:
      "We built a bespoke CRM tailored to textile sales cycles with automated stage routing, role-based access, follow-up reminders, and live executive dashboards.",
    techUsed: ["React", "Node.js", "PostgreSQL", "SendGrid", "Chart.js"],
    results: [
      { metric: "Sales Cycle", value: "-40%" },
      { metric: "Lead Conversion", value: "+65%" },
      { metric: "Team Productivity", value: "+150%" },
      { metric: "Follow-up Speed", value: "3×" },
    ],
    testimonial:
      "This CRM has made our sales process more organized and helped the team follow up faster.",
    testimonialAuthor: "Pranabananda Textiles Team",
    testimonialRole: "Management, Pranabananda Textiles",
  },
  {
    slug: "abhijit-realtors-real-estate-software",
    client: "Abhijit Realtors",
    headline: "Unified property listings, buyer leads & transactions.",
    category: "Custom Software",
    industry: "Real Estate",
    metricValue: "+200%",
    metricLabel: "Admin efficiency",
    image: "/images/homepage/case-architecture.jpg",
    imageAlt: "Contemporary minimalist concrete and glass architectural facade",
    imageNote: "Editorial sector photography",
    challenge:
      "Agents needed a single source of truth to organize property listings, coordinate buyer inquiries, manage site visits, and track transactions.",
    solution:
      "We delivered a custom real estate platform featuring rapid property filters, listing workflows, automated lead tracking, and real-time reporting.",
    techUsed: ["Angular", "Node.js", "MongoDB", "Stripe", "Google Maps API"],
    results: [
      { metric: "Admin Efficiency", value: "+200%" },
      { metric: "Lead Handling", value: "+85%" },
      { metric: "Search Speed", value: "2×" },
      { metric: "Team Adoption", value: "4.9/5" },
    ],
    testimonial:
      "The platform has made property management and client follow-up much easier for our team.",
    testimonialAuthor: "Abhijit Realtors Team",
    testimonialRole: "Management, Abhijit Realtors",
  },
  {
    slug: "ritu-ivy-hotel-website",
    client: "Ritu Ivy Hotel",
    headline: "Direct-booking hospitality crafted for mobile travelers.",
    category: "Web Platform",
    industry: "Hospitality",
    metricValue: "+150%",
    metricLabel: "Online bookings",
    image: "/images/homepage/case-hospitality.jpg",
    imageAlt: "Sunlit minimalist boutique hotel indoor pool and stone architecture",
    imageNote: "Editorial sector photography",
    challenge:
      "Ritu Ivy Hotel wanted to showcase rooms and amenities cleanly while converting more mobile travelers into direct inquiries and bookings.",
    solution:
      "We designed a responsive hospitality site with calm room storytelling, local trust cues, Google Maps integration, and frictionless booking CTAs.",
    techUsed: ["React", "Node.js", "MongoDB", "Stripe", "Google Maps API"],
    results: [
      { metric: "Online Bookings", value: "+150%" },
      { metric: "User Engagement", value: "+120%" },
      { metric: "Conversion Rate", value: "+85%" },
      { metric: "Mobile Traffic", value: "60%" },
    ],
    testimonial:
      "The new website has significantly improved our online presence and booking conversions. It is exactly what we needed to attract more guests.",
    testimonialAuthor: "Ritu Ivy Hotel Team",
    testimonialRole: "Management, Ritu Ivy Hotel",
  },
  {
    slug: "kebun-nuts-packaging-design",
    client: "Kebun Nuts",
    headline: "Cohesive packaging & visual identity for retail shelf impact.",
    category: "Brand & Design",
    industry: "Food & Beverage",
    metricValue: "+210%",
    metricLabel: "Brand recall",
    image: "/images/homepage/case-kebun.jpg",
    imageAlt: "Minimal editorial glass jar filled with roasted peanuts in soft studio shadow",
    imageNote: "Editorial sector photography",
    challenge:
      "Kebun Nuts needed a sharp, trustworthy visual packaging system capable of standing out inside a crowded health-food aisle.",
    solution:
      "We crafted packaging concepts, SKU visual hierarchy, product messaging, and retail-ready design assets across 12+ formats.",
    techUsed: ["Figma", "Illustrator", "Photoshop", "InDesign", "3D Mockups"],
    results: [
      { metric: "Brand Recall", value: "+210%" },
      { metric: "Shelf Appeal", value: "+45%" },
      { metric: "Revision Time", value: "-30%" },
      { metric: "Asset Formats", value: "12+" },
    ],
    testimonial:
      "The packaging system made our product line feel more premium and much easier to present to buyers.",
    testimonialAuthor: "Kebun Nuts Team",
    testimonialRole: "Founders, Kebun Nuts",
  },
]

export const STARTER_CHIPS = [
  { label: "Custom SaaS MVP", scope: "E-Commerce / SaaS", prompt: "We want to design and launch a multi-tenant SaaS MVP with authentication, billing, and a clean admin console." },
  { label: "AI Copilot for Ops", scope: "Applied AI & Agents", prompt: "We need a grounded AI copilot that answers internal questions from our docs, tickets, and CRM with citations." },
  { label: "Rebuild E-Commerce", scope: "E-Commerce / SaaS", prompt: "Our current online store is slow on mobile. We want to rebuild for sub-second load speed and higher checkout conversion." },
  { label: "Custom CRM", scope: "Automation & CRM", prompt: "We want to replace spreadsheets with a custom CRM tailored to our sales stages, follow-ups, and executive reporting." },
] as const
