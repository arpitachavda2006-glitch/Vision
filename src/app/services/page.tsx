import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ServicesClient } from "@/components/ServicesClient";

export const metadata: Metadata = {
  title: "Our Services",
  description:
    "Explore VISION INFOTECH's 12 specialized IT services: Website Development, Mobile Apps, Custom Software, UI/UX Design, E-Commerce, Digital Marketing, SEO, Branding, Web Apps, IT Consulting, AI & Automation, and Maintenance.",
};

export default function ServicesPage() {
  return (
    <div>
      {/* Header */}
      <section className="relative overflow-hidden border-b border-border-subtle bg-surface py-16 sm:py-20">
        <div className="tech-grid-bg pointer-events-none absolute inset-0 opacity-70" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-widest text-blue-600 dark:text-sky-400">
              Comprehensive IT Capabilities
            </p>
            <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl">
              Technology Services Engineered for Scale
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              Select a specialized practice below to inspect deliverables, benefits, engineering workflow, and timelines—or request a tailored proposal for your roadmap.
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Services Directory */}
      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ServicesClient />

          {/* Bottom Custom Engagement Banner */}
          <div className="mt-16 flex flex-col items-start justify-between gap-6 rounded-3xl border border-blue-500/30 bg-gradient-to-r from-blue-50 via-white to-sky-50 p-8 sm:flex-row sm:items-center dark:from-blue-950/40 dark:via-[#0b1121] dark:to-slate-900">
            <div>
              <h2 className="text-2xl font-bold text-foreground">
                Need a Dedicated Cross-Functional Engineering Pod?
              </h2>
              <p className="mt-1.5 text-sm text-muted-foreground">
                Combine full-stack developers, UI/UX designers, QA automation, and AI specialists under one agile SLA.
              </p>
            </div>
            <Link
              href="/contact?intent=quote"
              className="btn-primary-brand inline-flex shrink-0 items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold transition"
            >
              <span>Request Custom Proposal</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
