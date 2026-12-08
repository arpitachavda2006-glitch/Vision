"use client";

import { Activity, Bot, CheckCircle2, Globe, Lock, ShoppingBag, Smartphone, TrendingUp } from "lucide-react";
import type { ProjectItem } from "@/data/projects";

export function ProjectMockup({
  type,
  title,
  compact = false,
}: {
  type: ProjectItem["mockupType"];
  title: string;
  compact?: boolean;
}) {
  return (
    <div
      className={`relative w-full overflow-hidden rounded-xl border border-slate-200/80 bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 p-4 text-white dark:border-slate-800 ${
        compact ? "h-48" : "h-56 sm:h-60"
      }`}
      aria-label={`${title} interface preview`}
    >
      {/* Subtle blueprint grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(56,189,248,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(56,189,248,0.22) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      {/* Top Window Chrome */}
      <div className="relative z-10 mb-3 flex items-center justify-between border-b border-white/10 pb-2">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-rose-400/80" />
          <span className="h-2 w-2 rounded-full bg-amber-400/80" />
          <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
        </div>
        <div className="flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-0.5 text-[10px] font-mono text-sky-300">
          <Lock className="h-2.5 w-2.5" />
          <span>app.visioninfotech.live</span>
        </div>
      </div>

      {/* Distinct Product UI Per Project Type */}
      {type === "fintech" && (
        <div className="relative z-10 grid grid-cols-12 gap-2.5">
          <div className="col-span-7 space-y-2 rounded-lg border border-white/10 bg-white/5 p-2.5">
            <div className="flex items-center justify-between text-[10px] text-slate-300">
              <span>Global Liquidity Pool</span>
              <span className="text-emerald-400">+18.4%</span>
            </div>
            <p className="text-base font-bold tracking-tight text-white">$48,920,400</p>
            <div className="flex items-end gap-1.5 pt-1">
              {[38, 52, 46, 68, 62, 85, 94].map((h, idx) => (
                <div
                  key={idx}
                  style={{ height: `${Math.round(h * 0.42)}px` }}
                  className="flex-1 rounded-t bg-gradient-to-t from-blue-600 to-sky-400"
                />
              ))}
            </div>
          </div>
          <div className="col-span-5 space-y-2">
            <div className="rounded-lg border border-blue-500/30 bg-blue-500/15 p-2">
              <div className="flex items-center gap-1.5 text-[10px] text-sky-300">
                <TrendingUp className="h-3 w-3" />
                <span>FX Hedge</span>
              </div>
              <p className="mt-1 text-xs font-semibold">USD / EUR Locked</p>
            </div>
            <div className="rounded-lg border border-white/10 bg-white/5 p-2 text-[10px] text-slate-300">
              <div className="flex items-center gap-1 text-emerald-400">
                <CheckCircle2 className="h-3 w-3" />
                <span>SWIFT Auto-Sync</span>
              </div>
              <p className="mt-0.5 text-slate-400">14 regions live</p>
            </div>
          </div>
        </div>
      )}

      {type === "logistics" && (
        <div className="relative z-10 grid grid-cols-12 gap-2.5">
          <div className="col-span-8 rounded-lg border border-white/10 bg-white/5 p-2.5">
            <div className="mb-2 flex items-center justify-between text-[10px] text-sky-300">
              <span className="flex items-center gap-1">
                <Globe className="h-3 w-3" /> Live Fleet Telemetry
              </span>
              <span className="rounded bg-emerald-500/20 px-1.5 py-0.5 text-emerald-300">
                99.4% On-Time
              </span>
            </div>
            <div className="space-y-1.5 text-[10px]">
              {[
                { route: "ORD → LAX #4821", status: "In Transit", pct: "78%" },
                { route: "SEA → DFW #4829", status: "Cleared", pct: "92%" },
                { route: "JFK → MIA #4834", status: "Dispatched", pct: "45%" },
              ].map((item) => (
                <div key={item.route} className="rounded bg-white/5 px-2 py-1">
                  <div className="flex justify-between text-slate-200">
                    <span>{item.route}</span>
                    <span className="text-sky-300">{item.status}</span>
                  </div>
                  <div className="mt-1 h-1 w-full rounded-full bg-white/10">
                    <div
                      className="h-1 rounded-full bg-gradient-to-r from-blue-500 to-sky-400"
                      style={{ width: item.pct }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="col-span-4 flex flex-col justify-between rounded-lg border border-sky-500/30 bg-sky-500/10 p-2.5">
            <Activity className="h-4 w-4 text-sky-400" />
            <div>
              <p className="text-lg font-bold">18.5K</p>
              <p className="text-[10px] text-slate-300">Active Loads</p>
            </div>
          </div>
        </div>
      )}

      {type === "healthcare" && (
        <div className="relative z-10 flex items-center justify-center gap-3">
          <div className="w-32 rounded-2xl border-2 border-slate-700 bg-slate-900 p-2 shadow-xl">
            <div className="mx-auto mb-1.5 h-1 w-8 rounded-full bg-slate-700" />
            <div className="rounded-lg bg-gradient-to-br from-blue-600 to-sky-500 p-2">
              <div className="flex items-center gap-1 text-[9px] font-semibold">
                <Smartphone className="h-2.5 w-2.5" />
                <span>HD Consult</span>
              </div>
              <p className="mt-1 text-[10px] font-bold">Dr. Sarah Lin</p>
              <p className="text-[8px] text-blue-100">Connected • 08:14</p>
            </div>
            <div className="mt-1.5 space-y-1">
              <div className="h-2 w-4/5 rounded bg-white/15" />
              <div className="h-2 w-3/5 rounded bg-white/10" />
            </div>
          </div>
          <div className="flex-1 space-y-2">
            <div className="rounded-lg border border-white/10 bg-white/5 p-2 text-[10px]">
              <p className="font-semibold text-sky-300">Digital Rx Issued</p>
              <p className="text-slate-400">Encrypted FHIR Sync</p>
            </div>
            <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-2 text-[10px]">
              <p className="font-semibold text-emerald-300">4.9★ Patient Score</p>
              <p className="text-slate-400">iOS & Android Native</p>
            </div>
          </div>
        </div>
      )}

      {type === "ai-copilot" && (
        <div className="relative z-10 space-y-2">
          <div className="flex items-center justify-between rounded-lg border border-blue-500/30 bg-blue-500/15 px-3 py-2">
            <div className="flex items-center gap-2 text-xs font-semibold text-sky-300">
              <Bot className="h-4 w-4" />
              <span>NexusAI RAG Pipeline</span>
            </div>
            <span className="rounded-full bg-emerald-500/20 px-2 py-0.5 text-[10px] text-emerald-300">
              98.4% Grounded
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2 text-[10px]">
            {[
              { label: "Clause Scan", val: "0.4s" },
              { label: "Risk Flags", val: "3 Cited" },
              { label: "Auto-Route", val: "Slack/ERP" },
            ].map((b) => (
              <div key={b.label} className="rounded-lg border border-white/10 bg-white/5 p-2">
                <p className="text-slate-400">{b.label}</p>
                <p className="mt-0.5 font-semibold text-white">{b.val}</p>
              </div>
            ))}
          </div>
          <div className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 font-mono text-[10px] text-sky-200">
            &gt; Verified Section 14.2 Indemnification cap against Master Policy v4.
          </div>
        </div>
      )}

      {type === "ecommerce" && (
        <div className="relative z-10 grid grid-cols-12 gap-2.5">
          <div className="col-span-7 space-y-2 rounded-lg border border-white/10 bg-white/5 p-2.5">
            <div className="flex items-center justify-between text-[10px]">
              <span className="flex items-center gap-1 font-semibold text-sky-300">
                <ShoppingBag className="h-3 w-3" /> Headless Store
              </span>
              <span className="text-emerald-400">0.7s LCP</span>
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              <div className="rounded bg-gradient-to-br from-blue-600/40 to-sky-500/20 p-2">
                <div className="h-7 rounded bg-white/10" />
                <p className="mt-1 text-[9px] font-semibold">Aero Chrono</p>
                <p className="text-[9px] text-sky-300">$420 • In Stock</p>
              </div>
              <div className="rounded bg-gradient-to-br from-slate-800 to-blue-900/40 p-2">
                <div className="h-7 rounded bg-white/10" />
                <p className="mt-1 text-[9px] font-semibold">Velo Tote</p>
                <p className="text-[9px] text-sky-300">$280 • Express</p>
              </div>
            </div>
          </div>
          <div className="col-span-5 flex flex-col justify-between rounded-lg border border-white/10 bg-white/5 p-2.5 text-[10px]">
            <div>
              <p className="text-slate-400">Checkout Lift</p>
              <p className="text-lg font-bold text-emerald-400">+51%</p>
            </div>
            <div className="rounded bg-blue-600 px-2 py-1 text-center font-semibold text-white">
              Apple Pay Ready
            </div>
          </div>
        </div>
      )}

      {type === "saas-analytics" && (
        <div className="relative z-10 space-y-2">
          <div className="flex items-center justify-between text-[10px] text-slate-300">
            <span className="font-semibold text-sky-300">Design Token & Telemetry Suite</span>
            <span className="rounded bg-blue-500/20 px-2 py-0.5 text-blue-300">140+ Components</span>
          </div>
          <div className="grid grid-cols-4 gap-2">
            {[
              { k: "Clusters", v: "128" },
              { k: "Latency", v: "14ms" },
              { k: "Errors", v: "0.01%" },
              { k: "NPS", v: "76" },
            ].map((m) => (
              <div key={m.k} className="rounded-lg border border-white/10 bg-white/5 p-2 text-center">
                <p className="text-xs font-bold text-white">{m.v}</p>
                <p className="text-[9px] text-slate-400">{m.k}</p>
              </div>
            ))}
          </div>
          <div className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-2">
            <span className="h-2.5 w-2.5 rounded-full bg-blue-500" />
            <span className="h-2.5 w-2.5 rounded-full bg-sky-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-white" />
            <span className="ml-auto text-[10px] text-slate-400">Light & Dark Token Parity</span>
          </div>
        </div>
      )}
    </div>
  );
}
