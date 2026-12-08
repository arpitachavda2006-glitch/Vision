import React, { Suspense } from "react";
import type { Metadata } from "next";
import {
  Clock,
  Globe,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import {
  GitHubIcon,
  InstagramIcon,
  LinkedInIcon,
  TwitterXIcon,
} from "@/components/SocialIcons";
import { companyInfo } from "@/data/site";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Connect with VISION INFOTECH for custom software development, web & mobile apps, AI automation, or IT consulting. Request a quote or reach us on WhatsApp.",
};

export default function ContactPage() {
  const whatsappUrl = `https://wa.me/${companyInfo.whatsappNumber}?text=${encodeURIComponent(
    "Hello Vision Infotech team, I would like to request a quote or consultation."
  )}`;

  return (
    <div>
      {/* Header */}
      <section className="relative overflow-hidden border-b border-border-subtle bg-surface py-16 sm:py-20">
        <div className="tech-grid-bg pointer-events-none absolute inset-0 opacity-70" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-widest text-blue-600 dark:text-sky-400">
              Start a Conversation
            </p>
            <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl">
              Let&apos;s Architect Your Next Digital Breakthrough
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              Share your project scope, timeline, or technical goals below. Our solutions architects reply within 1 business day with a clear roadmap and estimate.
            </p>
          </div>
        </div>
      </section>

      {/* Form + Info Grid */}
      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Contact Form */}
            <div className="lg:col-span-7">
              <div className="blue-glow-card rounded-3xl border border-border-subtle bg-surface-elevated p-6 sm:p-8">
                <h2 className="text-2xl font-bold text-foreground">
                  Send Us a Project Inquiry
                </h2>
                <p className="mt-1.5 mb-6 text-sm text-muted-foreground">
                  All inquiries are protected under strict NDA confidentiality.
                </p>

                <Suspense
                  fallback={
                    <div className="py-12 text-center text-sm text-muted-foreground">
                      Loading inquiry form...
                    </div>
                  }
                >
                  <ContactForm />
                </Suspense>
              </div>
            </div>

            {/* Company Contact Information */}
            <div className="space-y-6 lg:col-span-5">
              <div className="rounded-3xl border border-border-subtle bg-surface-elevated p-6 sm:p-8">
                <h2 className="text-xl font-bold text-foreground">
                  Direct Contact Channels
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  {companyInfo.legalName}
                </p>

                <div className="mt-6 space-y-5">
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-950/70 dark:text-sky-400">
                      <Mail className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                        Email Desks
                      </p>
                      <a
                        href={`mailto:${companyInfo.email}`}
                        className="mt-0.5 block text-sm font-semibold text-foreground hover:text-blue-600 dark:hover:text-sky-400"
                      >
                        {companyInfo.email}
                      </a>
                      <a
                        href={`mailto:${companyInfo.salesEmail}`}
                        className="block text-xs text-muted-foreground hover:text-blue-600 dark:hover:text-sky-400"
                      >
                        {companyInfo.salesEmail} (Enterprise RFPs)
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-950/70 dark:text-sky-400">
                      <Phone className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                        Phone Lines
                      </p>
                      <a
                        href={`tel:${companyInfo.phone.replace(/\s+/g, "")}`}
                        className="mt-0.5 block text-sm font-semibold text-foreground hover:text-blue-600 dark:hover:text-sky-400"
                      >
                        {companyInfo.phone} (Global HQ)
                      </a>
                      <a
                        href={`tel:${companyInfo.usPhone.replace(/[^+\d]/g, "")}`}
                        className="block text-xs text-muted-foreground hover:text-blue-600 dark:hover:text-sky-400"
                      >
                        {companyInfo.usPhone} (North America)
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-950/70 dark:text-sky-400">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                        Engineering Headquarters
                      </p>
                      <p className="mt-0.5 text-sm leading-relaxed text-foreground">
                        {companyInfo.headquarters.address}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-950/70 dark:text-sky-400">
                      <Clock className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                        Operating Hours
                      </p>
                      <p className="mt-0.5 text-sm text-foreground">
                        {companyInfo.headquarters.hours}
                      </p>
                    </div>
                  </div>
                </div>

                {/* WhatsApp Highlight Button */}
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white shadow-md shadow-emerald-600/20 transition hover:bg-emerald-500"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Instant WhatsApp Consultation</span>
                </a>

                {/* Social Media Links */}
                <div className="mt-6 border-t border-border-subtle pt-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Connect With Us
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2.5">
                    {[
                      { label: "LinkedIn", href: companyInfo.socials.linkedin, Icon: LinkedInIcon },
                      { label: "Twitter / X", href: companyInfo.socials.twitter, Icon: TwitterXIcon },
                      { label: "GitHub", href: companyInfo.socials.github, Icon: GitHubIcon },
                      { label: "Instagram", href: companyInfo.socials.instagram, Icon: InstagramIcon },
                    ].map(({ label, href, Icon }) => (
                      <a
                        key={label}
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl border border-border-subtle bg-surface px-3.5 py-2 text-xs font-semibold text-foreground transition hover:border-blue-500/50 hover:text-blue-600 dark:hover:text-sky-400"
                      >
                        <Icon className="h-3.5 w-3.5" />
                        <span>{label}</span>
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              {/* Google Maps Integration */}
              <div className="overflow-hidden rounded-3xl border border-border-subtle bg-surface-elevated">
                <div className="flex items-center justify-between border-b border-border-subtle px-5 py-3.5">
                  <div className="flex items-center gap-2 text-sm font-bold text-foreground">
                    <Globe className="h-4 w-4 text-blue-600 dark:text-sky-400" />
                    <span>Office Location Map</span>
                  </div>
                  <a
                    href="https://maps.google.com/?q=Prestige+Tech+Park+Bengaluru"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-semibold text-blue-600 hover:underline dark:text-sky-400"
                  >
                    Open in Google Maps →
                  </a>
                </div>
                <div className="relative h-60 w-full bg-slate-100 dark:bg-slate-900">
                  <iframe
                    title="Vision Infotech Global Headquarters Location Map"
                    src="https://www.google.com/maps?q=Prestige+Tech+Park,+Outer+Ring+Road,+Bengaluru&output=embed"
                    className="h-full w-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
