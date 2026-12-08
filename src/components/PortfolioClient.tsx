"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ExternalLink } from "lucide-react";
import {
  projectCategories,
  projectsData,
  type ProjectCategory,
  type ProjectItem,
} from "@/data/projects";
import { ProjectMockup } from "@/components/ProjectMockup";
import { LiveDemoModal } from "@/components/LiveDemoModal";

export function PortfolioClient() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const visibleProjects = useMemo(() => {
    if (activeCategory === "All") return projectsData;
    return projectsData.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  return (
    <div>
      {/* Category Filters */}
      <div className="flex flex-wrap gap-2">
        {projectCategories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setActiveCategory(cat)}
            className={`rounded-xl px-4 py-2 text-xs font-semibold transition sm:text-sm ${
              activeCategory === cat
                ? "btn-primary-brand"
                : "border border-border-subtle bg-surface-elevated text-muted-foreground hover:border-blue-500/40 hover:text-foreground"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Gallery Grid */}
      <div className="mt-10 grid gap-8 lg:grid-cols-2">
        {visibleProjects.map((project, idx) => (
          <motion.article
            key={project.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: idx * 0.04 }}
            className="flex flex-col justify-between rounded-2xl border border-border-subtle bg-surface-elevated p-6 shadow-sm transition-all hover:border-blue-500/50 hover:shadow-xl hover:shadow-blue-600/10"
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

              <h2 className="mt-3 text-2xl font-bold text-foreground">
                {project.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {project.description}
              </p>

              {/* Metrics */}
              <div className="mt-5 grid grid-cols-3 gap-3">
                {project.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="rounded-xl border border-border-subtle bg-surface p-3 text-center"
                  >
                    <p className="text-base font-bold text-blue-600 dark:text-sky-400">
                      {m.value}
                    </p>
                    <p className="text-[11px] text-muted-foreground">{m.label}</p>
                  </div>
                ))}
              </div>

              {/* Technologies */}
              <div className="mt-5 flex flex-wrap gap-1.5">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-border-subtle bg-surface px-2.5 py-1 text-xs font-medium text-foreground"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border-subtle pt-4">
              <button
                type="button"
                onClick={() => setSelectedProject(project)}
                className="btn-primary-brand inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-semibold transition"
              >
                <span>Live Demo</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </button>

              <Link
                href={`/contact?subject=${encodeURIComponent(`Project Inquiry: ${project.title}`)}`}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-foreground transition hover:text-blue-600 dark:hover:text-sky-400"
              >
                <span>Build Something Similar</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </motion.article>
        ))}
      </div>

      <LiveDemoModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
