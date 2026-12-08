export type ServiceCategory =
  | "Engineering & Web"
  | "Mobile & Commerce"
  | "Design & Growth"
  | "AI, Strategy & Support";

export interface ServiceItem {
  slug: string;
  title: string;
  shortTitle: string;
  category: ServiceCategory;
  iconName:
    | "Globe"
    | "Smartphone"
    | "Code2"
    | "Palette"
    | "ShoppingBag"
    | "Megaphone"
    | "SearchCheck"
    | "PenTool"
    | "AppWindow"
    | "Briefcase"
    | "Bot"
    | "Wrench";
  tagline: string;
  shortDescription: string;
  heroDescription: string;
  overview: string;
  benefits: { title: string; description: string }[];
  features: string[];
  process: { step: string; title: string; detail: string }[];
  technologies: string[];
  deliverables: string[];
  timeline: string;
}

export const servicesData: ServiceItem[] = [
  {
    slug: "website-development",
    title: "Website Development",
    shortTitle: "Website Development",
    category: "Engineering & Web",
    iconName: "Globe",
    tagline: "High-speed corporate & marketing websites engineered for conversion.",
    shortDescription:
      "Responsive, SEO-optimized corporate websites and brand platforms built on Next.js with sub-second Core Web Vitals.",
    heroDescription:
      "We craft authoritative digital flagships that combine executive visual polish, lightning-fast performance, and clean semantic architecture to convert global visitors into enterprise clients.",
    overview:
      "Your website is your primary international sales engine. At Vision Infotech, we engineer custom websites from the ground up—no bloated page builders—using modern React, Next.js, and headless CMS workflows that score 95+ on Lighthouse and scale effortlessly across regions and languages.",
    benefits: [
      {
        title: "Sub-Second Page Speeds",
        description: "Edge caching, static generation, and optimized media deliver instant first-paint performance worldwide.",
      },
      {
        title: "Search-Engine Ready Core",
        description: "Clean HTML semantics, structured schema markup, and automated sitemaps baked into every route.",
      },
      {
        title: "Effortless Content Control",
        description: "Modular CMS components allow marketing teams to launch landing pages without developer bottlenecks.",
      },
      {
        title: "Enterprise Security & Accessibility",
        description: "WCAG 2.1 AA compliance, hardened headers, and zero vulnerable third-party plugin bloat.",
      },
    ],
    features: [
      "Custom responsive UI across mobile, tablet, and 4K displays",
      "Next.js App Router SSR/SSG & Edge CDN deployment",
      "Headless CMS integration (Sanity, Strapi, Contentful)",
      "Multi-language & multi-region localization architecture",
      "CRM, HubSpot, and lead-capture form automation",
      "Core Web Vitals optimization & accessibility audit",
    ],
    process: [
      { step: "01", title: "Discovery & IA", detail: "Audience mapping, sitemap architecture, and conversion funnel blueprint." },
      { step: "02", title: "Visual Design", detail: "High-fidelity Figma design system tailored to your brand identity." },
      { step: "03", title: "Clean Engineering", detail: "Component-driven TypeScript build with Framer Motion micro-interactions." },
      { step: "04", title: "QA & Global Launch", detail: "Cross-browser testing, SEO verification, and edge deployment." },
    ],
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion", "Sanity CMS"],
    deliverables: [
      "Production Next.js codebase",
      "Responsive component library",
      "Technical SEO & Schema setup",
      "Analytics & conversion tracking",
    ],
    timeline: "3 – 6 Weeks",
  },
  {
    slug: "mobile-app-development",
    title: "Mobile App Development",
    shortTitle: "Mobile Apps",
    category: "Mobile & Commerce",
    iconName: "Smartphone",
    tagline: "Native-feel iOS and Android apps built for retention and scale.",
    shortDescription:
      "End-to-end iOS, Android, and cross-platform mobile applications with offline sync, biometrics, and cloud APIs.",
    heroDescription:
      "Deliver intuitive, high-performance mobile experiences across iOS and Android—engineered with smooth 60fps animations, secure authentication, and resilient cloud synchronization.",
    overview:
      "Whether launching a consumer fintech wallet, an on-demand marketplace, or an enterprise field-operations app, Vision Infotech handles architecture, native integrations, App Store & Play Store compliance, and telemetry monitoring from concept to launch.",
    benefits: [
      {
        title: "Unified Cross-Platform Velocity",
        description: "React Native and Flutter codebases reduce time-to-market by up to 40% without sacrificing native fluidity.",
      },
      {
        title: "Offline-First Reliability",
        description: "Local encrypted storage and conflict-free background sync keep users productive even on spotty networks.",
      },
      {
        title: "Bank-Grade Security",
        description: "Biometric FaceID/TouchID auth, certificate pinning, and encrypted token storage built in.",
      },
      {
        title: "App Store Release Management",
        description: "Full guidance through Apple App Store Review and Google Play Console compliance.",
      },
    ],
    features: [
      "iOS & Android builds via React Native, Flutter, or Swift/Kotlin",
      "Push notifications, deep linking & real-time WebSockets",
      "Payment gateways (Stripe, Apple Pay, Google Pay, Razorpay)",
      "GPS geolocation, maps & live tracking telemetry",
      "Crashlytics, analytics & automated OTA updates",
      "CI/CD mobile release pipelines via Fastlane",
    ],
    process: [
      { step: "01", title: "Product Blueprint", detail: "User flows, device matrix, and offline/API architecture design." },
      { step: "02", title: "Mobile UX Prototyping", detail: "Interactive mobile prototypes validated for thumb ergonomics." },
      { step: "03", title: "App & API Engineering", detail: "Parallel mobile client and cloud backend sprint execution." },
      { step: "04", title: "Store Submission", detail: "Device lab QA, security hardening, and store publishing." },
    ],
    technologies: ["React Native", "Flutter", "Swift", "Kotlin", "Node.js", "Firebase"],
    deliverables: [
      "iOS & Android production builds",
      "REST/GraphQL backend APIs",
      "Automated test suite",
      "Store metadata & release pipeline",
    ],
    timeline: "6 – 12 Weeks",
  },
  {
    slug: "custom-software-development",
    title: "Custom Software Development",
    shortTitle: "Custom Software",
    category: "Engineering & Web",
    iconName: "Code2",
    tagline: "Bespoke enterprise systems tailored to your exact operational workflows.",
    shortDescription:
      "Mission-critical ERP, CRM, billing engines, and distributed backend systems engineered for complex business logic.",
    heroDescription:
      "Off-the-shelf tools force your teams into rigid workarounds. We architect custom software platforms built around your competitive advantages, compliance requirements, and legacy integrations.",
    overview:
      "Vision Infotech designs and builds full-scale custom enterprise software—from multi-tenant SaaS products and automated supply-chain portals to legacy monolith modernization—backed by automated testing and clean domain-driven design.",
    benefits: [
      {
        title: "Zero Licensing Lock-In",
        description: "Own 100% of your intellectual property with zero per-seat vendor pricing escalations.",
      },
      {
        title: "Seamless Legacy Integration",
        description: "Connect smoothly with SAP, Salesforce, Oracle, internal ERPs, and third-party webhooks.",
      },
      {
        title: "Audit-Ready Compliance",
        description: "Role-based access control (RBAC), immutable audit logs, and encryption at rest and in transit.",
      },
      {
        title: "Built to Evolve",
        description: "Modular domain architecture makes adding future modules, regions, or AI capabilities effortless.",
      },
    ],
    features: [
      "Domain-driven microservices & modular monolith architecture",
      "Enterprise RBAC, SSO (SAML / OAuth 2.0 / OIDC)",
      "High-throughput PostgreSQL & event-driven queues",
      "Automated PDF reporting, invoicing & workflow engines",
      "Legacy data migration with zero data loss",
      "Comprehensive OpenAPI docs & integration test suites",
    ],
    process: [
      { step: "01", title: "Systems Analysis", detail: "Stakeholder workshops, workflow audits, and architecture RFC." },
      { step: "02", title: "Core Foundation", detail: "Database schema, security model, and CI/CD infrastructure." },
      { step: "03", title: "Iterative Delivery", detail: "Two-week sprints with UAT checkpoints and automated tests." },
      { step: "04", title: "Rollout & Handover", detail: "Data migration, team training, and SLA support transition." },
    ],
    technologies: ["TypeScript", "Node.js", "Python", "PostgreSQL", "Docker", "AWS"],
    deliverables: [
      "Custom software platform & source code",
      "Technical architecture documentation",
      "Automated unit & E2E tests",
      "Admin & operations runbook",
    ],
    timeline: "8 – 20 Weeks",
  },
  {
    slug: "ui-ux-design",
    title: "UI/UX Design",
    shortTitle: "UI/UX Design",
    category: "Design & Growth",
    iconName: "Palette",
    tagline: "Human-centered product design that turns complexity into clarity.",
    shortDescription:
      "Research-backed UX architecture, interactive Figma prototypes, and scalable multi-brand design systems.",
    heroDescription:
      "Great software feels effortless. Our senior product designers pair behavioral UX research with precision visual craft to increase onboarding completion, task velocity, and brand authority.",
    overview:
      "Whether designing a complex B2B analytics workspace or reimagining a consumer mobile experience, Vision Infotech bridges user empathy and engineering feasibility—delivering token-driven Figma design systems ready for immediate frontend implementation.",
    benefits: [
      {
        title: "Higher Activation & Retention",
        description: "Friction-free onboarding and clear information hierarchy measurably lift product adoption.",
      },
      {
        title: "Developer-Ready Design Systems",
        description: "Tokenized typography, spacing, light/dark modes, and component variants eliminate handoff guesswork.",
      },
      {
        title: "Validated Before Coding",
        description: "Clickable prototypes catch usability gaps early, saving 3x–5x in engineering rework.",
      },
      {
        title: "Inclusive Accessibility",
        description: "High-contrast palettes, keyboard flows, and WCAG AA contrast ratios baked in from sketch one.",
      },
    ],
    features: [
      "User interviews, journey mapping & competitive UX audits",
      "Low-to-high fidelity wireframing & information architecture",
      "Interactive Figma prototypes with micro-interaction specs",
      "Full light & dark mode design token libraries",
      "SaaS dashboard, mobile app & responsive web UI design",
      "Usability testing & heuristic conversion optimization",
    ],
    process: [
      { step: "01", title: "UX Research", detail: "User personas, task flows, and heuristic friction analysis." },
      { step: "02", title: "Wireframes", detail: "Structural layouts validating hierarchy and core navigation." },
      { step: "03", title: "Visual System", detail: "High-craft UI screens, states, and responsive breakpoints." },
      { step: "04", title: "Dev Handoff", detail: "Annotated Figma tokens, assets, and designer-engineer pairing." },
    ],
    technologies: ["Figma", "Design Tokens", "Prototyping", "WCAG 2.1", "Motion Specs", "Tailwind Ready"],
    deliverables: [
      "Complete Figma design system",
      "Interactive clickable prototype",
      "Component & state specifications",
      "Responsive asset kit",
    ],
    timeline: "2 – 5 Weeks",
  },
  {
    slug: "ecommerce-development",
    title: "E-commerce Development",
    shortTitle: "E-Commerce",
    category: "Mobile & Commerce",
    iconName: "ShoppingBag",
    tagline: "Conversion-engineered storefronts and headless commerce engines.",
    shortDescription:
      "Custom Shopify Plus, headless Next.js commerce, B2B wholesale portals, and global multi-currency checkout systems.",
    heroDescription:
      "We build high-converting digital storefronts engineered to maximize average order value, streamline checkout velocity, and integrate seamlessly with global inventory, ERP, and fulfillment systems.",
    overview:
      "From direct-to-consumer flagship stores to multi-vendor marketplaces and B2B wholesale portals, Vision Infotech combines conversion psychology with rock-solid payment security and real-time inventory synchronization.",
    benefits: [
      {
        title: "Frictionless Checkout Conversion",
        description: "One-page checkout, digital wallets, and sub-second product filtering reduce cart abandonment.",
      },
      {
        title: "Multi-Currency & Tax Ready",
        description: "Sell globally with localized currencies, automated GST/VAT calculation, and regional shipping rules.",
      },
      {
        title: "Real-Time ERP & Inventory Sync",
        description: "Bi-directional sync with warehouses, POS, and fulfillment partners prevents overselling.",
      },
      {
        title: "AI Merchandising & Search",
        description: "Smart product recommendations, faceted instant search, and automated upsell bundles.",
      },
    ],
    features: [
      "Headless Next.js + Shopify Plus / WooCommerce / Custom builds",
      "Global payment gateways (Stripe, Razorpay, PayPal, Klarna)",
      "Multi-vendor marketplace & B2B tiered pricing portals",
      "Subscription & recurring billing engine integration",
      "Automated cart recovery, loyalty & CRM sync",
      "High-traffic flash-sale load resilience",
    ],
    process: [
      { step: "01", title: "Commerce Strategy", detail: "Catalog modeling, payment/tax rules, and conversion audit." },
      { step: "02", title: "Storefront UX", detail: "High-converting PDP, mega-menu, and rapid cart drawer design." },
      { step: "03", title: "Platform Build", detail: "Storefront engineering, ERP webhooks, and payment setup." },
      { step: "04", title: "Conversion Launch", detail: "Load testing, analytics funnels, and live checkout verification." },
    ],
    technologies: ["Next.js Commerce", "Shopify Plus", "Stripe", "PostgreSQL", "Algolia", "Redis"],
    deliverables: [
      "Custom responsive storefront",
      "Admin & order management portal",
      "Payment & shipping integrations",
      "GA4 enhanced e-commerce tracking",
    ],
    timeline: "4 – 10 Weeks",
  },
  {
    slug: "digital-marketing",
    title: "Digital Marketing",
    shortTitle: "Digital Marketing",
    category: "Design & Growth",
    iconName: "Megaphone",
    tagline: "Data-driven acquisition campaigns that compound qualified pipeline.",
    shortDescription:
      "Performance PPC, LinkedIn B2B demand generation, social growth, and full-funnel conversion rate optimization.",
    heroDescription:
      "Great technology deserves market traction. Our growth strategists combine performance media, precision audience targeting, and revenue attribution to turn ad spend into predictable SQLs and revenue.",
    overview:
      "Vision Infotech approaches digital marketing with an engineer's rigor—tracking every click, impression, and landing page variant against real CRM pipeline metrics rather than vanity impressions.",
    benefits: [
      {
        title: "Lower Customer Acquisition Cost",
        description: "Continuous A/B testing of creatives, audiences, and landing pages systematically trims wasted ad spend.",
      },
      {
        title: "Full-Funnel Attribution",
        description: "Server-side conversion tracking links ad campaigns directly to qualified leads and closed deals.",
      },
      {
        title: "B2B & B2C Channel Mastery",
        description: "Tailored playbooks across Google Ads, Meta, LinkedIn ABM, and lifecycle email automation.",
      },
      {
        title: "Transparent Live Dashboards",
        description: "Real-time reporting on ROAS, CPL, CAC, and pipeline velocity—zero guesswork.",
      },
    ],
    features: [
      "Google Search, Display & Performance Max campaign management",
      "LinkedIn B2B Account-Based Marketing (ABM) & lead gen",
      "Meta & Instagram high-intent retargeting funnels",
      "Landing page CRO & multivariate split testing",
      "Email lifecycle automation & HubSpot/Mailchimp flows",
      "Server-side tracking (GTM, GA4, Meta CAPI)",
    ],
    process: [
      { step: "01", title: "Funnel Audit", detail: "Channel benchmark, ICP profiling, and tracking instrumentation." },
      { step: "02", title: "Campaign Architecture", detail: "Ad copy, visual creatives, and dedicated conversion pages." },
      { step: "03", title: "Launch & Optimize", detail: "Weekly bid tuning, negative keyword pruning, and split tests." },
      { step: "04", title: "Scale Winners", detail: "Reallocate budget toward highest-ROAS cohorts and channels." },
    ],
    technologies: ["Google Ads", "Meta CAPI", "LinkedIn ABM", "GA4", "HubSpot", "Looker Studio"],
    deliverables: [
      "Full-funnel growth roadmap",
      "Campaign creative & copy suite",
      "Server-side conversion tracking",
      "Bi-weekly ROI performance reports",
    ],
    timeline: "Ongoing / Monthly Sprints",
  },
  {
    slug: "seo-services",
    title: "SEO Services",
    shortTitle: "SEO Services",
    category: "Design & Growth",
    iconName: "SearchCheck",
    tagline: "Technical SEO and authority content that win page-one rankings.",
    shortDescription:
      "Technical site audits, Core Web Vitals optimization, schema engineering, and high-intent organic growth strategies.",
    heroDescription:
      "Sustainable organic visibility requires more than keywords. We combine deep technical crawl optimization, structured data engineering, and authoritative content architecture to capture high-intent global search traffic.",
    overview:
      "Because Vision Infotech is an engineering-first company, our SEO specialists work directly at the code and architecture level—fixing JavaScript rendering bottlenecks, canonical traps, Core Web Vitals, and semantic topic clusters that elevate domain authority.",
    benefits: [
      {
        title: "Compounding Organic Pipeline",
        description: "Capture high-intent buyers actively searching for your solutions without paying per click.",
      },
      {
        title: "Engineering-Level Technical SEO",
        description: "Resolve crawl budget waste, CWV latency, structured JSON-LD schema, and indexation issues cleanly.",
      },
      {
        title: "Local & International Reach",
        description: "Multi-region hreflang strategy and Google Business Profile optimization for global and local markets.",
      },
      {
        title: "AI-Search (GEO) Readiness",
        description: "Authoritative entity structuring so your brand surfaces in both classic SERPs and AI answer engines.",
      },
    ],
    features: [
      "Comprehensive 100-point technical SEO & crawlability audit",
      "Keyword intent mapping & competitor gap intelligence",
      "JSON-LD structured schema & OpenGraph implementation",
      "Core Web Vitals (LCP, INP, CLS) performance remediation",
      "Programmatic SEO & pillar-cluster content architecture",
      "Ethical digital PR & high-authority backlink outreach",
    ],
    process: [
      { step: "01", title: "Technical Audit", detail: "Crawl diagnostics, log analysis, and indexation baseline." },
      { step: "02", title: "On-Page & Speed", detail: "Metadata, internal linking, schema, and Core Web Vitals fixes." },
      { step: "03", title: "Content Authority", detail: "Commercial landing pages and expert topic cluster rollout." },
      { step: "04", title: "Rank & Revenue", detail: "Monthly keyword movement, traffic, and lead attribution tracking." },
    ],
    technologies: ["Search Console", "Ahrefs", "Screaming Frog", "JSON-LD", "Lighthouse", "GA4"],
    deliverables: [
      "Technical SEO remediation report",
      "Keyword & content roadmap",
      "Schema & metadata implementation",
      "Monthly ranking & conversion metrics",
    ],
    timeline: "3 – 6 Months Compounding",
  },
  {
    slug: "graphic-design-branding",
    title: "Graphic Design & Branding",
    shortTitle: "Branding & Design",
    category: "Design & Growth",
    iconName: "PenTool",
    tagline: "Distinctive visual identities engineered to command global trust.",
    shortDescription:
      "Brand identity systems, corporate logos, pitch decks, marketing collateral, and cohesive visual guidelines.",
    heroDescription:
      "First impressions close enterprise doors before a word is spoken. We craft sharp, memorable brand identities, visual guidelines, and executive pitch assets that elevate your company alongside global industry leaders.",
    overview:
      "From foundational logo architecture and typography systems to investor pitch decks, social media kits, and exhibition graphics, Vision Infotech builds cohesive visual languages that stay unmistakably yours across print and digital.",
    benefits: [
      {
        title: "Instant Market Credibility",
        description: "Look like an established category leader from your website header to your Series A pitch deck.",
      },
      {
        title: "Consistent Brand Execution",
        description: "Comprehensive brand books ensure internal teams and partners never drift off-brand.",
      },
      {
        title: "Print & Digital Precision",
        description: "Vector-perfect deliverables calibrated for 4K screens, dark/light surfaces, and commercial print.",
      },
      {
        title: "Sales-Enabling Assets",
        description: "Cohesive brochures, case-study templates, and social visuals empower your sales team immediately.",
      },
    ],
    features: [
      "Primary & secondary logo systems + monochrome/dark variants",
      "Color palette, typography hierarchy & iconography guidelines",
      "Comprehensive Brand Identity Book (PDF & Figma)",
      "Investor pitch decks & enterprise capability presentations",
      "Social media templates, event banners & digital ad kits",
      "Print collateral: stationery, packaging & corporate brochures",
    ],
    process: [
      { step: "01", title: "Brand Positioning", detail: "Market differentiation, moodboards, and visual territory exploration." },
      { step: "02", title: "Identity Concepts", detail: "Distinctive logo and typography directions tested at every scale." },
      { step: "03", title: "System Expansion", detail: "Color systems, graphic motifs, and real-world brand mockups." },
      { step: "04", title: "Brand Book Delivery", detail: "Vector masters (SVG/EPS/AI) and usage documentation." },
    ],
    technologies: ["Illustrator", "Figma", "Photoshop", "InDesign", "Vector Systems", "Print CMYK"],
    deliverables: [
      "Vector logo suite (SVG, PNG, EPS)",
      "Complete Brand Guidelines Book",
      "Pitch deck & corporate stationery",
      "Social & marketing template kit",
    ],
    timeline: "2 – 4 Weeks",
  },
  {
    slug: "web-application-development",
    title: "Web Application Development",
    shortTitle: "Web Applications",
    category: "Engineering & Web",
    iconName: "AppWindow",
    tagline: "Interactive, real-time SaaS & cloud web applications built for power users.",
    shortDescription:
      "Multi-tenant SaaS platforms, analytics portals, customer dashboards, and real-time collaborative web apps.",
    heroDescription:
      "We engineer rich, desktop-caliber web applications in the browser—featuring real-time collaboration, role-based workspaces, complex data visualizations, and elastic cloud scalability.",
    overview:
      "Modern SaaS and enterprise portals demand sub-50ms UI responsiveness, resilient state management, and rock-solid API security. Vision Infotech architects web applications with Next.js, React, TypeScript, and scalable Node.js/Python backends.",
    benefits: [
      {
        title: "Multi-Tenant SaaS Readiness",
        description: "Organization workspaces, team invitations, metered billing, and strict tenant data isolation.",
      },
      {
        title: "Real-Time Data & Telemetry",
        description: "Live WebSockets, streaming updates, and interactive charts keep decision-makers synchronized.",
      },
      {
        title: "Keyboard-First Productivity",
        description: "Command palettes, optimistic UI updates, and bulk actions built for high-frequency power users.",
      },
      {
        title: "Cloud Auto-Scaling",
        description: "Stateless containers and connection pooling handle sudden traffic surges cleanly.",
      },
    ],
    features: [
      "Single-page & hybrid SSR web app architecture",
      "Multi-tenant RBAC, SSO & Stripe subscription billing",
      "Interactive dashboards, tables, exports & live charts",
      "Real-time notifications via WebSockets / Server-Sent Events",
      "File uploads, background job queues & webhook processing",
      "End-to-end Playwright & Vitest automated coverage",
    ],
    process: [
      { step: "01", title: "Product Architecture", detail: "Tenant model, state flows, and API contract specification." },
      { step: "02", title: "UI System & Flows", detail: "Dense, scannable application screens and state handling." },
      { step: "03", title: "Full-Stack Sprints", detail: "Frontend, backend, auth, and billing built in tight iterations." },
      { step: "04", title: "Hardening & Scale", detail: "Load testing, observability alerts, and production launch." },
    ],
    technologies: ["Next.js", "React", "TypeScript", "Node.js", "PostgreSQL", "Redis"],
    deliverables: [
      "Production SaaS web application",
      "Multi-tenant auth & billing integration",
      "CI/CD & monitoring dashboards",
      "API & developer documentation",
    ],
    timeline: "6 – 14 Weeks",
  },
  {
    slug: "it-consulting",
    title: "IT Consulting",
    shortTitle: "IT Consulting",
    category: "AI, Strategy & Support",
    iconName: "Briefcase",
    tagline: "Executive technology advisory, cloud strategy, and architecture governance.",
    shortDescription:
      "Digital transformation roadmaps, cloud cost optimization, security audits, and fractional CTO leadership.",
    heroDescription:
      "Make high-stakes technology decisions with clarity. Our principal architects and fractional CTOs help leadership teams modernize legacy stacks, reduce cloud burn, and de-risk complex engineering initiatives.",
    overview:
      "Every misaligned architecture choice costs months of velocity. Vision Infotech conducts deep technical due diligence, cloud cost and security assessments, vendor evaluations, and phased transformation roadmaps tailored to your business P&L.",
    benefits: [
      {
        title: "25%–45% Cloud Cost Reduction",
        description: "Right-sizing compute, caching bottlenecks, and database tuning deliver immediate AWS/Azure savings.",
      },
      {
        title: "De-Risked Technical Roadmaps",
        description: "Clear build-vs-buy analysis and phased migration plans prevent costly mid-project pivots.",
      },
      {
        title: "M&A Technical Due Diligence",
        description: "Objective codebase, security, and scalability audits for investors and executive boards.",
      },
      {
        title: "Team & Process Elevation",
        description: "Upgrade engineering velocity with CI/CD best practices, code review standards, and agile governance.",
      },
    ],
    features: [
      "Architecture review & scalability bottleneck diagnostics",
      "Cloud migration strategy (On-prem to AWS / Azure / GCP)",
      "Cybersecurity posture, OWASP & compliance readiness assessment",
      "Build-vs-buy & third-party vendor evaluation",
      "Fractional CTO advisory & engineering hiring support",
      "FinOps cloud billing optimization & SLA governance",
    ],
    process: [
      { step: "01", title: "Stakeholder Alignment", detail: "Clarify business KPIs, growth horizon, and budget constraints." },
      { step: "02", title: "Deep Technical Audit", detail: "Inspect codebase, infra, security posture, and delivery metrics." },
      { step: "03", title: "Strategic Roadmap", detail: "Prioritized 90-day and 12-month execution blueprint." },
      { step: "04", title: "Guided Execution", detail: "Architecture oversight alongside your team or our delivery pods." },
    ],
    technologies: ["AWS", "Azure", "Kubernetes", "Terraform", "OWASP", "SOC2 Readiness"],
    deliverables: [
      "Executive Architecture Assessment",
      "Cloud Cost & Security Audit",
      "Phased Modernization Roadmap",
      "Ongoing Advisory Cadence",
    ],
    timeline: "2 – 4 Weeks Advisory",
  },
  {
    slug: "ai-automation-solutions",
    title: "AI & Automation Solutions",
    shortTitle: "AI & Automation",
    category: "AI, Strategy & Support",
    iconName: "Bot",
    tagline: "Production AI agents, RAG knowledge systems, and workflow automation.",
    shortDescription:
      "Custom LLM assistants, enterprise RAG search, document processing pipelines, and intelligent RPA workflows.",
    heroDescription:
      "Turn manual operational bottlenecks into autonomous workflows. We engineer secure, hallucination-mitigated AI systems, internal knowledge copilots, and cross-platform automations grounded in your proprietary data.",
    overview:
      "Vision Infotech delivers production-grade AI beyond simple chat wrappers—integrating retrieval-augmented generation (RAG), deterministic guardrails, tool-calling agents, and human-in-the-loop approval flows with full enterprise data privacy.",
    benefits: [
      {
        title: "60%+ Reduction in Manual Ops",
        description: "Automate invoice extraction, ticket triage, CRM enrichment, and compliance checks around the clock.",
      },
      {
        title: "Private & Grounded Intelligence",
        description: "Your proprietary documents stay isolated in your VPC with strict citation grounding and access controls.",
      },
      {
        title: "Observable & Eval-Tested",
        description: "Built-in accuracy benchmarks, latency tracking, and fallback routing prevent unreliable outputs.",
      },
      {
        title: "Seamless Tool Integration",
        description: "Connect AI workflows directly to Slack, Teams, Salesforce, ERP databases, and support desks.",
      },
    ],
    features: [
      "Enterprise RAG chatbots over PDFs, Confluence & SQL databases",
      "Autonomous multi-step AI agents with tool/API execution",
      "Intelligent Document Processing (OCR + LLM extraction)",
      "Customer support triage & multilingual AI helpdesks",
      "Workflow automation via Python, n8n, Zapier & custom webhooks",
      "Prompt evaluation, guardrails & token-cost optimization",
    ],
    process: [
      { step: "01", title: "ROI Use-Case Mapping", detail: "Identify high-impact repetitive workflows and data sources." },
      { step: "02", title: "Prototype & Evals", detail: "Validate accuracy, latency, and grounding on real sample data." },
      { step: "03", title: "Production Pipeline", detail: "Vector indexing, guardrails, RBAC, and API integration." },
      { step: "04", title: "Monitor & Refine", detail: "Continuous eval telemetry, feedback loops, and cost tuning." },
    ],
    technologies: ["OpenAI", "LangGraph", "Python", "FastAPI", "pgvector", "n8n"],
    deliverables: [
      "Custom AI agent / RAG pipeline",
      "Evaluation & guardrail test suite",
      "Enterprise tool integrations",
      "Telemetry & cost dashboard",
    ],
    timeline: "4 – 10 Weeks",
  },
  {
    slug: "website-maintenance-support",
    title: "Website Maintenance & Support",
    shortTitle: "Maintenance & Support",
    category: "AI, Strategy & Support",
    iconName: "Wrench",
    tagline: "Proactive 24/7 monitoring, security patching, and SLA engineering care.",
    shortDescription:
      "Continuous uptime monitoring, security updates, performance tuning, backups, and dedicated monthly enhancement hours.",
    heroDescription:
      "Digital platforms require continuous care to stay fast, secure, and competitive. Our dedicated SLA support engineers safeguard your uptime, patch vulnerabilities proactively, and ship ongoing feature enhancements.",
    overview:
      "Never worry about midnight outages, expired SSL certificates, dependency vulnerabilities, or slow page bloat. Vision Infotech acts as your always-on reliability team with guaranteed response SLAs and transparent monthly health reporting.",
    benefits: [
      {
        title: "24/7 Uptime & Incident Response",
        description: "Automated health checks alert our engineers within seconds—often resolving issues before users notice.",
      },
      {
        title: "Zero-Vulnerability Hygiene",
        description: "Scheduled framework, package, and OS security patching plus malware and DDoS hardening.",
      },
      {
        title: "Predictable Retainer Flexibility",
        description: "Use monthly engineering hours for UI updates, new landing pages, or speed optimizations.",
      },
      {
        title: "Automated Offsite Backups",
        description: "Daily encrypted database and asset snapshots with verified one-click point-in-time recovery.",
      },
    ],
    features: [
      "24/7/365 uptime, SSL & synthetic transaction monitoring",
      "Scheduled dependency, CMS & security vulnerability patching",
      "Daily encrypted automated backups & disaster recovery drills",
      "Monthly Core Web Vitals & database performance tuning",
      "Dedicated enhancement hours for new sections & bug fixes",
      "Detailed monthly SLA, uptime & security audit reports",
    ],
    process: [
      { step: "01", title: "Health Onboarding", detail: "Full site audit, backup verification, and monitoring setup." },
      { step: "02", title: "Security Baseline", detail: "Apply pending patches, WAF rules, and staging mirrors." },
      { step: "03", title: "Continuous Watch", detail: "24/7 automated alerts paired with proactive weekly checks." },
      { step: "04", title: "Monthly Reporting", detail: "Executive summary of uptime, updates, and shipped improvements." },
    ],
    technologies: ["Next.js", "Vercel / AWS", "Cloudflare", "Sentry", "Datadog", "GitHub Actions"],
    deliverables: [
      "24/7 uptime & error alerting",
      "Guaranteed SLA response times",
      "Automated daily backup vault",
      "Monthly health & security report",
    ],
    timeline: "Flexible Monthly SLA",
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return servicesData.find((s) => s.slug === slug);
}
