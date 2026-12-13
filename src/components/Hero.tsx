"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowUpRight, Snowflake, Truck } from "lucide-react";
import Image from "next/image";
import { useRef } from "react";
import { EASE, RotatingBadge } from "./shared";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.11, delayChildren: 0.25 } },
};

const item = {
  hidden: { opacity: 0, y: 34 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE } },
};

const AVATARS = [
  "/images/product-mango.jpg",
  "/images/product-dragonfruit.jpg",
  "/images/product-avocado.jpg",
  "/images/product-citrus.jpg",
];

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const wordY = useTransform(scrollYProgress, [0, 1], [0, -60]);

  return (
    <section ref={sectionRef} className="relative overflow-hidden pt-32 pb-14 md:pt-40 md:pb-20">
      {/* ambient washes */}
      <div className="pointer-events-none absolute -top-32 -right-32 h-[34rem] w-[34rem] rounded-full bg-honey/20 blur-3xl" />
      <div className="pointer-events-none absolute top-64 -left-40 h-[30rem] w-[30rem] rounded-full bg-sage/50 blur-3xl" />

      <motion.span
        style={{ y: wordY }}
        aria-hidden
        className="headline text-outline pointer-events-none absolute -bottom-4 left-1/2 -translate-x-1/2 text-[19vw] leading-none font-bold whitespace-nowrap select-none"
      >
        RasaTani
      </motion.span>

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-5 md:px-8 lg:grid-cols-12 lg:gap-8">
        <motion.div variants={container} initial="hidden" animate="show" className="lg:col-span-6">
          <motion.p
            variants={item}
            className="inline-flex items-center gap-2.5 rounded-full border border-pine/20 bg-paper/70 px-4 py-2 text-[11px] font-bold tracking-[0.18em] text-pine uppercase backdrop-blur"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-leaf opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-leaf" />
            </span>
            Orchard Supply &amp; Neighborhood Café
          </motion.p>

          <motion.h1
            variants={item}
            className="headline mt-7 text-[13.5vw] leading-[0.98] font-semibold text-ink sm:text-6xl lg:text-[4.35rem]"
          >
            Sun-ripened fruit, from partner <em className="font-medium text-citrus italic">orchards</em> to
            your <em className="font-medium text-pine italic">table.</em>
          </motion.h1>

          <motion.p variants={item} className="mt-6 max-w-xl text-[15px] leading-relaxed text-ink/65 md:text-base">
            RasaTani Fresh partners directly with family growers across Java to supply restaurants and
            grocers at dawn — and pours the same harvest into cold-pressed juices and seasonal bowls at
            our cafés.
          </motion.p>

          <motion.div variants={item} className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#harvest"
              className="group inline-flex items-center gap-2.5 rounded-full bg-pine px-7 py-3.5 text-sm font-bold text-cream transition-all hover:bg-moss hover:shadow-xl hover:shadow-pine/25"
            >
              Explore Harvest Supply
              <ArrowDown className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
            </a>
            <a
              href="#branches"
              className="group inline-flex items-center gap-2.5 rounded-full border border-ink/20 bg-paper/50 px-7 py-3.5 text-sm font-bold text-ink backdrop-blur transition-all hover:border-pine hover:text-pine"
            >
              Visit Our Cafés
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </motion.div>

          <motion.div variants={item} className="mt-10 flex items-center gap-4">
            <div className="flex -space-x-3">
              {AVATARS.map((src, i) => (
                <span key={src} className="relative h-10 w-10 overflow-hidden rounded-full border-2 border-cream shadow-sm" style={{ zIndex: 4 - i }}>
                  <Image src={src} alt="Partner harvest" fill sizes="40px" className="object-cover" />
                </span>
              ))}
            </div>
            <p className="max-w-[16rem] text-xs leading-snug font-medium text-ink/55">
              Trusted by <span className="font-bold text-ink">120+ kitchens</span>, grocers &amp; cafés
              across Java
            </p>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.45, ease: EASE }}
          className="relative lg:col-span-6"
        >
          <motion.div style={{ y: imageY }} className="relative">
            <div className="relative aspect-[4/4.4] overflow-hidden rounded-t-[11rem] rounded-b-[2rem] border border-ink/10 shadow-2xl shadow-pine/20 sm:aspect-[4/3.6] lg:aspect-[4/4.2]">
              <Image
                src="/images/hero.jpg"
                alt="Morning harvest platter and cold-pressed juice at RasaTani Café"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/20 via-transparent to-transparent" />
            </div>

            <RotatingBadge className="absolute -bottom-8 -left-4 h-28 w-28 rounded-full bg-honey p-2 text-pine shadow-xl shadow-honey/30 md:-left-10 md:h-32 md:w-32" />

            <div className="absolute top-8 -right-3 animate-float rounded-2xl border border-ink/10 bg-paper/90 px-4 py-3 shadow-lg backdrop-blur md:-right-6">
              <p className="flex items-center gap-2 text-xs font-bold text-pine">
                <Truck className="h-4 w-4 text-citrus" /> 12h farm-to-door
              </p>
              <p className="mt-0.5 text-[10px] tracking-wide text-ink/50 uppercase">cold chain, 4°C</p>
            </div>

            <div className="absolute top-40 -left-3 hidden animate-float-late rounded-2xl border border-ink/10 bg-paper/90 px-4 py-3 shadow-lg backdrop-blur md:block lg:-left-8">
              <p className="flex items-center gap-2 text-xs font-bold text-pine">
                <Snowflake className="h-4 w-4 text-leaf" /> Pressed this morning
              </p>
              <p className="mt-0.5 text-[10px] tracking-wide text-ink/50 uppercase">never from concentrate</p>
            </div>
          </motion.div>

          <div className="mt-6 flex items-end justify-between gap-4 pl-1 text-[10px] font-semibold tracking-[0.18em] text-ink/45 uppercase md:text-[11px]">
            <p className="max-w-[16rem] leading-relaxed">
              Morning harvest platter &amp; cold-pressed citrus at Kemang Café
            </p>
            <p className="shrink-0">Harvest 24/7 — Est. 2018</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
