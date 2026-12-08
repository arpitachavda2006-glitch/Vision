import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Compass,
  Eye,
  Globe2,
  Handshake,
  Lock,
  Rocket,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { companyInfo, impactStats } from "@/data/site";
import { AnimatedCounter } from "@/components/AnimatedCounter";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about VISION INFOTECH (Viztech Soft Solutions Pvt. Ltd.) — our mission, vision, values, global engineering expertise, and why international enterprises trust our software delivery.",
};

const values = [
  {
    title: "Engineering Integrity",
    description:
      "We never ship fragile shortcuts. Every system is architected for readability, security, automated testability, and long-term maintainability.",
    Icon: ShieldCheck,
  },
  {
    title: "Radical Transparency",
    description:
      "Live staging links, shared Jira/Linear sprint velocity, and honest architectural trade-offs keep stakeholders informed at every milestone.",
    Icon: Compass,
  },
  {
    title: "Security & IP Ownership",
    description:
      "Strict NDA governance, zero-trust cloud defaults, and 100% client source-code ownership protect your competitive moat.",
    Icon: Lock,
  },
  {
    title: "Measurable Business Impact",
    description:
      "Technology is only valuable when it moves business KPIs—faster checkout, lower ops cost, higher organic pipeline, or stronger retention.",
    Icon: Rocket,
  },
];

const expertiseDomains = [
  {
    domain: "FinTech & Treasury Platforms",
    detail: "Real-time payment orchestration, KYC onboarding, audit-ready ledgers, and multi-currency portals.",
  },
  {
    domain: "SaaS & Multi-Tenant Cloud",
    detail: "Enterprise billing, RBAC/SSO authentication, analytics telemetry, and auto-scaling microservices.",
  },
  {
    domain: "AI Agents & Process Automation",
    detail: "Private VPC RAG knowledge search, document extraction pipelines, and intelligent support workflows.",
  },
  {
    domain: "Headless Retail & E-Commerce",
    detail: "Sub-second omnichannel storefronts, ERP inventory synchronization, and global checkout conversion.",
  },
  {
    domain: "HealthTech & Telemedicine",
    detail: "HIPAA/GDPR-aligned video consultation apps, encrypted patient records, and wearable integrations.",
  },
  {
    domain: "Digital Growth & Brand Authority",
    detail: "Executive visual identities, design systems, technical SEO architecture, and B2B demand generation.",
  },
];

const trustPillars = [
  "Dedicated senior architects assigned to every engagement",
  "Bi-weekly sprint demos with live staging deployments",
  "OWASP Top-10 security checks and automated CI/CD gates",
  "Flexible timezone overlap across US, UK, UAE, and APAC",
  "Comprehensive documentation and smooth internal team handover",
  "Guaranteed 24/7 post-launch SLA maintenance options",
];

export default function AboutPage() {
  return (
    <div>
      {/* Page Hero */}
      <section className="relative overflow-hidden border-b border-border-subtle bg-surface py-16 sm:py-24">
        <div className="tech-grid-bg pointer-events-none absolute inset-0 opacity-70" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-widest text-blue-600 dark:text-sky-400">
              About VISION INFOTECH
            </p>
            <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl">
              Engineering Global Digital Infrastructure With Precision
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
              Operating under <strong className="text-foreground">{companyInfo.legalName}</strong>,{" "}
              <strong className="text-foreground">VISION INFOTECH</strong> is an international IT solutions and software development firm dedicated to helping organizations turn ambitious ideas into durable, category-leading digital products.
            </p>
          </div>

          {/* Animated Metrics Strip */}
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {impactStats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-border-subtle bg-surface-elevated p-6 shadow-sm"
              >
                <p className="text-3xl font-extrabold text-blue-600 dark:text-sky-400">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </p>
                <p className="mt-1 text-sm font-bold text-foreground">{stat.label}</p>
                <p className="mt-1 text-xs text-muted-foreground">{stat.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-2">
            <div className="blue-glow-card rounded-3xl border border-blue-500/25 bg-surface-elevated p-8 sm:p-10">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#084298] to-[#1D6FE8] text-white">
                <Rocket className="h-6 w-6" />
              </div>
              <h2 className="mt-5 text-2xl font-bold text-foreground">Our Mission</h2>
              <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                To empower global businesses of every size with enterprise-grade software engineering, intuitive design, and practical AI automation—delivered transparently, on schedule, and engineered for measurable growth.
              </p>
            </div>

            <div className="blue-glow-card rounded-3xl border border-blue-500/25 bg-surface-elevated p-8 sm:p-10">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-slate-900 to-blue-700 text-white dark:from-sky-500 dark:to-blue-600">
                <Eye className="h-6 w-6" />
              </div>
              <h2 className="mt-5 text-2xl font-bold text-foreground">Our Vision</h2>
              <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                To be the most trusted international technology partner for organizations navigating digital transformation—recognized globally for architectural excellence, ethical engineering, and long-term client impact.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="border-y border-border-subtle bg-surface py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-blue-600 dark:text-sky-400">
              How We Operate
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Core Principles Behind Every Line of Code
            </h2>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {values.map(({ title, description, Icon }) => (
              <div
                key={title}
                className="rounded-2xl border border-border-subtle bg-surface-elevated p-6"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-950/70 dark:text-sky-400">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-lg font-bold text-foreground">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Expertise */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-widest text-blue-600 dark:text-sky-400">
                Domain &amp; Technical Expertise
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Deep Industry Capabilities
              </h2>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:underline dark:text-sky-400"
            >
              <span>Explore Our 12 Services</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {expertiseDomains.map((item) => (
              <div
                key={item.domain}
                className="rounded-2xl border border-border-subtle bg-surface-elevated p-6 transition hover:border-blue-500/40"
              >
                <div className="flex items-center gap-2 text-blue-600 dark:text-sky-400">
                  <Sparkles className="h-4 w-4" />
                  <h3 className="text-base font-bold text-foreground">{item.domain}</h3>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Clients Should Trust Vision Infotech + Global Hubs */}
      <section className="border-t border-border-subtle bg-surface py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-3.5 py-1 text-xs font-semibold text-blue-600 dark:bg-blue-950/60 dark:text-sky-400">
                <Handshake className="h-3.5 w-3.5" />
                <span>Why Clients Trust Vision Infotech</span>
              </div>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Built for Long-Term International Partnerships
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                With a 98% client retention rate, our engagements do not end at launch. Clients rely on us as an extension of their executive engineering leadership—from initial architecture through multi-year scale.
              </p>

              <ul className="mt-6 space-y-3">
                {trustPillars.map((pillar) => (
                  <li key={pillar} className="flex items-start gap-2.5 text-sm text-foreground">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-600 dark:text-sky-400" />
                    <span>{pillar}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/contact?intent=quote"
                  className="btn-primary-brand inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold transition"
                >
                  <span>Partner With Us</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/portfolio"
                  className="inline-flex items-center gap-2 rounded-xl border border-border-subtle bg-surface-elevated px-5 py-3 text-sm font-semibold text-foreground transition hover:border-blue-500/40"
                >
                  <span>See Client Results</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-3xl border border-border-subtle bg-surface-elevated p-6 shadow-sm sm:p-8">
                <div className="flex items-center justify-between border-b border-border-subtle pb-4">
                  <div className="flex items-center gap-2">
                    <Globe2 className="h-5 w-5 text-blue-600 dark:text-sky-400" />
                    <h3 className="text-lg font-bold text-foreground">Global Delivery Footprint</h3>
                  </div>
                  <Award className="h-5 w-5 text-blue-600 dark:text-sky-400" />
                </div>

                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  {companyInfo.globalHubs.map((hub) => (
                    <div
                      key={hub.region}
                      className="rounded-2xl border border-border-subtle bg-surface p-4"
                    >
                      <p className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-sky-400">
                        {hub.region}
                      </p>
                      <p className="mt-1 text-base font-bold text-foreground">{hub.city}</p>
                      <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                        {hub.focus}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
