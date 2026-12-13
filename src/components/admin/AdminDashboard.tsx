"use client";

import { motion } from "framer-motion";
import { Building2, CircleDot, CircleCheck, Inbox, Loader2, Mail, Phone, RefreshCw } from "lucide-react";
import { useMemo, useState, useTransition } from "react";
import {
  INQUIRY_TYPE_LABELS,
  type Inquiry,
  type InquiryStatus,
} from "@/lib/types";
import { EASE } from "../shared";

const STATUS_META: Record<InquiryStatus, { label: string; pill: string; dot: string }> = {
  new: { label: "New", pill: "bg-honey/25 text-ember", dot: "bg-ember" },
  "in-progress": { label: "In Progress", pill: "bg-sage text-pine", dot: "bg-leaf" },
  completed: { label: "Completed", pill: "bg-pine text-cream", dot: "bg-cream" },
};

const FILTERS: { value: InquiryStatus | "all"; label: string }[] = [
  { value: "all", label: "All" },
  { value: "new", label: "New" },
  { value: "in-progress", label: "In Progress" },
  { value: "completed", label: "Completed" },
];

function formatDate(iso: string) {
  return new Date(iso).toLocaleString("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function AdminDashboard({ initialInquiries }: { initialInquiries: Inquiry[] }) {
  const [inquiries, setInquiries] = useState<Inquiry[]>(initialInquiries);
  const [filter, setFilter] = useState<InquiryStatus | "all">("all");
  const [pendingId, setPendingId] = useState<number | null>(null);
  const [isRefreshing, startRefresh] = useTransition();

  const stats = useMemo(() => {
    return {
      total: inquiries.length,
      new: inquiries.filter((i) => i.status === "new").length,
      inProgress: inquiries.filter((i) => i.status === "in-progress").length,
      completed: inquiries.filter((i) => i.status === "completed").length,
    };
  }, [inquiries]);

  const visible = useMemo(
    () => (filter === "all" ? inquiries : inquiries.filter((i) => i.status === filter)),
    [filter, inquiries],
  );

  async function refresh() {
    startRefresh(async () => {
      const res = await fetch("/api/admin/inquiries", { cache: "no-store" });
      const data = (await res.json()) as { ok: boolean; inquiries: Inquiry[] };
      if (data.ok) setInquiries(data.inquiries);
    });
  }

  async function updateStatus(id: number, status: InquiryStatus) {
    setPendingId(id);
    setInquiries((list) => list.map((i) => (i.id === id ? { ...i, status } : i)));
    try {
      await fetch(`/api/admin/inquiries/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
    } finally {
      setPendingId(null);
    }
  }

  const statCards = [
    { label: "New", value: stats.new, className: "text-ember" },
    { label: "In Progress", value: stats.inProgress, className: "text-pine" },
    { label: "Completed", value: stats.completed, className: "text-leaf" },
    { label: "Total", value: stats.total, className: "text-ink" },
  ];

  return (
    <div>
      {/* Stats */}
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {statCards.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06, duration: 0.55, ease: EASE }}
            className="rounded-2xl border border-ink/10 bg-paper p-5"
          >
            <p className={`headline text-3xl font-semibold ${s.className}`}>{s.value}</p>
            <p className="mt-1 text-[10.5px] font-bold tracking-[0.18em] text-ink/50 uppercase">
              {s.label}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Toolbar */}
      <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {FILTERS.map((f) => {
            const active = filter === f.value;
            return (
              <button
                key={f.value}
                onClick={() => setFilter(f.value)}
                className={`rounded-full px-4 py-2 text-xs font-bold transition-all ${
                  active
                    ? "bg-pine text-cream shadow-md shadow-pine/25"
                    : "border border-ink/15 bg-paper text-ink/55 hover:border-pine/50 hover:text-pine"
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>
        <button
          onClick={refresh}
          className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-paper px-4 py-2 text-xs font-bold text-ink/70 transition hover:border-pine hover:text-pine"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${isRefreshing ? "animate-spin" : ""}`} />
          Refresh
        </button>
      </div>

      {/* List */}
      <div className="mt-6 space-y-4">
        {visible.length === 0 && (
          <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-ink/20 bg-paper/60 py-20 text-center">
            <Inbox className="h-10 w-10 text-ink/25" strokeWidth={1.5} />
            <p className="headline mt-4 text-xl font-semibold text-ink/70">Belum ada inquiry</p>
            <p className="mt-1 text-sm text-ink/45">
              Pesan dari formulir website akan muncul di sini.
            </p>
          </div>
        )}

        {visible.map((inq, i) => {
          const meta = STATUS_META[inq.status] ?? STATUS_META.new;
          return (
            <motion.article
              key={inq.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: Math.min(i * 0.05, 0.4), duration: 0.5, ease: EASE }}
              className="rounded-3xl border border-ink/10 bg-paper p-6 transition-shadow hover:shadow-lg hover:shadow-pine/8"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h3 className="headline text-xl font-semibold text-ink">{inq.name}</h3>
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[10px] font-bold tracking-[0.14em] uppercase ${meta.pill}`}
                    >
                      <span className={`h-1.5 w-1.5 rounded-full ${meta.dot}`} />
                      {meta.label}
                    </span>
                    <span className="rounded-full border border-ink/12 px-3 py-1 text-[10px] font-bold tracking-[0.14em] text-ink/55 uppercase">
                      {INQUIRY_TYPE_LABELS[inq.type] ?? inq.type}
                    </span>
                  </div>
                  {inq.company && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-[13px] font-semibold text-ink/60">
                      <Building2 className="h-3.5 w-3.5 text-citrus" />
                      {inq.company}
                    </p>
                  )}
                  <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-[13px] text-ink/55">
                    <a href={`mailto:${inq.email}`} className="flex items-center gap-1.5 hover:text-citrus">
                      <Mail className="h-3.5 w-3.5" />
                      {inq.email}
                    </a>
                    <a
                      href={`https://wa.me/${inq.phone.replace(/[^0-9]/g, "")}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 hover:text-citrus"
                    >
                      <Phone className="h-3.5 w-3.5" />
                      {inq.phone}
                    </a>
                    <span className="text-ink/40">{formatDate(inq.createdAt)}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  {pendingId === inq.id && <Loader2 className="h-4 w-4 animate-spin text-ink/40" />}
                  <div className="flex rounded-full border border-ink/12 bg-cream p-1">
                    {(Object.keys(STATUS_META) as InquiryStatus[]).map((s) => {
                      const active = inq.status === s;
                      return (
                        <button
                          key={s}
                          onClick={() => updateStatus(inq.id, s)}
                          disabled={pendingId === inq.id}
                          title={STATUS_META[s].label}
                          className={`rounded-full px-3 py-1.5 text-[10px] font-bold tracking-wide uppercase transition-all disabled:opacity-60 ${
                            active ? "bg-pine text-cream" : "text-ink/50 hover:text-pine"
                          }`}
                        >
                          {STATUS_META[s].label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <p className="mt-4 rounded-2xl bg-cream/70 px-5 py-4 text-sm leading-relaxed text-ink/75">
                {inq.message}
              </p>
            </motion.article>
          );
        })}
      </div>

      <p className="mt-8 flex items-center gap-2 text-xs text-ink/40">
        <CircleDot className="h-3.5 w-3.5 text-leaf" />
        Tip: mark a message <CircleCheck className="inline h-3.5 w-3.5 text-pine" /> Completed once the
        customer has been followed up via WhatsApp or email.
      </p>
    </div>
  );
}
