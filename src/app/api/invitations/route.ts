import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function POST(req: NextRequest) {
  try {
    const supabase = await createClient();

    // Auth check
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { title, occasion, theme_id } = await req.json();

    if (!title?.trim()) {
      return NextResponse.json({ error: "Title is required" }, { status: 400 });
    }

    const { data: invitation, error } = await supabase
      .from("invitations")
      .insert({
        user_id:  user.id,
        title:    title.trim(),
        occasion: occasion ?? "wedding",
        theme_id: theme_id ?? "ivory-garden",
        blocks:   [],
        status:   "draft",
      })
      .select("id")
      .single();

    if (error || !invitation) {
      console.error("Create invitation error:", error);
      return NextResponse.json({ error: "Failed to create invitation" }, { status: 500 });
    }

    return NextResponse.json({ id: invitation.id });
  } catch (err) {
    console.error("POST /api/invitations error:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
