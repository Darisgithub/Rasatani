import { supabase, isSupabaseConfigured } from "@/lib/supabase";

export const dynamic = "force-dynamic";

export async function GET() {
  if (!isSupabaseConfigured || !supabase) {
    return Response.json({ ok: true, inquiries: [] });
  }

  const { data, error } = await supabase
    .from("inquiries")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Supabase fetch error:", error);
    return Response.json({ ok: false, error: "server" }, { status: 500 });
  }

  const inquiries = (data ?? []).map((row) => ({
    ...row,
    createdAt: row.created_at,
  }));

  return Response.json({ ok: true, inquiries });
}