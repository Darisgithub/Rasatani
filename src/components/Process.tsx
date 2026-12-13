import { ClipboardCheck, CupSoda, Snowflake, Sunrise } from "lucide-react";
import { Eyebrow, Reveal } from "./shared";

const STEPS = [
  {
    no: "01",
    Icon: Sunrise,
    title: "Picked at first light",
    copy: "Partner growers harvest to our order sheet — fruit never sits in storage waiting for a buyer.",
  },
  {
    no: "02",
    Icon: ClipboardCheck,
    title: "Graded by hand",
    copy: "Every piece is checked for brix, bruising, and ripeness at our Bogor packhouse before crating.",
  },
  {
    no: "03",
    Icon: Snowflake,
    title: "Cold chain at 4°C",
    copy: "Crates move in chilled trucks. Average harvest-to-kitchen transit is just twelve hours.",
  },
  {
    no: "04",
    Icon: CupSoda,
    title: "Poured & plated",
    copy: "What doesn't ship whole becomes cold-pressed juice and bowls at our cafés the very same day.",
  },
];

export default function Process() {
  return (
    <section className="relative border-y border-ink/10 bg-shell/60 py-24 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <Eyebrow>Cara Kami Bekerja — How It Works</Eyebrow>
          <h2 className="headline mt-5 text-4xl leading-[1.05] font-semibold text-ink md:text-[3.2rem]">
            From orchard row to your door in{" "}
            <em className="font-medium text-citrus italic">four moves.</em>
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-10 md:grid-cols-4 md:gap-6">
          {STEPS.map(({ no, Icon, title, copy }, i) => (
            <Reveal key={no} delay={i * 0.1} className="relative">
              {i < STEPS.length - 1 && (
                <span className="absolute top-7 left-[calc(50%+3rem)] hidden h-px w-[calc(100%-6rem)] border-t-2 border-dashed border-pine/25 md:block" />
              )}
              <div className="relative flex flex-col items-center text-center">
                <div className="relative grid h-14 w-14 place-items-center rounded-full border border-pine/20 bg-paper text-pine shadow-sm">
                  <Icon className="h-6 w-6" strokeWidth={1.75} />
                  <span className="headline absolute -top-2 -right-3 rounded-full bg-citrus px-1.5 py-0.5 text-[10px] font-bold text-cream">
                    {no}
                  </span>
                </div>
                <h3 className="headline mt-5 text-xl font-semibold text-ink">{title}</h3>
                <p className="mt-2 max-w-[16rem] text-[13px] leading-relaxed text-ink/60">{copy}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
