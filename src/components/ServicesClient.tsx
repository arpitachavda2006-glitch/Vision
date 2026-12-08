"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Search } from "lucide-react";
import { servicesData, type ServiceCategory } from "@/data/services";
import { ServiceIcon } from "@/components/ServiceIcon";

const categories: ("All" | ServiceCategory)[] = [
  "All",
  "Engineering & Web",
  "Mobile & Commerce",
  "Design & Growth",
  "AI, Strategy & Support",
];

export function ServicesClient() {
  const [selectedCategory, setSelectedCategory] = useState<"All" | ServiceCategory>("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return servicesData.filter((service) => {
      const catMatch = selectedCategory === "All" || service.category === selectedCategory;
      const qMatch =
        !q ||
        service.title.toLowerCase().includes(q) ||
        service.shortDescription.toLowerCase().includes(q) ||
        service.technologies.some((t) => t.toLowerCase().includes(q));
      return catMatch && qMatch;
    });
  }, [selectedCategory, query]);

  return (
    <div>
      {/* Filter & Search Bar */}
      <div className="flex flex-col gap-4 rounded-2xl border border-border-subtle bg-surface-elevated p-4 shadow-sm lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                selectedCategory === cat
                  ? "btn-primary-brand"
                  : "bg-surface text-muted-foreground hover:text-foreground"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full lg:w-72">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter services or tech..."
            aria-label="Filter services"
            className="w-full rounded-xl border border-border-subtle bg-background py-2.5 pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-blue-600 focus:outline-none"
          />
        </div>
      </div>

      {/* Cards Grid */}
      {filtered.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-border-subtle bg-surface p-10 text-center">
          <p className="text-base font-semibold text-foreground">
            No services match &ldquo;{query}&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory("All");
              setQuery("");
            }}
            className="mt-3 text-sm font-semibold text-blue-600 hover:underline dark:text-sky-400"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((service, idx) => (
            <motion.div
              key={service.slug}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.28, delay: idx * 0.03 }}
            >
              <div className="group flex h-full flex-col justify-between rounded-2xl border border-border-subtle bg-surface-elevated p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-500/50 hover:shadow-xl hover:shadow-blue-600/10">
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-[#0A58CA] transition-colors group-hover:bg-[#0A58CA] group-hover:text-white dark:bg-blue-950/70 dark:text-blue-400">
                      <ServiceIcon name={service.iconName} className="h-6 w-6" />
                    </div>
                    <span className="rounded-full bg-surface px-3 py-1 text-[11px] font-semibold text-muted-foreground">
                      {service.category}
                    </span>
                  </div>

                  <h2 className="mt-5 text-xl font-bold text-foreground transition-colors group-hover:text-blue-600 dark:group-hover:text-sky-400">
                    {service.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {service.shortDescription}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {service.technologies.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-border-subtle bg-surface px-2 py-0.5 text-[11px] font-medium text-muted-foreground"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-border-subtle pt-4">
                  <Link
                    href={`/services/${service.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 transition hover:gap-2.5 dark:text-sky-400"
                  >
                    <span>View Service Details</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href={`/contact?service=${service.slug}`}
                    className="rounded-lg bg-surface px-3 py-1.5 text-xs font-semibold text-foreground transition hover:bg-blue-600 hover:text-white"
                  >
                    Inquire
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
