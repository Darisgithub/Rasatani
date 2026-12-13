import { NextResponse } from "next/server";
import { z } from "zod";
import { supabase, isSupabaseConfigured } from "@/lib/supabase";

const inquirySchema = z.object({
  name: z.string().trim().min(2, "Nama minimal 2 karakter.").max(100),
  company: z.string().trim().max(120).optional().or(z.literal("")),
  email: z.string().trim().email("Format email tidak valid.").max(150),
  phone: z
    .string()
    .trim()
    .min(8, "Nomor WhatsApp minimal 8 digit.")
    .max(20, "Nomor WhatsApp maksimal 20 karakter.")
    .regex(/^[+0-9()\-\s]+$/, "Nomor WhatsApp hanya boleh berisi angka dan + ( ) -"),
  type: z.enum(["produk", "kerja-sama", "pemasokan", "lainnya"]),
  message: z.string().trim().min(10, "Pesan minimal 10 karakter.").max(2000),
});

export async function POST(req: Request) {
  if (!isSupabaseConfigured || !supabase) {
    return NextResponse.json(
      { ok: false, error: "server", message: "Backend tidak dikonfigurasi. Hubungi admin." },
      { status: 503 },
    );
  }

  try {
    const body = await req.json();
    const parsed = inquirySchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: "validation", issues: z.flattenError(parsed.error).fieldErrors },
        { status: 400 },
      );
    }

    const { company, ...rest } = parsed.data;
    const { data, error } = await supabase
      .from("inquiries")
      .insert({ ...rest, company: company ?? null })
      .select("id")
      .single();

    if (error) {
      console.error("Supabase insert error:", error);
      return NextResponse.json(
        { ok: false, error: "server", message: "Gagal menyimpan pesan." },
        { status: 500 },
      );
    }

    return NextResponse.json({ ok: true, id: data.id }, { status: 201 });
  } catch {
    return NextResponse.json(
      { ok: false, error: "server", message: "Gagal menyimpan pesan." },
      { status: 500 },
    );
  }
}