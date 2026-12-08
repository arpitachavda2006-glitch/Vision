"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Activity,
  ArrowRight,
  CheckCircle2,
  Cpu,
  ExternalLink,
  Globe,
  Layers,
  Quote,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";
import {
  companyInfo,
  impactStats,
  techCategories,
  testimonials,
  whyChooseUs,
} from "@/data/site";
import { servicesData } from "@/data/services";
import { projectsData, type ProjectItem } from "@/data/projects";
import { HeroBackground } from "@/components/HeroBackground";
import { AnimatedCounter } from "@/components/AnimatedCounter";
import { ServiceIcon } from "@/components/ServiceIcon";
import { ProjectMockup } from "@/components/ProjectMockup";
import { LiveDemoModal } from "@/components/LiveDemoModal";

const whyIcons = {
  ShieldCheck,
  Zap,
  Layers,
  Cpu,
  Activity,
  Globe,
};

export function HomeClient() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const featuredProjects = projectsData.filter((p) => p.featured).slice(0, 4);

  return (
    <div className="relative">
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden border-b border-border-subtle/70 pt-14 pb-20 sm:pt-20 sm:pb-28">
        <HeroBackground />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            {/* Left Copy */}
            <div className="lg:col-span-7">
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
                className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50/90 px-4 py-1.5 text-xs font-semibold tracking-wide text-blue-700 shadow-sm dark:border-blue-800/70 dark:bg-blue-950/70 dark:text-sky-300"
              >
                <span className="h-2 w-2 rounded-full bg-blue-600 shadow-[0_0_8px_rgba(0,102,255,0.8)]" />
                <span>{companyInfo.tagline}</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.08 }}
                className="mt-6 text-4xl font-extrabold tracking-tight text-zinc-950 sm:text-5xl lg:text-[3.5rem] lg:leading-[1.1] dark:text-white"
              >
                Transforming Ideas Into{" "}
                <span className="text-gradient-blue">Digital Excellence.</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.16 }}
                className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg"
              >
                <strong className="font-semibold text-foreground">VISION INFOTECH</strong>{" "}
                partners with ambitious startups and global enterprises to architect
                custom software, high-speed web &amp; mobile applications, AI automation
                systems, and conversion-focused digital experiences built for scale.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.24 }}
                className="mt-8 flex flex-wrap items-center gap-4"
              >
                <Link
                  href="/contact?intent=quote"
                  className="btn-primary-brand inline-flex items-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold transition-all hover:-translate-y-0.5"
                >
                  <span>Get a Quote</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 rounded-xl border border-zinc-900/15 bg-white px-6 py-3.5 text-sm font-semibold text-zinc-950 shadow-sm transition-all hover:border-blue-600/50 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900/90 dark:text-white dark:hover:border-blue-400/60"
                >
                  <span>Explore Services</span>
                  <Sparkles className="h-4 w-4 text-blue-600 dark:text-sky-400" />
                </Link>
              </motion.div>

              {/* Trust Strip */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.35 }}
                className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-muted-foreground"
              >
                {[
                  "ISO-Aligned Delivery",
                  "100% IP Ownership",
                  "Dedicated Global Pods",
                  "24/7 SLA Support",
                ].map((badge) => (
                  <span key={badge} className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="h-3.5 w-3.5 text-blue-600 dark:text-sky-400" />
                    {badge}
                  </span>
                ))}
              </motion.div>
            </div>

            {/* Right Architectural Visual Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="lg:col-span-5"
            >
              <div className="blue-glow-card relative rounded-2xl border border-border-subtle bg-white/95 p-6 backdrop-blur-xl dark:bg-[#0b1121]/95">
                <div className="flex items-center justify-between border-b border-border-subtle pb-4">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-widest text-blue-600 dark:text-sky-400">
                      Live Engineering Telemetry
                    </p>
                    <p className="mt-0.5 text-sm font-bold text-foreground">
                      Vision Delivery Architecture
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
                    99.98% SLA
                  </span>
                </div>

                <div className="mt-5 grid grid-cols-2 gap-3.5">
                  {impactStats.map((stat) => (
                    <div
                      key={stat.label}
                      className="rounded-xl border border-border-subtle bg-surface p-4"
                    >
                      <p className="text-2xl font-extrabold text-zinc-950 sm:text-3xl dark:text-white">
                        <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                      </p>
                      <p className="mt-1 text-xs font-semibold text-blue-600 dark:text-sky-400">
                        {stat.label}
                      </p>
                      <p className="mt-0.5 text-[11px] text-muted-foreground">
                        {stat.detail}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-5 rounded-xl bg-gradient-to-r from-[#060913] via-[#0B1426] to-[#0A357A] p-4 text-white">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-sky-300">
                      Global Delivery Hubs
                    </span>
                    <span className="font-mono text-[11px] text-slate-300">
                      US • UK • UAE • IN
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                    Full-stack engineering pods operating across North America, EMEA, and APAC timezones.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. COMPANY INTRODUCTION */}
      <section className="border-b border-border-subtle/70 bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <p className="text-xs font-bold uppercase tracking-widest text-blue-600 dark:text-sky-400">
                Who We Are
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                International IT Solutions Backed by Engineering Rigor
              </h2>
            </div>
            <div className="space-y-4 lg:col-span-7">
              <p className="text-base leading-relaxed text-muted-foreground">
                Headquartered with a global engineering center under{" "}
                <strong className="text-foreground">{companyInfo.legalName}</strong>,{" "}
                <strong className="text-foreground">VISION INFOTECH</strong> bridges executive business strategy with world-class software execution. We don&apos;t just ship code—we engineer resilient digital ecosystems that lower operational costs, unlock AI-powered automation, and accelerate global revenue growth.
              </p>
              <div className="flex flex-wrap items-center gap-6 pt-1">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 transition hover:gap-2.5 dark:text-sky-400"
                >
                  <span>Discover Our Story &amp; Leadership Values</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/portfolio"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-foreground transition hover:text-blue-600 dark:hover:text-sky-400"
                >
                  <span>Inspect Client Case Studies</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. OUR SERVICES SECTION */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-widest text-blue-600 dark:text-sky-400">
                Our Capabilities
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                End-to-End IT &amp; Software Services
              </h2>
              <p className="mt-3 text-base text-muted-foreground">
                Twelve specialized practices spanning custom software, mobile platforms, UI/UX craft, AI automation, and measurable digital growth.
              </p>
            </div>
            <Link
              href="/services"
              className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-border-subtle bg-surface px-5 py-3 text-sm font-semibold text-foreground transition hover:border-blue-500/50 hover:text-blue-600 dark:hover:text-sky-400"
            >
              <span>View All 12 Services</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {servicesData.map((service, idx) => (
              <motion.div
                key={service.slug}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.35, delay: Math.min(idx * 0.04, 0.25) }}
              >
                <Link
                  href={`/services/${service.slug}`}
                  className="group flex h-full flex-col justify-between rounded-2xl border border-border-subtle bg-surface-elevated p-6 transition-all duration-300 hover:-translate-y-1 hover:border-blue-500/50 hover:shadow-xl hover:shadow-blue-600/10"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-[#0A58CA] transition-colors duration-300 group-hover:bg-[#0A58CA] group-hover:text-white dark:bg-blue-950/70 dark:text-blue-400">
                        <ServiceIcon name={service.iconName} className="h-6 w-6" />
                      </div>
                      <span className="rounded-full bg-surface px-2.5 py-1 text-[11px] font-medium text-muted-foreground">
                        {service.timeline}
                      </span>
                    </div>

                    <h3 className="mt-5 text-lg font-bold text-foreground transition-colors group-hover:text-blue-600 dark:group-hover:text-sky-400">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {service.shortDescription}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center gap-1.5 border-t border-border-subtle/70 pt-4 text-xs font-semibold text-blue-600 dark:text-sky-400">
                    <span>Explore Details</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. WHY CHOOSE US SECTION */}
      <section className="border-y border-border-subtle/70 bg-surface py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-blue-600 dark:text-sky-400">
              The Vision Advantage
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Why Global Enterprises Choose Vision Infotech
            </h2>
            <p className="mt-3 text-base text-muted-foreground">
              Built on the discipline of international consulting leaders with the speed and ownership of a dedicated product engineering team.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {whyChooseUs.map((item, idx) => {
              const Icon = whyIcons[item.icon as keyof typeof whyIcons] ?? ShieldCheck;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.35, delay: idx * 0.05 }}
                  className="rounded-2xl border border-border-subtle bg-surface-elevated p-6 transition hover:border-blue-500/40"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#084298] to-[#1D6FE8] text-white shadow-md shadow-blue-900/20">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-foreground">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. TECHNOLOGIES WE USE */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-blue-600 dark:text-sky-400">
              Modern Technology Stack
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Technologies That Power Our Platforms
            </h2>
            <p className="mt-3 text-base text-muted-foreground">
              Battle-tested frameworks, cloud-native databases, and AI infrastructure selected for longevity, security, and performance.
            </p>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {techCategories.map((group) => (
              <div
                key={group.category}
                className="rounded-2xl border border-border-subtle bg-surface-elevated p-6 shadow-sm"
              >
                <div className="border-b border-border-subtle pb-4">
                  <h3 className="text-lg font-bold text-foreground">{group.category}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{group.description}</p>
                </div>
                <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {group.items.map((tech) => (
                    <div
                      key={tech.name}
                      className="flex items-center gap-3 rounded-xl border border-border-subtle bg-surface p-3 transition hover:border-blue-500/50"
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-600/10 font-mono text-xs font-bold text-blue-600 dark:bg-blue-500/20 dark:text-sky-400">
                        {tech.badge}
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-xs font-bold text-foreground">{tech.name}</p>
                        <p className="truncate text-[11px] text-muted-foreground">{tech.role}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. FEATURED PROJECTS */}
      <section className="border-y border-border-subtle/70 bg-surface py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-widest text-blue-600 dark:text-sky-400">
                Featured Case Studies
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Proven Impact Across Industries
              </h2>
              <p className="mt-3 text-base text-muted-foreground">
                Explore how Vision Infotech ships resilient digital systems for clients across North America, Europe, the Middle East, and APAC.
              </p>
            </div>
            <Link
              href="/portfolio"
              className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-zinc-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-600 dark:bg-white dark:text-zinc-950 dark:hover:bg-sky-400"
            >
              <span>Full Portfolio</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid gap-7 lg:grid-cols-2">
            {featuredProjects.map((project) => (
              <div
                key={project.id}
                className="group flex flex-col justify-between rounded-2xl border border-border-subtle bg-surface-elevated p-5 shadow-sm transition-all duration-300 hover:border-blue-500/50 hover:shadow-xl hover:shadow-blue-600/10 sm:p-6"
              >
                <div>
                  <ProjectMockup type={project.mockupType} title={project.title} />

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-600 dark:bg-blue-950/70 dark:text-sky-400">
                      {project.category}
                    </span>
                    <span className="text-xs font-medium text-muted-foreground">
                      {project.client} • {project.region}
                    </span>
                  </div>

                  <h3 className="mt-3 text-xl font-bold text-foreground">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {project.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-border-subtle bg-surface px-2.5 py-1 text-[11px] font-medium text-foreground"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border-subtle pt-4">
                  <div className="flex items-center gap-4">
                    {project.metrics.slice(0, 2).map((m) => (
                      <div key={m.label}>
                        <p className="text-sm font-bold text-blue-600 dark:text-sky-400">
                          {m.value}
                        </p>
                        <p className="text-[11px] text-muted-foreground">{m.label}</p>
                      </div>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="btn-primary-brand inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold transition"
                  >
                    <span>Live Demo</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. CLIENT TESTIMONIALS */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-blue-600 dark:text-sky-400">
              Client Endorsements
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Trusted by Technology Leaders Worldwide
            </h2>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {testimonials.map((t) => (
              <div
                key={t.author}
                className="flex flex-col justify-between rounded-2xl border border-border-subtle bg-surface-elevated p-6 shadow-sm"
              >
                <div>
                  <Quote className="h-8 w-8 text-blue-600/30 dark:text-sky-400/30" />
                  <p className="mt-4 text-sm leading-relaxed text-foreground">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </div>

                <div className="mt-6 flex items-center gap-3 border-t border-border-subtle pt-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-sky-500 text-xs font-bold text-white">
                    {t.initials}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-foreground">{t.author}</p>
                    <p className="text-xs text-muted-foreground">
                      {t.role}, {t.company} • {t.location}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. CONTACT CTA SECTION */}
      <section className="pb-20 sm:pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#060913] via-[#0B1C3D] to-[#091224] p-8 text-white shadow-2xl sm:p-12 lg:p-16">
            <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-blue-500/25 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 left-1/3 h-72 w-72 rounded-full bg-sky-400/20 blur-3xl" />

            <div className="relative z-10 grid items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <p className="text-xs font-semibold uppercase tracking-widest text-sky-400">
                  Ready to Build Something Extraordinary?
                </p>
                <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
                  Launch Your Next Digital Initiative With Confidence
                </h2>
                <p className="mt-3 max-w-2xl text-base text-slate-300">
                  Speak directly with our principal architects to scope your roadmap, timeline, and dedicated engineering team within 24 hours.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
                <Link
                  href="/contact?intent=quote"
                  className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-slate-950 shadow-lg transition hover:bg-sky-100"
                >
                  <span>Start a Project</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-3.5 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/20"
                >
                  <span>Explore Services</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <LiveDemoModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
