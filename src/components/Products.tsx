"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, MapPin } from "lucide-react";
import Image from "next/image";
import { useMemo, useState } from "react";
import type { Category, Product, ProductStatus } from "@/lib/types";
import { EASE, Eyebrow } from "./shared";

const STATUS_STYLES: Record<ProductStatus, { label: string; className: string }> = {
  "in-season": { label: "In Season", className: "bg-sage/95 text-pine" },
  limited: { label: "Limited", className: "bg-honey/95 text-ink" },
  "out-of-season": { label: "Out of Season", className: "bg-linen/95 text-ink/60" },
};

function prefillInquiry(productName: string) {
  window.dispatchEvent(
    new CustomEvent("rasatani:prefill", {
      detail: {
        type: "produk",
        message: `Halo RasaTani Fresh, saya ingin menanyakan ketersediaan dan harga untuk ${productName}.`,
      },
    }),
  );
}

export default function Products({
  categories,
  products,
}: {
  categories: Category[];
  products: Product[];
}) {
  const [filter, setFilter] = useState<string>("all");

  const visible = useMemo(
    () => (filter === "all" ? products : products.filter((p) => p.categorySlug === filter)),
    [filter, products],
  );

  const counts = useMemo(() => {
    const map = new Map<string, number>();
    for (const p of products) map.set(p.categorySlug, (map.get(p.categorySlug) ?? 0) + 1);
    return map;
  }, [products]);

  return (
    <section id="harvest" className="relative py-24 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div>
            <Eyebrow>Katalog Produk — Harvest Catalog</Eyebrow>
            <h2 className="headline mt-5 max-w-2xl text-4xl leading-[1.05] font-semibold text-ink md:text-[3.4rem]">
              This season&apos;s harvest, <em className="font-medium text-citrus italic">graded &amp; ready.</em>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-ink/60">
            Prices follow the season and update weekly. Tap a fruit to pre-fill your inquiry — we reply
            with the current sheet.
          </p>
        </div>

        {/* Filter pills */}
        <div className="mt-10 flex flex-wrap items-center gap-2.5">
          {[{ slug: "all", name: "Semua" }, ...categories].map((c) => {
            const active = filter === c.slug;
            const count = c.slug === "all" ? products.length : (counts.get(c.slug) ?? 0);
            return (
              <button
                key={c.slug}
                onClick={() => setFilter(c.slug)}
                className={`relative inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[13px] font-bold transition-all duration-300 ${
                  active
                    ? "bg-pine text-cream shadow-lg shadow-pine/25"
                    : "border border-ink/15 bg-paper/60 text-ink/60 hover:border-pine/50 hover:text-pine"
                }`}
              >
                {c.name}
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[10px] leading-none ${
                    active ? "bg-cream/20 text-cream" : "bg-ink/8 text-ink/50"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Grid */}
        <motion.div layout className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visible.map((p) => {
              const status = STATUS_STYLES[p.status] ?? STATUS_STYLES["in-season"];
              return (
                <motion.article
                  layout
                  key={p.id}
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.45, ease: EASE }}
                  className="group overflow-hidden rounded-[1.75rem] border border-ink/10 bg-paper transition-shadow duration-500 hover:shadow-2xl hover:shadow-pine/15"
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={p.image}
                      alt={p.name}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                    />
                    <span
                      className={`absolute top-4 left-4 rounded-full px-3 py-1.5 text-[10px] font-bold tracking-[0.14em] uppercase backdrop-blur ${status.className}`}
                    >
                      {status.label}
                    </span>
                  </div>
                  <div className="p-6">
                    <p className="text-[10.5px] font-bold tracking-[0.2em] text-citrus uppercase">
                      {p.categoryName}
                    </p>
                    <h3 className="headline mt-2 text-[1.45rem] font-semibold text-ink">{p.name}</h3>
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-ink/50">
                      <MapPin className="h-3.5 w-3.5 text-leaf" />
                      {p.origin}
                    </p>
                    <p className="mt-3 line-clamp-2 text-[13px] leading-relaxed text-ink/60">
                      {p.description}
                    </p>
                    <div className="mt-5 flex items-center justify-between border-t border-dashed border-ink/12 pt-4">
                      <span className="text-[10.5px] font-bold tracking-[0.18em] text-ink/45 uppercase">
                        {p.unit}
                      </span>
                      <a
                        href="#contact"
                        onClick={() => prefillInquiry(p.name)}
                        className="inline-flex items-center gap-1.5 text-[13px] font-bold text-pine transition-colors hover:text-citrus"
                      >
                        Quote this
                        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                      </a>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Wholesale strip */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.8, ease: EASE }}
          className="relative mt-14 overflow-hidden rounded-[2rem] bg-pine px-8 py-10 text-cream md:px-12"
        >
          <div className="pointer-events-none absolute -top-20 -right-16 h-64 w-64 rounded-full bg-honey/20 blur-3xl" />
          <div className="relative flex flex-wrap items-center justify-between gap-6">
            <div>
              <h3 className="headline text-2xl font-semibold md:text-3xl">
                Buying for a kitchen? <em className="font-medium text-honey italic">Get this week&apos;s sheet.</em>
              </h3>
              <p className="mt-2 max-w-lg text-sm leading-relaxed text-cream/65">
                Standing orders lock in your allocation before the season peaks. MOQ from one crate;
                delivery before 06.00 across Jabodetabek &amp; Bandung.
              </p>
            </div>
            <a
              href="#contact"
              onClick={() =>
                window.dispatchEvent(
                  new CustomEvent("rasatani:prefill", {
                    detail: {
                      type: "pemasokan",
                      message:
                        "Halo RasaTani Fresh, saya ingin meminta daftar harga grosir (wholesale price sheet) minggu ini.",
                    },
                  }),
                )
              }
              className="group inline-flex items-center gap-2.5 rounded-full bg-honey px-7 py-3.5 text-sm font-bold text-ink transition-all hover:bg-cream hover:shadow-xl"
            >
              Request price sheet
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
