import { NextResponse } from "next/server";
import { z } from "zod";
import { supabase } from "@/lib/supabase";

const patchSchema = z.object({
  status: z.enum(["new", "in-progress", "completed"]),
});

export async function PATCH(
  req: Request,
  ctx: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await ctx.params;
    const numericId = Number(id);
    if (!Number.isInteger(numericId) || numericId <= 0) {
      return NextResponse.json({ ok: false, error: "invalid id" }, { status: 400 });
    }

    const parsed = patchSchema.safeParse(await req.json());
    if (!parsed.success) {
      return NextResponse.json({ ok: false, error: "invalid status" }, { status: 400 });
    }

    const { data, error } = await supabase
      .from("inquiries")
      .update({ status: parsed.data.status })
      .eq("id", numericId)
      .select()
      .single();

    if (error || !data) {
      return NextResponse.json({ ok: false, error: "not found" }, { status: 404 });
    }

    return NextResponse.json({
      ok: true,
      inquiry: { ...data, createdAt: data.created_at },
    });
  } catch {
    return NextResponse.json({ ok: false, error: "server" }, { status: 500 });
  }
}