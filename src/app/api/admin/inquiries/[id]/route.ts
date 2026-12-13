import { supabase, isSupabaseConfigured } from "@/lib/supabase";

export const dynamic = "force-dynamic";

export async function PATCH(
  req: Request,
  ctx: { params: Promise<{ id: string }> }
) {
  if (!isSupabaseConfigured || !supabase) {
    return Response.json({ ok: false, error: "Supabase not configured" }, { status: 503 });
  }

  try {
    const { id } = await ctx.params;
    const numericId = Number(id);
    if (!Number.isInteger(numericId) || numericId <= 0) {
      return Response.json({ ok: false, error: "invalid id" }, { status: 400 });
    }

    const body = await req.json();
    if (!body?.status || !["new", "in-progress", "completed"].includes(body.status)) {
      return Response.json({ ok: false, error: "invalid status" }, { status: 400 });
    }

    const { data, error } = await supabase
      .from("inquiries")
      .update({ status: body.status })
      .eq("id", numericId)
      .select()
      .single();

    if (error || !data) {
      return Response.json({ ok: false, error: "not found" }, { status: 404 });
    }

    return Response.json({
      ok: true,
      inquiry: { ...data, createdAt: data.created_at },
    });
  } catch {
    return Response.json({ ok: false, error: "server" }, { status: 500 });
  }
}