import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Layers,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import { getServiceBySlug, servicesData } from "@/data/services";
import { companyInfo } from "@/data/site";
import { ServiceIcon } from "@/components/ServiceIcon";

export async function generateStaticParams() {
  return servicesData.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) {
    return { title: "Service Not Found" };
  }
  return {
    title: service.title,
    description: service.shortDescription,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const related = servicesData
    .filter((s) => s.slug !== service.slug && s.category === service.category)
    .slice(0, 3);

  const whatsappLink = `https://wa.me/${companyInfo.whatsappNumber}?text=${encodeURIComponent(
    `Hello Vision Infotech, I am interested in your ${service.title} service.`
  )}`;

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border-subtle bg-surface py-14 sm:py-20">
        <div className="tech-grid-bg pointer-events-none absolute inset-0 opacity-70" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:underline dark:text-sky-400"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>All Services</span>
          </Link>

          <div className="mt-6 grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1 text-xs font-semibold text-blue-700 dark:border-blue-800/60 dark:bg-blue-950/60 dark:text-sky-300">
                <span>{service.category}</span>
              </div>

              <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-foreground sm:text-5xl">
                {service.title}
              </h1>
              <p className="mt-3 text-lg font-medium text-blue-600 dark:text-sky-400">
                {service.tagline}
              </p>
              <p className="mt-4 max-w-3xl text-base leading-relaxed text-muted-foreground">
                {service.heroDescription}
              </p>

              <div className="mt-8 flex flex-wrap gap-3.5">
                <Link
                  href={`/contact?service=${service.slug}`}
                  className="btn-primary-brand inline-flex items-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold transition"
                >
                  <span>Request a Quote for {service.shortTitle}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-50 px-5 py-3.5 text-sm font-semibold text-emerald-700 transition hover:bg-emerald-100 dark:bg-emerald-950/30 dark:text-emerald-400"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Quick WhatsApp Inquiry</span>
                </a>
              </div>
            </div>

            {/* Summary Card */}
            <div className="lg:col-span-4">
              <div className="blue-glow-card rounded-2xl border border-border-subtle bg-surface-elevated p-6">
                <div className="flex items-center gap-3 border-b border-border-subtle pb-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#084298] to-[#1D6FE8] text-white">
                    <ServiceIcon name={service.iconName} className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      Typical Delivery
                    </p>
                    <p className="flex items-center gap-1.5 text-sm font-bold text-foreground">
                      <Clock className="h-4 w-4 text-blue-600 dark:text-sky-400" />
                      {service.timeline}
                    </p>
                  </div>
                </div>

                <div className="mt-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Key Deliverables
                  </p>
                  <ul className="mt-2.5 space-y-2">
                    {service.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm text-foreground">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-600 dark:text-sky-400" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 border-t border-border-subtle pt-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Core Stack
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {service.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-border-subtle bg-surface px-2.5 py-1 text-xs font-medium text-foreground"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Overview & Benefits */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-bold uppercase tracking-widest text-blue-600 dark:text-sky-400">
                Strategic Overview
              </p>
              <h2 className="mt-2 text-3xl font-bold text-foreground">
                Why This Matters for Your Business
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                {service.overview}
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
              {service.benefits.map((benefit) => (
                <div
                  key={benefit.title}
                  className="rounded-2xl border border-border-subtle bg-surface-elevated p-6"
                >
                  <Sparkles className="h-5 w-5 text-blue-600 dark:text-sky-400" />
                  <h3 className="mt-3 text-base font-bold text-foreground">
                    {benefit.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    {benefit.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features & Process */}
      <section className="border-y border-border-subtle bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Features List */}
            <div className="lg:col-span-6">
              <div className="flex items-center gap-2 text-blue-600 dark:text-sky-400">
                <Layers className="h-5 w-5" />
                <span className="text-xs font-bold uppercase tracking-widest">
                  Technical Scope
                </span>
              </div>
              <h2 className="mt-2 text-2xl font-bold text-foreground sm:text-3xl">
                Included Capabilities &amp; Features
              </h2>
              <ul className="mt-6 space-y-3.5">
                {service.features.map((feat) => (
                  <li
                    key={feat}
                    className="flex items-start gap-3 rounded-xl border border-border-subtle bg-surface-elevated p-4 text-sm font-medium text-foreground"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-600 dark:text-sky-400" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Process */}
            <div className="lg:col-span-6">
              <p className="text-xs font-bold uppercase tracking-widest text-blue-600 dark:text-sky-400">
                Execution Blueprint
              </p>
              <h2 className="mt-2 text-2xl font-bold text-foreground sm:text-3xl">
                How Vision Infotech Delivers
              </h2>
              <div className="mt-6 space-y-4">
                {service.process.map((phase) => (
                  <div
                    key={phase.step}
                    className="flex gap-4 rounded-2xl border border-border-subtle bg-surface-elevated p-5"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#084298] to-[#1D6FE8] font-mono text-sm font-bold text-white">
                      {phase.step}
                    </span>
                    <div>
                      <h3 className="text-base font-bold text-foreground">{phase.title}</h3>
                      <p className="mt-1 text-sm text-muted-foreground">{phase.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Services + Inquiry CTA */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {related.length > 0 && (
            <div className="mb-14">
              <h2 className="text-2xl font-bold text-foreground">
                Complementary Services
              </h2>
              <div className="mt-6 grid gap-5 md:grid-cols-3">
                {related.map((rel) => (
                  <Link
                    key={rel.slug}
                    href={`/services/${rel.slug}`}
                    className="group rounded-2xl border border-border-subtle bg-surface-elevated p-5 transition hover:border-blue-500/50"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-blue-600 dark:bg-blue-950/70 dark:text-sky-400">
                        <ServiceIcon name={rel.iconName} className="h-5 w-5" />
                      </div>
                      <h3 className="font-bold text-foreground group-hover:text-blue-600 dark:group-hover:text-sky-400">
                        {rel.title}
                      </h3>
                    </div>
                    <p className="mt-3 text-sm text-muted-foreground">
                      {rel.shortDescription}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          )}

          <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-gradient-to-r from-[#060913] via-[#0B1C3D] to-[#091224] p-8 text-white sm:flex-row sm:items-center sm:p-10">
            <div>
              <h2 className="text-2xl font-bold sm:text-3xl">
                Ready to Start Your {service.title} Project?
              </h2>
              <p className="mt-2 max-w-xl text-sm text-slate-300">
                Get a detailed architecture scope, milestone timeline, and transparent cost estimate from our solutions team.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href={`/contact?service=${service.slug}`}
                className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-slate-950 transition hover:bg-sky-100"
              >
                <span>Inquire Now</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
