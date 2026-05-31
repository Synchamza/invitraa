import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { invitation_id, guest_name, attending, meal_choice, plus_one, message } = body;

    // Validate required fields
    if (!invitation_id || !guest_name?.trim() || attending === undefined || attending === null) {
      return NextResponse.json(
        { error: "Missing required fields: invitation_id, guest_name, attending" },
        { status: 400 }
      );
    }

    const supabase = await createClient();

    // Verify invitation exists and is published (security check)
    const { data: inv, error: invErr } = await supabase
      .from("invitations")
      .select("id")
      .eq("id", invitation_id)
      .eq("status", "published")
      .single();

    if (invErr || !inv) {
      return NextResponse.json({ error: "Invitation not found or not published" }, { status: 404 });
    }

    // Insert RSVP
    const { error } = await supabase.from("rsvp_responses").insert({
      invitation_id,
      guest_name: guest_name.trim(),
      attending: Boolean(attending),
      meal_choice: meal_choice ?? null,
      plus_one: Boolean(plus_one),
      message: message?.trim() ?? null,
    });

    if (error) {
      console.error("Supabase RSVP insert error:", error);
      return NextResponse.json({ error: "Failed to save RSVP" }, { status: 500 });
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("RSVP route error:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
