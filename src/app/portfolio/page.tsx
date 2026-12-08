import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PortfolioClient } from "@/components/PortfolioClient";

export const metadata: Metadata = {
  title: "Portfolio & Projects",
  description:
    "Explore flagship web platforms, mobile apps, custom enterprise software, AI copilots, and e-commerce builds delivered by VISION INFOTECH.",
};

export default function PortfolioPage() {
  return (
    <div>
      {/* Header */}
      <section className="relative overflow-hidden border-b border-border-subtle bg-surface py-16 sm:py-20">
        <div className="tech-grid-bg pointer-events-none absolute inset-0 opacity-70" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-widest text-blue-600 dark:text-sky-400">
              Selected Case Studies
            </p>
            <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl">
              Digital Products Engineered for Measurable Impact
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              Browse our cross-industry portfolio spanning institutional FinTech, logistics SaaS, telehealth mobile apps, enterprise AI automation, and headless commerce. Click <strong>Live Demo</strong> on any project to inspect its architecture and interactive preview.
            </p>
          </div>
        </div>
      </section>

      {/* Portfolio Grid */}
      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <PortfolioClient />

          <div className="mt-16 rounded-3xl bg-gradient-to-r from-[#060913] via-[#0B1C3D] to-[#091224] p-8 text-white sm:flex sm:items-center sm:justify-between sm:p-10">
            <div>
              <h2 className="text-2xl font-bold sm:text-3xl">
                Have a High-Impact Product in Mind?
              </h2>
              <p className="mt-2 max-w-xl text-sm text-slate-300">
                Let&apos;s map out your technical architecture, sprint roadmap, and release timeline.
              </p>
            </div>
            <Link
              href="/contact?intent=quote"
              className="mt-5 inline-flex shrink-0 items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-slate-950 transition hover:bg-sky-100 sm:mt-0"
            >
              <span>Discuss Your Project</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
