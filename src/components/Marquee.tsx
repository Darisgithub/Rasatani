import { Apple, Banana, Cherry, Citrus, Grape, Leaf } from "lucide-react";

const FRUITS = [
  { name: "Mangga Harum Manis", Icon: Citrus },
  { name: "Buah Naga Merah", Icon: Leaf },
  { name: "Alpukat Mentega", Icon: Leaf },
  { name: "Jeruk Siam Madu", Icon: Citrus },
  { name: "Nanas Madu Subang", Icon: Cherry },
  { name: "Pisang Cavendish", Icon: Banana },
  { name: "Stroberi Lembang", Icon: Cherry },
  { name: "Anggur Red Globe", Icon: Grape },
  { name: "Apel Fuji", Icon: Apple },
];

function Row({ ariaHidden = false }: { ariaHidden?: boolean }) {
  return (
    <div aria-hidden={ariaHidden} className="flex w-max shrink-0 items-center">
      {FRUITS.map(({ name, Icon }) => (
        <span key={name} className="flex items-center">
          <span className="px-7 text-xs font-bold tracking-[0.22em] whitespace-nowrap uppercase">
            {name}
          </span>
          <Icon className="h-4 w-4 text-honey" strokeWidth={2} />
        </span>
      ))}
    </div>
  );
}

export default function Marquee() {
  return (
    <div className="relative overflow-hidden border-y border-pine/20 bg-pine py-4 text-cream">
      <div className="flex w-max animate-marquee">
        <Row />
        <Row ariaHidden />
      </div>
    </div>
  );
}
