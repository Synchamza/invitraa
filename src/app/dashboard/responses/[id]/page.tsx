import { createClient } from "@/lib/supabase/server";
import { redirect, notFound } from "next/navigation";
import ResponsesClient from "./ResponsesClient";

export default async function ResponsesPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createClient();

  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  // Fetch invitation (must belong to this user)
  const { data: invitation } = await supabase
    .from("invitations")
    .select("id, title, event_date, status, occasion")
    .eq("id", id)
    .eq("user_id", user.id)
    .single();

  if (!invitation) notFound();

  // Fetch all RSVP responses, newest first
  const { data: responses } = await supabase
    .from("rsvp_responses")
    .select("id, guest_name, attending, meal_choice, plus_one, message, created_at")
    .eq("invitation_id", id)
    .order("created_at", { ascending: false });

  return (
    <ResponsesClient
      invitation={invitation}
      responses={responses ?? []}
    />
  );
}
