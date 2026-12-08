"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, CheckCircle2, ExternalLink, Layers, Sparkles, X } from "lucide-react";
import type { ProjectItem } from "@/data/projects";
import { ProjectMockup } from "@/components/ProjectMockup";

export function LiveDemoModal({
  project,
  onClose,
}: {
  project: ProjectItem | null;
  onClose: () => void;
}) {
  const [tab, setTab] = useState<"preview" | "architecture">("preview");

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-border-subtle bg-white p-6 shadow-2xl dark:bg-[#0b1121]"
            role="dialog"
            aria-modal="true"
            aria-labelledby="demo-modal-title"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-border-subtle pb-4">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-600 dark:bg-blue-950/70 dark:text-blue-400">
                    {project.category}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {project.client} • {project.region}
                  </span>
                </div>
                <h3 id="demo-modal-title" className="mt-2 text-xl font-bold text-foreground sm:text-2xl">
                  {project.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close live demo preview"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border-subtle text-muted-foreground transition hover:bg-surface hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Interactive Tabs */}
            <div className="mt-4 flex items-center gap-2">
              <button
                type="button"
                onClick={() => setTab("preview")}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition ${
                  tab === "preview"
                    ? "bg-blue-600 text-white"
                    : "bg-surface text-muted-foreground hover:text-foreground"
                }`}
              >
                <Sparkles className="h-3.5 w-3.5" /> Interactive Preview
              </button>
              <button
                type="button"
                onClick={() => setTab("architecture")}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition ${
                  tab === "architecture"
                    ? "bg-blue-600 text-white"
                    : "bg-surface text-muted-foreground hover:text-foreground"
                }`}
              >
                <Layers className="h-3.5 w-3.5" /> Challenge & Architecture
              </button>
            </div>

            {/* Body */}
            <div className="mt-4 space-y-5">
              {tab === "preview" ? (
                <>
                  <ProjectMockup type={project.mockupType} title={project.title} />

                  <div className="grid grid-cols-3 gap-3">
                    {project.metrics.map((metric) => (
                      <div
                        key={metric.label}
                        className="rounded-xl border border-border-subtle bg-surface p-3 text-center"
                      >
                        <p className="text-lg font-bold text-blue-600 dark:text-sky-400">
                          {metric.value}
                        </p>
                        <p className="text-xs text-muted-foreground">{metric.label}</p>
                      </div>
                    ))}
                  </div>

                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {project.description}
                  </p>
                </>
              ) : (
                <div className="space-y-4">
                  <div className="rounded-xl border border-border-subtle bg-surface p-4">
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                      Business Challenge
                    </h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-foreground">
                      {project.challenge}
                    </p>
                  </div>
                  <div className="rounded-xl border border-blue-500/30 bg-blue-50/50 p-4 dark:bg-blue-950/25">
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-sky-400">
                      Vision Infotech Solution
                    </h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-foreground">
                      {project.solution}
                    </p>
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      Delivered Stack
                    </h4>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="inline-flex items-center gap-1 rounded-lg border border-border-subtle bg-surface px-2.5 py-1 text-xs font-medium text-foreground"
                        >
                          <CheckCircle2 className="h-3 w-3 text-blue-600 dark:text-sky-400" />
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Footer Actions */}
            <div className="mt-6 flex flex-col gap-3 border-t border-border-subtle pt-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <ExternalLink className="h-3.5 w-3.5 text-blue-600 dark:text-sky-400" />
                <span>Interactive Staging Sandbox • {project.liveUrl}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-xl border border-border-subtle px-4 py-2 text-xs font-semibold text-foreground transition hover:bg-surface"
                >
                  Close Preview
                </button>
                <Link
                  href={`/contact?subject=${encodeURIComponent(`Similar project to ${project.title}`)}`}
                  className="btn-primary-brand inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold transition"
                >
                  <span>Build Similar Solution</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
