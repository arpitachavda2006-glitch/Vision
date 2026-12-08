"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  CheckCircle2,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import {
  GitHubIcon,
  InstagramIcon,
  LinkedInIcon,
  TwitterXIcon,
} from "@/components/SocialIcons";
import { companyInfo, navLinks } from "@/data/site";
import { servicesData } from "@/data/services";

export function Footer() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setStatus("error");
      setFeedback("Please enter a valid business email address.");
      return;
    }

    setStatus("loading");
    setFeedback("");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: trimmed }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setFeedback(data.error || "Unable to subscribe right now.");
        return;
      }
      setStatus("success");
      setFeedback(data.message || "Subscribed to Vision Infotech insights.");
      setEmail("");
    } catch {
      setStatus("error");
      setFeedback("Network error. Please try again.");
    }
  };

  return (
    <footer className="border-t border-border-subtle bg-[#060913] text-slate-200">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        {/* Top Newsletter & CTA Strip */}
        <div className="mb-12 grid gap-8 rounded-2xl border border-slate-800/90 bg-gradient-to-br from-[#0B1120] via-[#0B1120] to-[#082454]/60 p-6 sm:p-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-widest text-blue-400">
              Engineering & Tech Insights
            </p>
            <h3 className="mt-1.5 text-2xl font-bold text-white">
              Stay ahead with Vision Infotech briefings
            </h3>
            <p className="mt-2 text-sm text-slate-400">
              Architecture guides, AI automation case studies, and digital product strategies—delivered monthly.
            </p>
          </div>
          <div className="lg:col-span-6">
            <form onSubmit={handleSubscribe} noValidate className="flex flex-col gap-3 sm:flex-row">
              <label htmlFor="footer-newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="footer-newsletter-email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (status !== "idle") setStatus("idle");
                }}
                placeholder="Enter your work email"
                className="w-full flex-1 rounded-xl border border-slate-700 bg-slate-950/80 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/30"
              />
              <button
                type="submit"
                disabled={status === "loading"}
                className="btn-primary-brand inline-flex shrink-0 items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition disabled:opacity-60"
              >
                <span>{status === "loading" ? "Subscribing..." : "Subscribe"}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>
            {feedback && (
              <p
                className={`mt-2.5 flex items-center gap-1.5 text-xs ${
                  status === "success" ? "text-emerald-400" : "text-rose-400"
                }`}
              >
                {status === "success" && <CheckCircle2 className="h-3.5 w-3.5" />}
                {feedback}
              </p>
            )}
          </div>
        </div>

        {/* Main Footer Grid */}
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-block">
              <div className="flex h-14 w-40 items-center justify-center overflow-hidden rounded-xl bg-white px-3 py-1 shadow-md">
                <Image
                  src="/images/logo.png"
                  alt="VISION INFOTECH Official Logo"
                  width={150}
                  height={150}
                  className="h-28 w-28 scale-125 object-contain"
                />
              </div>
            </Link>
            <p className="mt-4 text-sm font-semibold text-sky-400">
              {companyInfo.tagline}
            </p>
            <p className="mt-2.5 max-w-sm text-sm leading-relaxed text-slate-400">
              {companyInfo.description}
            </p>
            <p className="mt-3 text-xs font-medium tracking-wide text-slate-500 uppercase">
              {companyInfo.legalName}
            </p>

            {/* Social Links */}
            <div className="mt-5 flex items-center gap-3">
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
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 bg-slate-900 text-slate-400 transition hover:border-blue-500/60 hover:bg-blue-600/15 hover:text-sky-400"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white">
              Company
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-slate-400 transition hover:text-sky-400"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/contact?intent=quote"
                  className="text-slate-400 transition hover:text-sky-400"
                >
                  Request a Quote
                </Link>
              </li>
            </ul>
          </div>

          {/* Key Services */}
          <div className="lg:col-span-3">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white">
              Core Services
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              {servicesData.slice(0, 6).map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="text-slate-400 transition hover:text-sky-400"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-1 font-medium text-sky-400 hover:text-sky-300"
                >
                  Explore all 12 services <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-3">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white">
              Global Contact
            </h4>
            <ul className="mt-4 space-y-3.5 text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
                <a href={`mailto:${companyInfo.email}`} className="hover:text-white">
                  {companyInfo.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
                <div>
                  <a href={`tel:${companyInfo.phone.replace(/\s+/g, "")}`} className="block hover:text-white">
                    {companyInfo.phone} (Global)
                  </a>
                  <a href={`tel:${companyInfo.usPhone.replace(/[^+\d]/g, "")}`} className="block text-xs text-slate-500 hover:text-slate-300">
                    {companyInfo.usPhone} (US Desk)
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
                <span className="leading-relaxed">
                  {companyInfo.headquarters.address}
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-800/80 pt-7 text-xs text-slate-500 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {companyInfo.name} ({companyInfo.legalName}). All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <Link href="/about" className="hover:text-slate-300">
              ISO-Aligned Engineering
            </Link>
            <Link href="/services/it-consulting" className="hover:text-slate-300">
              SLA & Security
            </Link>
            <Link href="/contact" className="hover:text-slate-300">
              Start a Project
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
