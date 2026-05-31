import { createClient } from "@/lib/supabase/server";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import InviteClient from "./InviteClient";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const supabase = await createClient();
  const { data } = await supabase
    .from("invitations")
    .select("title")
    .eq("slug", slug)
    .eq("status", "published")
    .single();

  return {
    title: data?.title ? `${data.title} — Invitraa` : "You're Invited — Invitraa",
    description: "You've received a digital invitation. Open to view details and RSVP.",
  };
}

export default async function InvitePage({ params }: Props) {
  const { slug } = await params;
  const supabase = await createClient();

  const { data: invitation } = await supabase
    .from("invitations")
    .select("id, title, theme_id, blocks, event_date, slug, envelope_intro")
    .eq("slug", slug)
    .eq("status", "published")
    .single();

  if (!invitation) notFound();

  return <InviteClient invitation={invitation} />;
}
