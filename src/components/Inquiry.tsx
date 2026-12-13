"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Loader2,
  Mail,
  MapPin,
  Phone,
  RotateCcw,
  Send,
} from "lucide-react";
import { useEffect, useState } from "react";
import { INQUIRY_TYPES, type InquiryType } from "@/lib/types";
import { EASE, Eyebrow, Reveal } from "./shared";

type FormState = {
  name: string;
  company: string;
  email: string;
  phone: string;
  type: InquiryType;
  message: string;
};

const INITIAL: FormState = {
  name: "",
  company: "",
  email: "",
  phone: "",
  type: "produk",
  message: "",
};

const CONTACTS = [
  { Icon: Mail, label: "Email", value: "hello@rasatani.id", href: "mailto:hello@rasatani.id" },
  { Icon: Phone, label: "WhatsApp", value: "+62 812-9000-1234", href: "https://wa.me/6281290001234" },
  {
    Icon: MapPin,
    label: "Packhouse",
    value: "Jl. Raya Parung No. 88, Bogor, Jawa Barat",
    href: "https://maps.google.com/?q=Jl.+Raya+Parung+No.88,+Bogor",
  },
  { Icon: Clock, label: "Packhouse hours", value: "Mon–Sat, 05.00–17.00 WIB", href: null },
];

function validate(form: FormState) {
  const errors: Partial<Record<keyof FormState, string>> = {};
  if (form.name.trim().length < 2) errors.name = "Nama minimal 2 karakter.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) errors.email = "Format email tidak valid.";
  if (!/^[+0-9()\-\s]{8,20}$/.test(form.phone.trim()))
    errors.phone = "Nomor WhatsApp tidak valid (8–20 digit).";
  if (form.message.trim().length < 10) errors.message = "Ceritakan kebutuhan Anda (min. 10 karakter).";
  return errors;
}

export default function Inquiry() {
  const [form, setForm] = useState<FormState>(INITIAL);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [ticketId, setTicketId] = useState<number | null>(null);

  useEffect(() => {
    const handler = (e: Event) => {
      const detail = (e as CustomEvent<{ type?: InquiryType; message?: string }>).detail;
      setForm((f) => ({
        ...f,
        type: detail?.type ?? f.type,
        message: detail?.message ?? f.message,
      }));
      setStatus("idle");
    };
    window.addEventListener("rasatani:prefill", handler);
    return () => window.removeEventListener("rasatani:prefill", handler);
  }, []);

  const set = (key: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm((f) => ({ ...f, [key]: e.target.value }));
    setErrors((err) => ({ ...err, [key]: undefined }));
  };

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errs = validate(form);
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setStatus("submitting");
    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = (await res.json()) as { ok: boolean; id?: number };
      if (!res.ok || !data.ok) throw new Error("failed");
      setTicketId(data.id ?? null);
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  function reset() {
    setForm(INITIAL);
    setErrors({});
    setTicketId(null);
    setStatus("idle");
  }

  return (
    <section id="contact" className="relative py-24 md:py-32">
      <div className="pointer-events-none absolute top-20 -left-32 h-96 w-96 rounded-full bg-honey/15 blur-3xl" />
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-14 px-5 md:px-8 lg:grid-cols-5">
        {/* Left — pitch + contact cards */}
        <div className="lg:col-span-2">
          <Reveal>
            <Eyebrow>Kontak — Inquiry</Eyebrow>
            <h2 className="headline mt-5 text-4xl leading-[1.05] font-semibold text-ink md:text-[3.2rem]">
              Tell us what your{" "}
              <em className="font-medium text-citrus italic">kitchen needs.</em>
            </h2>
            <p className="mt-5 max-w-md text-[15px] leading-relaxed text-ink/65">
              Wholesale supply, café partnerships, gifting, or just a question about this week&apos;s
              harvest — one form, straight to our team&apos;s morning briefing.
            </p>
          </Reveal>

          <Reveal delay={0.12}>
            <ul className="mt-9 space-y-4">
              {CONTACTS.map(({ Icon, label, value, href }) => (
                <li key={label} className="flex items-center gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-ink/10 bg-paper text-pine">
                    <Icon className="h-4.5 w-4.5" strokeWidth={2} />
                  </span>
                  <div>
                    <p className="text-[10.5px] font-bold tracking-[0.18em] text-ink/45 uppercase">
                      {label}
                    </p>
                    {href ? (
                      <a
                        href={href}
                        target={href.startsWith("http") ? "_blank" : undefined}
                        rel="noopener noreferrer"
                        className="text-sm font-semibold text-ink transition-colors hover:text-citrus"
                      >
                        {value}
                      </a>
                    ) : (
                      <p className="text-sm font-semibold text-ink">{value}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="mt-9 rounded-2xl border border-leaf/25 bg-sage/50 p-5">
              <p className="text-[13px] leading-relaxed text-pine">
                <span className="font-bold">Need it before sunrise?</span> For urgent standing orders,
                WhatsApp gets the fastest reply — our dispatch team is on the road by 04.30.
              </p>
            </div>
          </Reveal>
        </div>

        {/* Right — form card */}
        <Reveal delay={0.1} className="lg:col-span-3">
          <div className="relative overflow-hidden rounded-[2rem] border border-ink/10 bg-paper p-7 shadow-2xl shadow-pine/10 md:p-10">
            <AnimatePresence mode="wait">
              {status === "success" ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.6, ease: EASE }}
                  className="flex min-h-[28rem] flex-col items-center justify-center text-center"
                >
                  <motion.span
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 260, damping: 18, delay: 0.15 }}
                    className="grid h-20 w-20 place-items-center rounded-full bg-sage text-pine"
                  >
                    <CheckCircle2 className="h-10 w-10" strokeWidth={1.75} />
                  </motion.span>
                  <h3 className="headline mt-7 text-3xl font-semibold text-ink">
                    Pesan terkirim{form.name ? `, ${form.name.split(" ")[0]}` : ""}!
                  </h3>
                  <p className="mt-3 max-w-sm text-sm leading-relaxed text-ink/60">
                    Terima kasih — your inquiry is in our morning briefing. We reply within one harvest
                    day via WhatsApp or email.
                  </p>
                  {ticketId !== null && (
                    <p className="mt-4 rounded-full border border-ink/10 bg-cream px-4 py-1.5 text-xs font-bold tracking-[0.14em] text-pine uppercase">
                      Reference #{String(ticketId).padStart(5, "0")}
                    </p>
                  )}
                  <button
                    onClick={reset}
                    className="mt-8 inline-flex items-center gap-2 rounded-full border border-ink/15 px-6 py-3 text-sm font-bold text-ink transition hover:border-pine hover:text-pine"
                  >
                    <RotateCcw className="h-4 w-4" />
                    Send another message
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.5, ease: EASE }}
                  onSubmit={onSubmit}
                  noValidate
                  className="space-y-5"
                >
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="name" className="mb-1.5 block text-[11px] font-bold tracking-[0.16em] text-ink/55 uppercase">
                        Nama Lengkap <span className="text-citrus">*</span>
                      </label>
                      <input
                        id="name"
                        type="text"
                        value={form.name}
                        onChange={set("name")}
                        placeholder="Sinta Maharani"
                        className={`field ${errors.name ? "field-error" : ""}`}
                      />
                      {errors.name && <p className="mt-1.5 text-xs font-medium text-red-600">{errors.name}</p>}
                    </div>
                    <div>
                      <label htmlFor="company" className="mb-1.5 block text-[11px] font-bold tracking-[0.16em] text-ink/55 uppercase">
                        Perusahaan <span className="font-medium normal-case text-ink/35">(opsional)</span>
                      </label>
                      <input
                        id="company"
                        type="text"
                        value={form.company}
                        onChange={set("company")}
                        placeholder="Kafe Pagi, Resto Sana Sini…"
                        className="field"
                      />
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="email" className="mb-1.5 block text-[11px] font-bold tracking-[0.16em] text-ink/55 uppercase">
                        Email <span className="text-citrus">*</span>
                      </label>
                      <input
                        id="email"
                        type="email"
                        value={form.email}
                        onChange={set("email")}
                        placeholder="anda@perusahaan.co.id"
                        className={`field ${errors.email ? "field-error" : ""}`}
                      />
                      {errors.email && <p className="mt-1.5 text-xs font-medium text-red-600">{errors.email}</p>}
                    </div>
                    <div>
                      <label htmlFor="phone" className="mb-1.5 block text-[11px] font-bold tracking-[0.16em] text-ink/55 uppercase">
                        Nomor WhatsApp <span className="text-citrus">*</span>
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        value={form.phone}
                        onChange={set("phone")}
                        placeholder="+62 812-xxxx-xxxx"
                        className={`field ${errors.phone ? "field-error" : ""}`}
                      />
                      {errors.phone && <p className="mt-1.5 text-xs font-medium text-red-600">{errors.phone}</p>}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="type" className="mb-1.5 block text-[11px] font-bold tracking-[0.16em] text-ink/55 uppercase">
                      Jenis Inquiry <span className="text-citrus">*</span>
                    </label>
                    <div className="relative">
                      <select
                        id="type"
                        value={form.type}
                        onChange={set("type")}
                        className="field appearance-none pr-10"
                      >
                        {INQUIRY_TYPES.map((t) => (
                          <option key={t.value} value={t.value}>
                            {t.label}
                          </option>
                        ))}
                      </select>
                      <ArrowRight className="pointer-events-none absolute top-1/2 right-4 h-4 w-4 rotate-90 text-ink/40" />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="message" className="mb-1.5 block text-[11px] font-bold tracking-[0.16em] text-ink/55 uppercase">
                      Pesan / Kebutuhan <span className="text-citrus">*</span>
                    </label>
                    <textarea
                      id="message"
                      rows={4}
                      value={form.message}
                      onChange={set("message")}
                      placeholder="Contoh: Kami kafe di Kemang, butuh pasokan alpukat & mangga 20 kg/minggu…"
                      className={`field resize-none ${errors.message ? "field-error" : ""}`}
                    />
                    {errors.message && (
                      <p className="mt-1.5 text-xs font-medium text-red-600">{errors.message}</p>
                    )}
                  </div>

                  {status === "error" && (
                    <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-[13px] font-medium text-red-700">
                      Maaf, pesan gagal terkirim. Coba lagi atau hubungi kami langsung via WhatsApp.
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="group inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-pine px-8 py-4 text-sm font-bold text-cream transition-all hover:bg-moss hover:shadow-xl hover:shadow-pine/25 disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
                  >
                    {status === "submitting" ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Sending…
                      </>
                    ) : (
                      <>
                        Send Inquiry
                        <Send className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5" />
                      </>
                    )}
                  </button>
                  <p className="text-xs text-ink/45">
                    Dengan mengirim form, Anda setuju dihubungi tim RasaTani Fresh terkait inquiry ini.
                  </p>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
