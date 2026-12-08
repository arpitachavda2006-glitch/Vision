export type ProjectCategory =
  | "All"
  | "Web Platforms"
  | "Mobile Apps"
  | "Custom Software"
  | "AI & Automation"
  | "E-Commerce"
  | "UI/UX & Branding";

export interface ProjectItem {
  id: string;
  title: string;
  client: string;
  region: string;
  category: Exclude<ProjectCategory, "All">;
  summary: string;
  description: string;
  challenge: string;
  solution: string;
  technologies: string[];
  metrics: { label: string; value: string }[];
  mockupType: "fintech" | "logistics" | "healthcare" | "ai-copilot" | "ecommerce" | "saas-analytics";
  accentColor: string;
  liveUrl: string;
  featured?: boolean;
}

export const projectCategories: ProjectCategory[] = [
  "All",
  "Web Platforms",
  "Mobile Apps",
  "Custom Software",
  "AI & Automation",
  "E-Commerce",
  "UI/UX & Branding",
];

export const projectsData: ProjectItem[] = [
  {
    id: "finpulse-treasury",
    title: "FinPulse Enterprise Treasury OS",
    client: "FinEdge Advisory",
    region: "Dubai, UAE",
    category: "Custom Software",
    summary: "Real-time multi-currency liquidity & automated risk compliance platform.",
    description:
      "Architected a secure institutional treasury management portal handling $1.4B+ in annualized multi-currency flows with live FX hedging telemetry, automated audit trails, and role-based executive approvals.",
    challenge:
      "Fragmented spreadsheets and legacy bank feeds caused 48-hour reporting delays and manual reconciliation errors across 14 regional subsidiaries.",
    solution:
      "Built a multi-tenant Next.js and Node.js microservices platform connected to SWIFT/open-banking APIs with PostgreSQL ledgering and sub-second anomaly alerts.",
    technologies: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "Redis", "AWS"],
    metrics: [
      { label: "Reconciliation Speed", value: "12x Faster" },
      { label: "System Uptime", value: "99.99%" },
      { label: "Annual Flow", value: "$1.4B+" },
    ],
    mockupType: "fintech",
    accentColor: "#0066FF",
    liveUrl: "https://finpulse-demo.visioninfotech.com",
    featured: true,
  },
  {
    id: "freightpulse-cloud",
    title: "FreightPulse Global Logistics Hub",
    client: "FreightPulse Logistics",
    region: "Chicago, USA",
    category: "Web Platforms",
    summary: "AI-assisted fleet dispatch, customs tracking & carrier portal.",
    description:
      "Transformed a legacy freight operations monolith into a real-time web application tracking 18,000+ active shipments across North America with live GPS telemetry, automated customs docs, and predictive ETA alerts.",
    challenge:
      "Dispatchers relied on manual phone updates and disconnected spreadsheets, causing delayed port handoffs and poor shipper visibility.",
    solution:
      "Engineered a WebSocket-powered Next.js command center with automated carrier webhooks, route-delay scoring, and instant shipper self-service tracking.",
    technologies: ["React", "Next.js", "Python", "FastAPI", "WebSockets", "Docker"],
    metrics: [
      { label: "Throughput Lift", value: "+42%" },
      { label: "Active Shipments", value: "18,500+" },
      { label: "Support Tickets", value: "-54%" },
    ],
    mockupType: "logistics",
    accentColor: "#0EA5E9",
    liveUrl: "https://freightpulse-demo.visioninfotech.com",
    featured: true,
  },
  {
    id: "medcare-mobile",
    title: "MedCare Connect Telehealth App",
    client: "MedCare Health Group",
    region: "London, UK",
    category: "Mobile Apps",
    summary: "HIPAA/GDPR-compliant iOS & Android video consultation & Rx platform.",
    description:
      "Designed and engineered cross-platform iOS and Android apps enabling encrypted HD video consultations, digital prescriptions, smart appointment triage, and Apple Health / Google Fit synchronization.",
    challenge:
      "Patients experienced high drop-off on clunky browser portals and lacked unified access to lab reports and follow-up scheduling.",
    solution:
      "Delivered a crisp React Native mobile experience with biometric login, WebRTC encrypted video rooms, instant push reminders, and integrated pharmacy routing.",
    technologies: ["React Native", "TypeScript", "WebRTC", "Node.js", "PostgreSQL", "Firebase"],
    metrics: [
      { label: "App Store Rating", value: "4.9 / 5" },
      { label: "Booking Conversion", value: "+68%" },
      { label: "Monthly Visits", value: "120K+" },
    ],
    mockupType: "healthcare",
    accentColor: "#2563EB",
    liveUrl: "https://medcare-demo.visioninfotech.com",
    featured: true,
  },
  {
    id: "nexus-rag-copilot",
    title: "NexusAI Legal & Ops Copilot",
    client: "LexBridge Partners",
    region: "Singapore",
    category: "AI & Automation",
    summary: "Enterprise RAG assistant & contract intelligence automation suite.",
    description:
      "Built a private VPC-hosted AI workflow that ingests contracts, compliance SOPs, and vendor agreements—delivering cited clause risk analysis, automated summaries, and Slack/ERP approval triggers.",
    challenge:
      "Operations and legal analysts spent 22+ hours weekly manually cross-checking NDA clauses and vendor SLAs across thousands of PDFs.",
    solution:
      "Implemented hybrid semantic + keyword pgvector search, LangGraph extraction agents with strict source citations, and automated CRM status updates.",
    technologies: ["Python", "LangGraph", "OpenAI", "pgvector", "Next.js", "FastAPI"],
    metrics: [
      { label: "Review Time Saved", value: "74%" },
      { label: "Citation Accuracy", value: "98.4%" },
      { label: "Docs Indexed", value: "240K+" },
    ],
    mockupType: "ai-copilot",
    accentColor: "#0284C7",
    liveUrl: "https://nexusai-demo.visioninfotech.com",
    featured: true,
  },
  {
    id: "velora-luxury-commerce",
    title: "Velora Global Headless Storefront",
    client: "Velora Retail Group",
    region: "New York, USA",
    category: "E-Commerce",
    summary: "Sub-second headless Next.js & Shopify Plus omnichannel retail platform.",
    description:
      "Re-platformed a multi-region fashion and lifestyle brand onto a custom headless Next.js storefront with instant Algolia visual search, multi-currency checkout, and real-time warehouse inventory sync.",
    challenge:
      "Slow 4.8s legacy theme load times during seasonal drops were costing high-intent mobile shoppers at checkout.",
    solution:
      "Engineered edge-cached product pages, optimistic slide-over cart, Apple/Google Pay express checkout, and automated loyalty tier sync.",
    technologies: ["Next.js", "Shopify Plus", "Tailwind CSS", "Stripe", "Algolia", "Vercel"],
    metrics: [
      { label: "Mobile Conversion", value: "+51%" },
      { label: "Page Load Speed", value: "0.7s" },
      { label: "Peak Uptime", value: "100%" },
    ],
    mockupType: "ecommerce",
    accentColor: "#1D4ED8",
    liveUrl: "https://velora-demo.visioninfotech.com",
  },
  {
    id: "quantumbench-design-system",
    title: "QuantumBench SaaS & Brand Identity",
    client: "QuantumBench Cloud",
    region: "Toronto, Canada",
    category: "UI/UX & Branding",
    summary: "Complete visual rebrand, design token architecture & telemetry UI.",
    description:
      "Partnered from Series A rebrand through full design-system delivery—creating a futuristic brand identity, 140+ Figma components in light/dark themes, and an intuitive cloud observability interface.",
    challenge:
      "Powerful backend telemetry suffered from fragmented legacy screens that confused new enterprise buyers during product demos.",
    solution:
      "Unified the brand around precision typography, cobalt telemetry accents, and a modular Figma-to-Tailwind token pipeline.",
    technologies: ["Figma", "Design Tokens", "React", "Tailwind CSS", "Framer Motion", "Storybook"],
    metrics: [
      { label: "Trial-to-Paid Lift", value: "+37%" },
      { label: "UI Dev Velocity", value: "2.4x" },
      { label: "NPS Score", value: "76" },
    ],
    mockupType: "saas-analytics",
    accentColor: "#0066FF",
    liveUrl: "https://quantumbench-demo.visioninfotech.com",
  },
];
