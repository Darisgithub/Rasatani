import type { GalleryItem } from "@/lib/types";
import { Eyebrow, Reveal } from "./shared";

const HEIGHTS = ["aspect-[4/5]", "aspect-[4/3]", "aspect-[3/3.6]", "aspect-[4/4.6]", "aspect-[4/3]", "aspect-[3/3.8]", "aspect-[4/5]", "aspect-[4/3]"];

export default function Gallery({ items }: { items: GalleryItem[] }) {
  return (
    <section id="gallery" className="relative py-24 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <Reveal>
            <Eyebrow>Galeri — Field Notes</Eyebrow>
            <h2 className="headline mt-5 max-w-xl text-4xl leading-[1.05] font-semibold text-ink md:text-[3.4rem]">
              Life around <em className="font-medium text-citrus italic">the harvest.</em>
            </h2>
          </Reveal>
          <Reveal delay={0.12} className="max-w-sm">
            <p className="text-sm leading-relaxed text-ink/60">
              Mornings at the packhouse, slow afternoons at the cafés, and the growers who make both
              possible.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 columns-2 gap-4 md:columns-3 lg:columns-4">
          {items.map((g, i) => (
            <Reveal key={g.id} delay={(i % 4) * 0.07} className="mb-4 break-inside-avoid">
              <figure className="group relative overflow-hidden rounded-2xl border border-ink/10">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={g.imageUrl}
                  alt={g.caption}
                  loading="lazy"
                  decoding="async"
                  className={`w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06] ${HEIGHTS[i % HEIGHTS.length]}`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <figcaption className="absolute inset-x-0 bottom-0 translate-y-3 p-4 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                  <span className="rounded-full bg-cream/15 px-2.5 py-1 text-[9.5px] font-bold tracking-[0.16em] text-cream uppercase backdrop-blur">
                    {g.category}
                  </span>
                  <p className="mt-2 text-[13px] leading-snug font-medium text-cream">{g.caption}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
