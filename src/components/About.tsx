"use client";

import { animate, useInView } from "framer-motion";
import { ClipboardCheck, Recycle, Snowflake, Sprout, Telescope } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { Eyebrow, Reveal } from "./shared";

const VALUES = [
  { Icon: Sprout, label: "Direct trade, fair prices" },
  { Icon: Snowflake, label: "Cold chain held at 4°C" },
  { Icon: ClipboardCheck, label: "Hand-graded every crate" },
  { Icon: Recycle, label: "Compostable packaging" },
];

const STATS = [
  { value: 18, suffix: "", label: "Orchards", desc: "Direct-trade partner farms across West & East Java" },
  { value: 12, suffix: "", label: "Hours", desc: "Average harvest-to-kitchen cold chain transit" },
  { value: 3, suffix: "", label: "Cafés", desc: "Neighborhood juice bars & retail fruit counters" },
  { value: 120, suffix: "+", label: "Partners", desc: "Kitchens, grocers & hotels on standing orders" },
];

function Counter({ to, suffix }: { to: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });

  useEffect(() => {
    if (!inView || !ref.current) return;
    const controls = animate(0, to, {
      duration: 1.8,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => {
        if (ref.current) ref.current.textContent = String(Math.round(v));
      },
    });
    return () => controls.stop();
  }, [inView, to]);

  return (
    <span className="headline text-4xl font-semibold text-pine md:text-5xl">
      <span ref={ref}>0</span>
      <span className="text-citrus">{suffix}</span>
    </span>
  );
}

export default function About() {
  return (
    <section id="about" className="relative py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 px-5 md:px-8 lg:grid-cols-12">
        <Reveal className="relative lg:col-span-5">
          <div className="pointer-events-none absolute -top-8 -left-8 h-40 w-40 rounded-full border-2 border-dashed border-leaf/40" />
          <div className="relative aspect-[4/4.7] overflow-hidden rounded-[2rem] border border-ink/10 shadow-xl shadow-pine/10">
            <Image
              src="/images/about-orchard.jpg"
              alt="Dawn harvest crate at a partner orchard in Garut"
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover transition-transform duration-700 hover:scale-105"
            />
          </div>
          <div className="absolute -right-4 -bottom-8 rotate-3 rounded-2xl border border-ink/10 bg-paper px-6 py-5 shadow-xl md:-right-8">
            <p className="headline text-2xl font-semibold text-pine">Since 2018</p>
            <p className="mt-1 max-w-[13rem] text-[11px] leading-snug text-ink/55">
              from a two-truck cold-chain cooperative to Java&apos;s orchard-to-café network
            </p>
          </div>
        </Reveal>

        <div className="lg:col-span-7 lg:pl-6">
          <Reveal>
            <Eyebrow>Tentang Kami — Our Story</Eyebrow>
            <h2 className="headline mt-5 text-4xl leading-[1.05] font-semibold text-ink md:text-[3.4rem]">
              Grown with patience, sorted at dawn,{" "}
              <em className="font-medium text-citrus italic">shared fresh.</em>
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="mt-6 max-w-2xl text-[15px] leading-relaxed text-ink/65">
              Founded in 2018, RasaTani Fresh began as a two-truck cold-chain cooperative connecting
              smallholder orchards in Garut and Malang with independent kitchens in Jakarta. Today, our
              packhouse and neighborhood cafés work side by side — so nothing peak-season goes to waste.
            </p>
          </Reveal>

          <Reveal delay={0.16}>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-ink/10 bg-paper p-6">
                <Telescope className="h-5 w-5 text-citrus" strokeWidth={2} />
                <h3 className="headline mt-3 text-lg font-semibold">Visi</h3>
                <p className="mt-1.5 text-[13px] leading-relaxed text-ink/60">
                  A Java where every harvest finds its table — farmers paid fairly, kitchens served
                  honestly.
                </p>
              </div>
              <div className="rounded-2xl border border-ink/10 bg-paper p-6">
                <Sprout className="h-5 w-5 text-leaf" strokeWidth={2} />
                <h3 className="headline mt-3 text-lg font-semibold">Misi</h3>
                <p className="mt-1.5 text-[13px] leading-relaxed text-ink/60">
                  Shorten the distance between orchard and city with direct trade, cold-chain care, and
                  cafés that celebrate the fruit.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.22}>
            <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-3">
              {VALUES.map(({ Icon, label }) => (
                <li key={label} className="flex items-center gap-2 text-[13px] font-semibold text-ink/70">
                  <Icon className="h-4 w-4 text-leaf" strokeWidth={2.25} />
                  {label}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.28}>
            <div className="mt-10 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-ink/10 pt-9 md:grid-cols-4">
              {STATS.map((s) => (
                <div key={s.label}>
                  <Counter to={s.value} suffix={s.suffix} />
                  <p className="mt-1 text-[11px] font-bold tracking-[0.18em] text-ink/80 uppercase">
                    {s.label}
                  </p>
                  <p className="mt-1.5 text-[11px] leading-snug text-ink/50">{s.desc}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
