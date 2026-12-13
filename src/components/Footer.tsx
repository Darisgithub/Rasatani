import { ArrowUp, KeyRound, Mail, MapPin, Phone, Sprout } from "lucide-react";
import Link from "next/link";

const EXPLORE = [
  { href: "#about", label: "About" },
  { href: "#supply", label: "Supply & Café" },
  { href: "#harvest", label: "Harvest Catalog" },
  { href: "#branches", label: "Branches" },
  { href: "#contact", label: "Contact" },
];

const HARVEST = [
  { href: "#harvest", label: "Buah Lokal" },
  { href: "#harvest", label: "Buah Impor" },
  { href: "#supply", label: "Wholesale & HORECA" },
  { href: "#supply", label: "Subscriptions & Gifting" },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden rounded-t-[2.5rem] bg-ink pt-16 pb-8 text-cream">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-2.5">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-cream text-pine">
                <Sprout className="h-4.5 w-4.5" strokeWidth={2} />
              </span>
              <span className="headline text-xl font-semibold">
                RasaTani <em className="font-medium text-honey italic">Fresh</em>
              </span>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-cream/55">
              PT RasaTani Fresh Nusantara — a fresh-fruit supplier and neighborhood café network
              connecting Java&apos;s family orchards with the city&apos;s kitchens, grocers, and
              morning tables.
            </p>
            <ul className="mt-7 space-y-3 text-sm text-cream/70">
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-honey" />
                <a href="mailto:hello@rasatani.id" className="transition-colors hover:text-honey">
                  hello@rasatani.id
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-honey" />
                <a
                  href="https://wa.me/6281290001234"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-honey"
                >
                  +62 812-9000-1234
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-honey" />
                <span>Packhouse — Jl. Raya Parung No. 88, Bogor, Jawa Barat</span>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-bold tracking-[0.22em] text-cream/45 uppercase">Explore</h3>
            <ul className="mt-5 space-y-3">
              {EXPLORE.map((l) => (
                <li key={l.label}>
                  <a href={l.href} className="text-sm text-cream/70 transition-colors hover:text-honey">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-bold tracking-[0.22em] text-cream/45 uppercase">Harvest</h3>
            <ul className="mt-5 space-y-3">
              {HARVEST.map((l) => (
                <li key={l.label}>
                  <a href={l.href} className="text-sm text-cream/70 transition-colors hover:text-honey">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-bold tracking-[0.22em] text-cream/45 uppercase">Team</h3>
            <p className="mt-5 text-sm leading-relaxed text-cream/55">
              Internal team? Review and follow up incoming customer inquiries.
            </p>
            <Link
              href="/admin"
              className="mt-4 inline-flex items-center gap-2 rounded-full border border-cream/20 px-5 py-2.5 text-[13px] font-bold text-cream transition hover:border-honey hover:text-honey"
            >
              <KeyRound className="h-4 w-4" />
              Inquiry Inbox
            </Link>
          </div>
        </div>

        <p
          aria-hidden
          className="headline text-outline-cream pointer-events-none mt-14 text-center text-[13.5vw] leading-[0.85] font-bold whitespace-nowrap select-none"
        >
          RasaTani Fresh
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-cream/10 pt-6 text-xs text-cream/40">
          <p>© 2026 PT RasaTani Fresh Nusantara. Orchard supply &amp; neighborhood cafés.</p>
          <p className="tracking-[0.14em] uppercase">Garut · Bogor · Jakarta · Bandung</p>
          <a
            href="#top"
            className="group inline-flex items-center gap-2 font-bold text-cream/70 transition-colors hover:text-honey"
          >
            Back to top
            <span className="grid h-8 w-8 place-items-center rounded-full border border-cream/20 transition group-hover:border-honey">
              <ArrowUp className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5" />
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
