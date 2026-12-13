"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, Sprout, X } from "lucide-react";
import { useEffect, useState } from "react";
import { EASE } from "./shared";

const LINKS = [
  { href: "#about", label: "About" },
  { href: "#supply", label: "Supply & Café" },
  { href: "#harvest", label: "Harvest" },
  { href: "#branches", label: "Branches" },
  { href: "#contact", label: "Contact" },
];

function Wordmark({ light = false }: { light?: boolean }) {
  return (
    <a href="#top" className="group flex items-center gap-2.5">
      <span
        className={`grid h-9 w-9 place-items-center rounded-full transition-colors ${
          light ? "bg-cream text-pine" : "bg-pine text-cream group-hover:bg-moss"
        }`}
      >
        <Sprout className="h-4.5 w-4.5" strokeWidth={2} />
      </span>
      <span className={`headline text-xl font-semibold leading-none ${light ? "text-cream" : "text-ink"}`}>
        RasaTani{" "}
        <em className={`font-medium italic ${light ? "text-honey" : "text-citrus"}`}>Fresh</em>
      </span>
    </a>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, ease: EASE, delay: 0.15 }}
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled ? "border-b border-ink/10 bg-cream/85 py-3 backdrop-blur-md" : "bg-transparent py-5"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 md:px-8">
          <Wordmark />

          <nav className="hidden items-center gap-8 lg:flex">
            {LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="group relative text-[13px] font-semibold text-ink/70 transition-colors hover:text-ink"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-citrus transition-transform duration-300 group-hover:scale-x-100" />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="#contact"
              className="group hidden items-center gap-2 rounded-full bg-pine px-5 py-2.5 text-[13px] font-bold text-cream transition-all hover:bg-moss hover:shadow-lg hover:shadow-pine/25 md:inline-flex"
            >
              Send Wholesale Inquiry
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <button
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              className="grid h-10 w-10 place-items-center rounded-full border border-ink/15 text-ink transition hover:border-pine hover:text-pine lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-[70] flex flex-col bg-pine px-8 py-6 text-cream"
          >
            <div className="flex items-center justify-between">
              <Wordmark light />
              <button
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="grid h-10 w-10 place-items-center rounded-full border border-cream/25 transition hover:bg-cream/10"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="mt-14 flex flex-col gap-2">
              {LINKS.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, x: -28 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + i * 0.07, duration: 0.55, ease: EASE }}
                  className="headline border-b border-cream/10 py-4 text-4xl font-medium transition-colors hover:text-honey"
                >
                  {link.label}
                </motion.a>
              ))}
            </nav>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="mt-auto flex flex-col gap-1 text-sm text-cream/60"
            >
              <p>hello@rasatani.id — +62 812-9000-1234</p>
              <p>Packhouse: Jl. Raya Parung No. 88, Bogor</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
