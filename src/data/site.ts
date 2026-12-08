export const companyInfo = {
  name: "VISION INFOTECH",
  legalName: "Viztech Soft Solutions Pvt. Ltd.",
  tagline: "Technology That Drives Your Future.",
  description:
    "An international IT solutions and custom software engineering company delivering enterprise web platforms, mobile applications, cloud modernization, and AI-driven digital products.",
  email: "hello@visioninfotech.com",
  salesEmail: "solutions@visioninfotech.com",
  phone: "+91 98765 43210",
  usPhone: "+1 (415) 890-4321",
  whatsappNumber: "919876543210",
  whatsappDisplay: "+91 98765 43210",
  headquarters: {
    city: "Bengaluru, India",
    address: "Level 9, Tower B, Prestige Tech Park, Outer Ring Road, Bengaluru 560103",
    hours: "Mon - Fri: 9:00 AM - 7:30 PM IST (24/7 SLA Support)",
  },
  globalHubs: [
    { region: "North America", city: "San Francisco, CA", focus: "Enterprise Architecture & Client Success" },
    { region: "EMEA", city: "London, UK", focus: "FinTech & Digital Transformation Consulting" },
    { region: "APAC", city: "Bengaluru, India", focus: "Global Engineering & AI Delivery Center" },
    { region: "Middle East", city: "Dubai, UAE", focus: "Cloud, E-Commerce & Smart Enterprise" },
  ],
  socials: {
    linkedin: "https://www.linkedin.com/company/vision-infotech",
    github: "https://github.com/vision-infotech",
    twitter: "https://x.com/visioninfotech",
    instagram: "https://www.instagram.com/visioninfotech",
  },
};

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services", hasDropdown: true },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Contact", href: "/contact" },
];

export const impactStats = [
  { value: 350, suffix: "+", label: "Projects Delivered", detail: "Across 18 countries worldwide" },
  { value: 98, suffix: "%", label: "Client Retention", detail: "Long-term engineering partnerships" },
  { value: 45, suffix: "+", label: "Enterprise Clients", detail: "Startups to Fortune 500 leaders" },
  { value: 12, suffix: "+", label: "Years Excellence", detail: "ISO-aligned software delivery" },
];

export const whyChooseUs = [
  {
    title: "Enterprise-Grade Architecture",
    description:
      "Microservices, zero-trust security, and cloud-native foundations engineered to scale from day-one MVP to millions of concurrent users.",
    icon: "ShieldCheck",
  },
  {
    title: "Transparent Agile Velocity",
    description:
      "Bi-weekly production sprints, live staging environments, automated QA pipelines, and dedicated engineering pods aligned to your timezone.",
    icon: "Zap",
  },
  {
    title: "Full-Cycle Ownership",
    description:
      "From discovery workshops and UX prototyping to DevOps deployment, SEO growth, and 24/7 SLA maintenance under one roof.",
    icon: "Layers",
  },
  {
    title: "AI-First Modernization",
    description:
      "We embed practical LLM workflows, predictive analytics, and intelligent process automation that deliver measurable ROI—not hype.",
    icon: "Cpu",
  },
  {
    title: "99.98% Uptime Reliability",
    description:
      "Automated observability, multi-region failover, and strict CI/CD regression gates keep mission-critical systems online continuously.",
    icon: "Activity",
  },
  {
    title: "Global IP & NDA Compliance",
    description:
      "100% source code ownership, strict NDA protection, GDPR/SOC2-ready engineering practices, and clear fixed or dedicated pricing.",
    icon: "Globe",
  },
];

export const techCategories = [
  {
    category: "Frontend & Experience",
    description: "Fast, accessible, pixel-accurate web interfaces.",
    items: [
      { name: "Next.js 16", badge: "NX", role: "SSR & App Router" },
      { name: "React 19", badge: "RE", role: "Interactive UI" },
      { name: "TypeScript", badge: "TS", role: "Type-Safe Scale" },
      { name: "Tailwind CSS", badge: "TW", role: "Design Systems" },
      { name: "Framer Motion", badge: "FM", role: "Fluid Motion" },
      { name: "GraphQL / tRPC", badge: "GQ", role: "Typed APIs" },
    ],
  },
  {
    category: "Backend & Cloud Native",
    description: "Resilient APIs and distributed infrastructure.",
    items: [
      { name: "Node.js", badge: "ND", role: "Event-Driven APIs" },
      { name: "Python / FastAPI", badge: "PY", role: "AI & Data Services" },
      { name: "PostgreSQL", badge: "PG", role: "Relational Core" },
      { name: "MongoDB & Redis", badge: "RD", role: "NoSQL & Caching" },
      { name: "AWS & Azure", badge: "CL", role: "Cloud Hosting" },
      { name: "Docker & K8s", badge: "K8", role: "Orchestration" },
    ],
  },
  {
    category: "Mobile & Cross-Platform",
    description: "60fps native experiences on iOS and Android.",
    items: [
      { name: "React Native", badge: "RN", role: "Unified Mobile" },
      { name: "Flutter", badge: "FL", role: "Cross-Platform" },
      { name: "Swift & Kotlin", badge: "SK", role: "Native Modules" },
      { name: "Firebase", badge: "FB", role: "Realtime Sync" },
    ],
  },
  {
    category: "AI, Automation & Commerce",
    description: "Intelligent agents, analytics, and revenue engines.",
    items: [
      { name: "OpenAI & LangGraph", badge: "AI", role: "Agentic Workflows" },
      { name: "RAG & Vector DBs", badge: "VG", role: "Enterprise Search" },
      { name: "Shopify Plus / Stripe", badge: "EC", role: "Global Commerce" },
      { name: "GA4 & Technical SEO", badge: "SE", role: "Growth Telemetry" },
    ],
  },
];

export const testimonials = [
  {
    quote:
      "Vision Infotech rebuilt our legacy logistics portal into a real-time Next.js and Node.js platform in 14 weeks. Order throughput rose 42% within the first quarter.",
    author: "Daniel Mercer",
    role: "VP of Engineering",
    company: "FreightPulse Logistics",
    location: "Chicago, USA",
    initials: "DM",
  },
  {
    quote:
      "What sets Viztech Soft Solutions apart is architectural discipline. Their UI/UX and AI automation team felt like an embedded R&D division rather than an external vendor.",
    author: "Amina Al-Mansoor",
    role: "Chief Digital Officer",
    company: "FinEdge Advisory",
    location: "Dubai, UAE",
    initials: "AA",
  },
  {
    quote:
      "From iOS/Android mobile development to cloud DevOps and SEO launch readiness, Vision Infotech delivered zero-downtime migration and an immediate lift in organic leads.",
    author: "Oliver Bennett",
    role: "Founder & CEO",
    company: "MedCare Connect",
    location: "London, UK",
    initials: "OB",
  },
];
