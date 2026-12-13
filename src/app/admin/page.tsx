import { ArrowLeft, Inbox } from "lucide-react";
import Link from "next/link";
import AdminDashboard from "@/components/admin/AdminDashboard";
import { supabase, isSupabaseConfigured } from "@/lib/supabase";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Inquiry Inbox — RasaTani Fresh",
  description: "Internal inbox for customer inquiries and partnership requests.",
};

export default async function AdminPage() {
  let inquiries: any[] = [];

  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase
      .from("inquiries")
      .select("*")
      .order("created_at", { ascending: false });

    if (!error && data) {
      inquiries = data.map((row) => ({
        ...row,
        createdAt: row.created_at,
      }));
    }
  }

  return (
    <main className="min-h-screen">
      <header className="sticky top-0 z-40 border-b border-ink/10 bg-cream/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 md:px-8">
          <div className="flex items-center gap-3">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-pine text-cream">
              <Inbox className="h-4.5 w-4.5" strokeWidth={2} />
            </span>
            <div>
              <p className="headline text-lg leading-none font-semibold text-ink">
                Inquiry <em className="font-medium text-citrus italic">Inbox</em>
              </p>
              <p className="mt-0.5 text-[10.5px] font-bold tracking-[0.18em] text-ink/45 uppercase">
                RasaTani Fresh — Internal
              </p>
            </div>
          </div>
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-ink/15 px-4 py-2 text-[13px] font-bold text-ink/70 transition hover:border-pine hover:text-pine"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to site
          </Link>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-5 py-10 md:px-8">
        <AdminDashboard initialInquiries={inquiries} />
      </div>
    </main>
  );
}