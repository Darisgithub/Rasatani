import { ArrowUpRight, Clock, MapPin, Phone } from "lucide-react";
import Image from "next/image";
import type { Branch } from "@/lib/types";
import { Eyebrow, Reveal } from "./shared";

export default function Branches({ branches }: { branches: Branch[] }) {
  return (
    <section id="branches" className="relative py-24 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <Reveal>
            <Eyebrow>Cabang — Our Cafés</Eyebrow>
            <h2 className="headline mt-5 max-w-xl text-4xl leading-[1.05] font-semibold text-ink md:text-[3.4rem]">
              Three cafés, one{" "}
              <em className="font-medium text-citrus italic">orchard spirit.</em>
            </h2>
          </Reveal>
          <Reveal delay={0.12} className="max-w-sm">
            <p className="text-sm leading-relaxed text-ink/60">
              Walk in for a slow morning; walk out with the same fruit we ship to chefs. Each café doubles
              as a retail fruit counter from 07.00.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {branches.map((b, i) => (
            <Reveal key={b.id} delay={i * 0.1}>
              <article className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-ink/10 bg-paper transition-all duration-500 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-pine/15">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={b.image}
                    alt={`Suasana ${b.name}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                  />
                  <span className="absolute top-4 left-4 rounded-full bg-paper/90 px-3.5 py-1.5 text-[10px] font-bold tracking-[0.16em] text-pine uppercase backdrop-blur">
                    {b.city}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="headline text-[1.4rem] font-semibold text-ink">{b.name}</h3>
                  <ul className="mt-4 space-y-2.5 text-[13px] text-ink/60">
                    <li className="flex items-start gap-2.5">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-citrus" strokeWidth={2} />
                      {b.address}
                    </li>
                    <li className="flex items-center gap-2.5">
                      <Phone className="h-4 w-4 shrink-0 text-citrus" strokeWidth={2} />
                      {b.phone}
                    </li>
                    <li className="flex items-center gap-2.5">
                      <Clock className="h-4 w-4 shrink-0 text-citrus" strokeWidth={2} />
                      Open daily, {b.hours}
                    </li>
                  </ul>
                  <a
                    href={b.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex items-center gap-1.5 pt-2 text-[13px] font-bold text-pine transition-colors hover:text-citrus"
                  >
                    Open in Google Maps
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
