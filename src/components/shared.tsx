"use client";

import { motion } from "framer-motion";
import { Citrus } from "lucide-react";
import type { ReactNode } from "react";

const EASE = [0.22, 1, 0.36, 1] as const;

export function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <p
      className={`inline-flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.24em] ${
        light ? "text-cream/70" : "text-moss"
      }`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${light ? "bg-honey" : "bg-citrus"}`} />
      {children}
    </p>
  );
}

export function Reveal({
  children,
  delay = 0,
  y = 32,
  className,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-70px" }}
      transition={{ duration: 0.8, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

export function RotatingBadge({
  className = "",
  text = "FRESH FROM THE ORCHARD — SORTED AT DAWN — ",
}: {
  className?: string;
  text?: string;
}) {
  return (
    <div className={`relative ${className}`}>
      <svg viewBox="0 0 120 120" className="h-full w-full animate-spin-slow">
        <defs>
          <path id="badge-circle" d="M 60,60 m -45,0 a 45,45 0 1,1 90,0 a 45,45 0 1,1 -90,0" fill="none" />
        </defs>
        <text className="fill-current text-[10px] font-bold uppercase" style={{ letterSpacing: "0.19em" }}>
          <textPath href="#badge-circle">{text}</textPath>
        </text>
      </svg>
      <div className="absolute inset-0 grid place-items-center">
        <Citrus className="h-6 w-6" strokeWidth={1.75} />
      </div>
    </div>
  );
}

export { EASE };
