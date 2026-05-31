import { createAdminClient } from "@/lib/supabase/admin";
import AdminSearchTable from "@/components/admin/AdminSearchTable";

export default async function AdminInvitationsPage() {
  const db = createAdminClient();

  const { data: invitations } = await db
    .from("invitations")
    .select("id, title, occasion, status, created_at, profiles(email), rsvp_responses(count)")
    .order("created_at", { ascending: false });

  const rows = (invitations ?? []).map((inv) => ({
    id: inv.id,
    title: inv.title,
    owner: (inv.profiles as { email?: string } | null)?.email ?? "—",
    occasion: inv.occasion,
    status: inv.status,
    rsvps:
      Array.isArray(inv.rsvp_responses) && inv.rsvp_responses.length > 0
        ? (inv.rsvp_responses[0] as { count: number }).count
        : 0,
    created: inv.created_at,
  }));

  return (
    <div className="p-8 max-w-6xl">
      <div className="mb-8">
        <h1 className="text-ink text-3xl font-light" style={{ fontFamily: "var(--font-cormorant)" }}>
          Invitations
        </h1>
        <p className="font-body text-sm text-smoke/50 mt-1">
          {rows.length} total · {rows.filter((r) => r.status === "published").length} published
        </p>
      </div>

      <AdminSearchTable type="invitations" rows={rows} />
    </div>
  );
}
