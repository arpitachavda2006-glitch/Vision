"use client";

import { MessageCircle } from "lucide-react";
import { motion } from "framer-motion";
import { companyInfo } from "@/data/site";

export function WhatsAppButton() {
  const whatsappUrl = `https://wa.me/${companyInfo.whatsappNumber}?text=${encodeURIComponent(
    "Hello Vision Infotech team, I would like to discuss an IT / software project."
  )}`;

  return (
    <motion.a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Vision Infotech on WhatsApp"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.6, duration: 0.3 }}
      whileHover={{ scale: 1.07 }}
      whileTap={{ scale: 0.96 }}
      className="group fixed bottom-5 right-5 z-40 flex items-center gap-2.5 rounded-full bg-[#0F766E] px-4 py-3 text-white shadow-xl shadow-slate-950/25 ring-2 ring-white/90 transition hover:bg-[#0D665F] dark:ring-slate-900"
    >
      <span className="relative flex h-3 w-3">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-200 opacity-75" />
        <span className="relative inline-flex h-3 w-3 rounded-full bg-emerald-100" />
      </span>
      <MessageCircle className="h-5 w-5" />
      <span className="hidden text-xs font-semibold tracking-wide sm:inline">
        WhatsApp Us
      </span>
    </motion.a>
  );
}
