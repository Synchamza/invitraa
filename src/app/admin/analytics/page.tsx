import { createAdminClient } from "@/lib/supabase/admin";
import AnalyticsCharts from "@/components/admin/AnalyticsCharts";
import AnalyticsRangePicker from "@/components/admin/AnalyticsRangePicker";

// ── Group items by day ────────────────────────────────────────
function groupByDay(items: { created_at: string }[], days: number) {
  const map = new Map<string, number>();
  for (let i = days - 1; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    map.set(d.toISOString().split("T")[0], 0);
  }
  for (const item of items) {
    const day = item.created_at.split("T")[0];
    if (map.has(day)) map.set(day, (map.get(day) ?? 0) + 1);
  }
  return Array.from(map.entries()).map(([date, count]) => ({ date, count }));
}

interface Props {
  searchParams: Promise<{ range?: string }>;
}

export default async function AdminAnalyticsPage({ searchParams }: Props) {
  const { range: rangeParam } = await searchParams;
  const range = parseInt(rangeParam ?? "30", 10);
  const validRange = [7, 14, 30, 90].includes(range) ? range : 30;

  const db  = createAdminClient();
  const from = new Date(Date.now() - validRange * 86_400_000).toISOString();

  const [
    { data: signups   },
    { data: invites   },
    { data: rsvps     },
    { data: occasions },
    { count: totalInvites  },
    { count: publishedInvites },
    { count: totalRsvps   },
  ] = await Promise.all([
    db.from("profiles").select("created_at").gte("created_at", from),
    db.from("invitations").select("created_at").gte("created_at", from),
    db.from("rsvp_responses").select("created_at").gte("created_at", from),
    db.from("invitations").select("occasion"),
    db.from("invitations").select("*", { count: "exact", head: true }),
    db.from("invitations").select("*", { count: "exact", head: true }).eq("status", "published"),
    db.from("rsvp_responses").select("*", { count: "exact", head: true }),
  ]);

  // Build time-series chart data
  const signupsByDay  = groupByDay(signups  ?? [], validRange);
  const invitesByDay  = groupByDay(invites  ?? [], validRange);
  const rsvpsByDay    = groupByDay(rsvps    ?? [], validRange);

  const activityData = signupsByDay.map((d, i) => ({
    date:    d.date,
    signups: d.count,
    invites: invitesByDay[i]?.count ?? 0,
    rsvps:   rsvpsByDay[i]?.count   ?? 0,
  }));

  // Occasions breakdown
  const occasionMap = new Map<string, number>();
  for (const inv of occasions ?? []) {
    const key = (inv.occasion as string).replace("_", " ");
    const formatted = key.charAt(0).toUpperCase() + key.slice(1);
    occasionMap.set(formatted, (occasionMap.get(formatted) ?? 0) + 1);
  }
  const occasionsData = Array.from(occasionMap.entries())
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count);

  // Conversion funnel
  const ti = totalInvites    ?? 0;
  const pi = publishedInvites ?? 0;
  const tr = totalRsvps       ?? 0;
  const funnelData = [
    { label: "Invitations created",  value: ti, pct: ti > 0 ? 100                       : 0 },
    { label: "Published",            value: pi, pct: ti > 0 ? Math.round((pi / ti)*100) : 0 },
    { label: "Received RSVPs",       value: tr, pct: ti > 0 ? Math.min(100, Math.round((tr / Math.max(pi,1))*100)) : 0 },
  ];

  // Period stats
  const periodSignups = (signups ?? []).length;
  const periodInvites = (invites ?? []).length;
  const periodRsvps   = (rsvps   ?? []).length;

  return (
    <div className="p-8 max-w-6xl">

      {/* Header */}
      <div className="mb-8 flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-ink text-3xl font-light" style={{ fontFamily: "var(--font-cormorant)" }}>
            Analytics
          </h1>
          <p className="font-body text-sm text-smoke/50 mt-1">
            Platform performance and growth metrics
          </p>
        </div>
        <AnalyticsRangePicker currentRange={validRange} />
      </div>

      {/* Period summary */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        {[
          { label: `Signups (${validRange}d)`,    value: periodSignups, color: "#700C34" },
          { label: `Invites (${validRange}d)`,    value: periodInvites, color: "#2563eb" },
          { label: `RSVPs (${validRange}d)`,      value: periodRsvps,   color: "#7c3aed" },
        ].map(({ label, value, color }) => (
          <div key={label} className="bg-white border border-rose/20 rounded-2xl px-5 py-4">
            <div className="font-body text-2xl font-bold text-ink">{value}</div>
            <div className="font-body text-xs text-smoke/55 mt-0.5">{label}</div>
            <div className="h-1 rounded-full mt-2 opacity-40" style={{ background: color }} />
          </div>
        ))}
      </div>

      {/* Charts */}
      <AnalyticsCharts
        activity={activityData}
        occasions={occasionsData}
        funnel={funnelData}
        range={validRange}
      />

    </div>
  );
}
