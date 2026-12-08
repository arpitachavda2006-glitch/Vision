"use client";

import { usePathname } from "next/navigation";
import { motion } from "framer-motion";

export function PageLoader() {
  const pathname = usePathname();

  return (
    <motion.div
      key={pathname}
      initial={{ scaleX: 0, opacity: 1 }}
      animate={{ scaleX: 1, opacity: [1, 1, 0] }}
      transition={{ duration: 0.45, ease: "easeOut", times: [0, 0.7, 1] }}
      style={{ transformOrigin: "left" }}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 right-0 top-0 z-[60] h-[3px] bg-gradient-to-r from-blue-600 via-sky-400 to-blue-600 shadow-[0_0_10px_rgba(0,102,255,0.7)]"
    />
  );
}
