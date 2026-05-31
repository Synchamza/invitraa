import { createAdminClient } from "@/lib/supabase/admin";
import AdminRsvpsTable from "@/components/admin/AdminRsvpsTable";

export default async function AdminRsvpsPage() {
  const db = createAdminClient();

  const { data: rsvps } = await db
    .from("rsvp_responses")
    .select("id, guest_name, attending, meal_choice, plus_one, message, created_at, invitations(id, title)")
    .order("created_at", { ascending: false });

  const rows = (rsvps ?? []).map((r) => ({
    id:           r.id,
    guest_name:   r.guest_name,
    attending:    r.attending,
    meal_choice:  r.meal_choice  ?? null,
    plus_one:     r.plus_one,
    message:      r.message      ?? null,
    created_at:   r.created_at,
    invite_id:    (r.invitations as { id?: string } | null)?.id    ?? "",
    invite_title: (r.invitations as { title?: string } | null)?.title ?? "—",
  }));

  const attending = rows.filter((r) => r.attending).length;
  const declined  = rows.filter((r) => !r.attending).length;
  const plusOnes  = rows.filter((r) => r.attending && r.plus_one).length;

  return (
    <div className="p-8 max-w-6xl">
      <div className="mb-8">
        <h1 className="text-ink text-3xl font-light" style={{ fontFamily: "var(--font-cormorant)" }}>
          All RSVPs
        </h1>
        <p className="font-body text-sm text-smoke/50 mt-1">
          {rows.length} total · {attending} attending · {declined} declined · {plusOnes} plus ones
        </p>
      </div>

      {/* Quick stats */}
      <div className="grid grid-cols-4 gap-3 mb-8">
        {[
          { label: "Total",     value: rows.length, color: "#700C34" },
          { label: "Attending", value: attending,   color: "#16a34a" },
          { label: "Declined",  value: declined,    color: "#dc2626" },
          { label: "Plus ones", value: plusOnes,    color: "#7c3aed" },
        ].map(({ label, value, color }) => (
          <div key={label} className="bg-white border border-rose/20 rounded-xl px-4 py-3 text-center">
            <div className="font-body text-2xl font-bold" style={{ color }}>{value}</div>
            <div className="font-body text-[10px] text-smoke/50 uppercase tracking-wide mt-0.5">{label}</div>
          </div>
        ))}
      </div>

      <AdminRsvpsTable rows={rows} />
    </div>
  );
}
