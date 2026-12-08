"use client";

import React, { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, Loader2, MessageCircle, Send } from "lucide-react";
import { servicesData } from "@/data/services";
import { companyInfo } from "@/data/site";

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  subject?: string;
  message?: string;
}

export function ContactForm() {
  const searchParams = useSearchParams();
  const serviceSlug = searchParams.get("service");
  const preSubject = searchParams.get("subject");
  const intent = searchParams.get("intent");
  const matchedService = serviceSlug
    ? servicesData.find((s) => s.slug === serviceSlug)
    : undefined;

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState(() => {
    if (matchedService) return `Inquiry: ${matchedService.title}`;
    if (preSubject) return preSubject;
    if (intent === "quote") return "Request for Project Quote & Consultation";
    return "";
  });
  const [message, setMessage] = useState(() =>
    matchedService
      ? `Hello Vision Infotech team,\n\nWe are interested in ${matchedService.title} and would like to schedule a discovery call and receive a project estimate.`
      : ""
  );
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [referenceId, setReferenceId] = useState<string | null>(null);

  useEffect(() => {
    // Keep title accessible if URL params change externally while mounted
    if (matchedService && !subject) {
      const id = window.setTimeout(() => {
        setSubject(`Inquiry: ${matchedService.title}`);
      }, 0);
      return () => window.clearTimeout(id);
    }
    return undefined;
  }, [matchedService, subject]);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (name.trim().length < 2) {
      next.name = "Please enter your full name (at least 2 characters).";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = "Please provide a valid email address.";
    }
    if (phone.trim() && !/^[+\d\s\-()]{7,20}$/.test(phone.trim())) {
      next.phone = "Please enter a valid phone or WhatsApp number.";
    } else if (!phone.trim()) {
      next.phone = "Please provide a phone or WhatsApp number so we can reach you.";
    }
    if (subject.trim().length < 3) {
      next.subject = "Please add a short subject or select a service topic.";
    }
    if (message.trim().length < 15) {
      next.message = "Please share at least 15 characters about your project goals.";
    }
    return next;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError("");
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          subject: subject.trim(),
          message: message.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setSubmitError(data.error || "Unable to submit your inquiry. Please try again.");
        return;
      }
      setReferenceId(data.referenceId || "VIT-INQ-2026");
      setName("");
      setEmail("");
      setPhone("");
      setSubject("");
      setMessage("");
      setErrors({});
    } catch {
      setSubmitError("Network issue while sending inquiry. Please try again or use WhatsApp.");
    } finally {
      setSubmitting(false);
    }
  };

  if (referenceId) {
    return (
      <div className="rounded-2xl border border-emerald-500/30 bg-emerald-50/70 p-8 text-center dark:bg-emerald-950/20">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-600 text-white shadow-lg shadow-emerald-600/25">
          <CheckCircle2 className="h-7 w-7" />
        </div>
        <h3 className="mt-4 text-2xl font-bold text-foreground">
          Inquiry Received Successfully
        </h3>
        <p className="mt-2 text-sm text-muted-foreground">
          Thank you for contacting <strong>VISION INFOTECH</strong>. A principal solutions architect will review your brief and respond within 1 business day.
        </p>
        <p className="mt-4 inline-block rounded-lg border border-emerald-500/30 bg-white px-4 py-2 font-mono text-xs font-semibold text-emerald-700 dark:bg-slate-900 dark:text-emerald-300">
          Reference ID: {referenceId}
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => setReferenceId(null)}
            className="rounded-xl border border-border-subtle bg-white px-5 py-2.5 text-sm font-semibold text-foreground transition hover:bg-surface dark:bg-slate-900"
          >
            Send Another Inquiry
          </button>
          <a
            href={`https://wa.me/${companyInfo.whatsappNumber}?text=${encodeURIComponent(
              `Hi Vision Infotech, I just submitted inquiry ${referenceId} and would like to connect.`
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-500"
          >
            <MessageCircle className="h-4 w-4" />
            <span>Continue on WhatsApp</span>
          </a>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="mb-1.5 block text-sm font-semibold text-foreground">
            Full Name <span className="text-blue-600">*</span>
          </label>
          <input
            id="contact-name"
            type="text"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (errors.name) setErrors((p) => ({ ...p, name: undefined }));
            }}
            placeholder="John Carter"
            className={`w-full rounded-xl border bg-background px-4 py-3 text-sm text-foreground transition focus:outline-none focus:ring-2 ${
              errors.name
                ? "border-rose-500 focus:ring-rose-500/20"
                : "border-border-subtle focus:border-blue-600 focus:ring-blue-600/20"
            }`}
          />
          {errors.name && <p className="mt-1 text-xs text-rose-500">{errors.name}</p>}
        </div>

        <div>
          <label htmlFor="contact-email" className="mb-1.5 block text-sm font-semibold text-foreground">
            Business Email <span className="text-blue-600">*</span>
          </label>
          <input
            id="contact-email"
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (errors.email) setErrors((p) => ({ ...p, email: undefined }));
            }}
            placeholder="john@company.com"
            className={`w-full rounded-xl border bg-background px-4 py-3 text-sm text-foreground transition focus:outline-none focus:ring-2 ${
              errors.email
                ? "border-rose-500 focus:ring-rose-500/20"
                : "border-border-subtle focus:border-blue-600 focus:ring-blue-600/20"
            }`}
          />
          {errors.email && <p className="mt-1 text-xs text-rose-500">{errors.email}</p>}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-phone" className="mb-1.5 block text-sm font-semibold text-foreground">
            Phone / WhatsApp <span className="text-blue-600">*</span>
          </label>
          <input
            id="contact-phone"
            type="tel"
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value);
              if (errors.phone) setErrors((p) => ({ ...p, phone: undefined }));
            }}
            placeholder="+1 415 555 0198"
            className={`w-full rounded-xl border bg-background px-4 py-3 text-sm text-foreground transition focus:outline-none focus:ring-2 ${
              errors.phone
                ? "border-rose-500 focus:ring-rose-500/20"
                : "border-border-subtle focus:border-blue-600 focus:ring-blue-600/20"
            }`}
          />
          {errors.phone && <p className="mt-1 text-xs text-rose-500">{errors.phone}</p>}
        </div>

        <div>
          <label htmlFor="contact-subject" className="mb-1.5 block text-sm font-semibold text-foreground">
            Subject / Service <span className="text-blue-600">*</span>
          </label>
          <input
            id="contact-subject"
            type="text"
            list="vision-services-list"
            value={subject}
            onChange={(e) => {
              setSubject(e.target.value);
              if (errors.subject) setErrors((p) => ({ ...p, subject: undefined }));
            }}
            placeholder="e.g., Custom Web Application Development"
            className={`w-full rounded-xl border bg-background px-4 py-3 text-sm text-foreground transition focus:outline-none focus:ring-2 ${
              errors.subject
                ? "border-rose-500 focus:ring-rose-500/20"
                : "border-border-subtle focus:border-blue-600 focus:ring-blue-600/20"
            }`}
          />
          <datalist id="vision-services-list">
            {servicesData.map((s) => (
              <option key={s.slug} value={`Inquiry: ${s.title}`} />
            ))}
          </datalist>
          {errors.subject && <p className="mt-1 text-xs text-rose-500">{errors.subject}</p>}
        </div>
      </div>

      <div>
        <label htmlFor="contact-message" className="mb-1.5 block text-sm font-semibold text-foreground">
          Project Details & Goals <span className="text-blue-600">*</span>
        </label>
        <textarea
          id="contact-message"
          rows={5}
          value={message}
          onChange={(e) => {
            setMessage(e.target.value);
            if (errors.message) setErrors((p) => ({ ...p, message: undefined }));
          }}
          placeholder="Tell us about your project timeline, key features, or technical challenges..."
          className={`w-full rounded-xl border bg-background px-4 py-3 text-sm text-foreground transition focus:outline-none focus:ring-2 ${
            errors.message
              ? "border-rose-500 focus:ring-rose-500/20"
              : "border-border-subtle focus:border-blue-600 focus:ring-blue-600/20"
          }`}
        />
        {errors.message && <p className="mt-1 text-xs text-rose-500">{errors.message}</p>}
      </div>

      {submitError && (
        <div className="rounded-xl border border-rose-500/30 bg-rose-50 px-4 py-3 text-xs font-medium text-rose-600 dark:bg-rose-950/30 dark:text-rose-400">
          {submitError}
        </div>
      )}

      <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center">
        <button
          type="submit"
          disabled={submitting}
          className="btn-primary-brand inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold transition hover:-translate-y-0.5 disabled:opacity-60"
        >
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Sending Inquiry...</span>
            </>
          ) : (
            <>
              <Send className="h-4 w-4" />
              <span>Send Inquiry</span>
            </>
          )}
        </button>

        <a
          href={`https://wa.me/${companyInfo.whatsappNumber}?text=${encodeURIComponent(
            "Hello Vision Infotech, I would like to discuss a software or IT project."
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-50 px-5 py-3.5 text-sm font-semibold text-emerald-700 transition hover:bg-emerald-100 dark:bg-emerald-950/30 dark:text-emerald-400 dark:hover:bg-emerald-950/50"
        >
          <MessageCircle className="h-4 w-4" />
          <span>Chat on WhatsApp</span>
        </a>
      </div>
    </form>
  );
}
