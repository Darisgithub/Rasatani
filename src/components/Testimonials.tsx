import { Quote } from "lucide-react";
import { Eyebrow, Reveal } from "./shared";

const TESTIMONIALS = [
  {
    quote:
      "The mangoes arrive at the exact ripeness we need for service. RasaTani is the only supplier that actually reads our prep schedule.",
    name: "Chef Amara Wirya",
    role: "Sana Sini Bistro — Jakarta",
  },
  {
    quote:
      "Twelve hours from tree to our shelf. Customers taste the difference, and our spoilage dropped by a third in the first month.",
    name: "Bimo Prakoso",
    role: "Owner, Kota Kecil Grocer — Bekasi",
  },
  {
    quote:
      "Their café team trained our baristas on the cold-pressed menu. It feels less like a vendor relationship, more like family.",
    name: "Nadia Larasati",
    role: "Founder, Pagi Coffee House — Bandung",
  },
];

export default function Testimonials() {
  return (
    <section className="relative px-4 py-6 md:px-6">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-pine px-6 py-16 text-cream md:px-14 md:py-20">
        <div className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-honey/15 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 -left-24 h-80 w-80 rounded-full bg-leaf/25 blur-3xl" />
        <Quote
          aria-hidden
          className="pointer-events-none absolute top-10 right-10 h-28 w-28 text-cream/8 md:h-40 md:w-40"
          strokeWidth={1}
        />

        <Reveal className="relative max-w-2xl">
          <Eyebrow light>Kata Mereka — Partners</Eyebrow>
          <h2 className="headline mt-5 text-4xl leading-[1.05] font-semibold md:text-[3.2rem]">
            Kitchens that cook with <em className="font-medium text-honey italic">our harvest.</em>
          </h2>
        </Reveal>

        <div className="relative mt-12 grid gap-5 md:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.1}>
              <blockquote className="flex h-full flex-col rounded-3xl border border-cream/12 bg-cream/[0.06] p-7 backdrop-blur-sm transition-colors duration-500 hover:bg-cream/10">
                <Quote className="h-6 w-6 text-honey" strokeWidth={2} />
                <p className="headline mt-4 flex-1 text-[17px] leading-relaxed font-medium text-cream/90 italic">
                  “{t.quote}”
                </p>
                <footer className="mt-6 border-t border-cream/12 pt-4">
                  <p className="text-sm font-bold">{t.name}</p>
                  <p className="mt-0.5 text-xs text-cream/55">{t.role}</p>
                </footer>
              </blockquote>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
