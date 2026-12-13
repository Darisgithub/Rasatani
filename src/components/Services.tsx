import { ArrowUpRight, CupSoda, Gift, Truck } from "lucide-react";
import Image from "next/image";
import { Eyebrow, Reveal } from "./shared";

const SERVICES = [
  {
    tag: "Wholesale & Hospitality",
    title: "Daily orchard supply",
    copy: "Standing orders for cafés, restaurants, hotels, and grocers. Crates arrive before your first prep shift — graded, chilled, and priced weekly.",
    image: "/images/service-wholesale.jpg",
    Icon: Truck,
  },
  {
    tag: "Neighborhood Cafés",
    title: "Cold-pressed juice & café",
    copy: "Our three cafés press the same morning harvest into juices, smoothie bowls, and seasonal plates. What you sip is what we ship.",
    image: "/images/service-cafe.jpg",
    Icon: CupSoda,
  },
  {
    tag: "Subscriptions & Gifting",
    title: "Pantry & gift crates",
    copy: "Weekly office fruit boxes, home pantry subscriptions, and curated hampers for clients and celebrations — wrapped in kraft, never plastic.",
    image: "/images/service-hampers.jpg",
    Icon: Gift,
  },
];

export default function Services() {
  return (
    <section id="supply" className="relative py-24 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <Reveal>
            <Eyebrow>Produk &amp; Layanan — What We Do</Eyebrow>
            <h2 className="headline mt-5 max-w-xl text-4xl leading-[1.05] font-semibold text-ink md:text-[3.4rem]">
              Fresh supply &amp; <em className="font-medium text-citrus italic">café craft</em>
            </h2>
          </Reveal>
          <Reveal delay={0.12} className="max-w-sm">
            <p className="text-sm leading-relaxed text-ink/60">
              Whether you run a busy pastry kitchen, stock an office pantry, or drop by for a morning
              juice — every crate and cup starts with the same harvest.
            </p>
            <a
              href="#contact"
              className="group mt-4 inline-flex items-center gap-2 text-sm font-bold text-pine underline decoration-citrus decoration-2 underline-offset-4 hover:text-citrus"
            >
              Request seasonal price sheet
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {SERVICES.map(({ tag, title, copy, image, Icon }, i) => (
            <Reveal key={title} delay={i * 0.1}>
              <article className="group h-full overflow-hidden rounded-[1.75rem] border border-ink/10 bg-paper transition-all duration-500 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-pine/15">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={image}
                    alt={title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/25 via-transparent to-transparent" />
                  <span className="absolute top-4 left-4 rounded-full bg-paper/90 px-3.5 py-1.5 text-[10px] font-bold tracking-[0.16em] text-pine uppercase backdrop-blur">
                    {tag}
                  </span>
                </div>
                <div className="p-7">
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-sage text-pine">
                    <Icon className="h-5 w-5" strokeWidth={2} />
                  </span>
                  <h3 className="headline mt-4 text-2xl font-semibold text-ink">{title}</h3>
                  <p className="mt-2.5 text-[13.5px] leading-relaxed text-ink/60">{copy}</p>
                  <a
                    href="#contact"
                    className="mt-5 inline-flex items-center gap-1.5 text-[13px] font-bold text-pine transition-colors hover:text-citrus"
                  >
                    Start a conversation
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
