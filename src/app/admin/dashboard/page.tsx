import { createAdminClient } from "@/lib/supabase/admin";
import Link from "next/link";
import {
  Users, FileText, Globe, MessageSquare,
  TrendingUp, TrendingDown, Minus, ArrowRight,
} from "lucide-react";

// ── Helpers ───────────────────────────────────────────────────
function startOf(daysAgo: number) {
  const d = new Date();
  d.setDate(d.getDate() - daysAgo);
  d.setHours(0, 0, 0, 0);
  return d.toISOString();
}

function monthStart(monthsAgo = 0) {
  const d = new Date();
  d.setMonth(d.getMonth() - monthsAgo, 1);
  d.setHours(0, 0, 0, 0);
  return d.toISOString();
}

function growth(current: number, previous: number) {
  if (previous === 0) return current > 0 ? 100 : 0;
  return Math.round(((current - previous) / previous) * 100);
}

function timeAgo(date: string) {
  const diff  = Date.now() - new Date(date).getTime();
  const mins  = Math.floor(diff / 60_000);
  const hours = Math.floor(diff / 3_600_000);
  const days  = Math.floor(diff / 86_400_000);
  if (mins  < 1)  return "just now";
  if (hours < 1)  return `${mins}m ago`;
  if (hours < 24) return `${hours}h ago`;
  if (days  < 30) return `${days}d ago`;
  return new Date(date).toLocaleDateString("en-GB", { day: "numeric", month: "short" });
}

// ── Data fetch ────────────────────────────────────────────────
async function getData() {
  const db = createAdminClient();
  const thisMonth = monthStart(0);
  const lastMonth = monthStart(1);
  const today     = startOf(0);

  const [
    { count: totalUsers },
    { count: totalInvites },
    { count: publishedInvites },
    { count: totalRsvps },
    // this month
    { count: usersThisMonth },
    { count: invitesThisMonth },
    { count: rsvpsThisMonth },
    // last month
    { count: usersLastMonth },
    { count: invitesLastMonth },
    { count: rsvpsLastMonth },
    // today
    { count: usersToday },
    { count: rsvpsToday },
    // recent
    { data: recentUsers },
    { data: recentInvites },
    { data: recentRsvps },
  ] = await Promise.all([
    db.from("profiles").select("*", { count: "exact", head: true }),
    db.from("invitations").select("*", { count: "exact", head: true }),
    db.from("invitations").select("*", { count: "exact", head: true }).eq("status", "published"),
    db.from("rsvp_responses").select("*", { count: "exact", head: true }),

    db.from("profiles").select("*", { count: "exact", head: true }).gte("created_at", thisMonth),
    db.from("invitations").select("*", { count: "exact", head: true }).gte("created_at", thisMonth),
    db.from("rsvp_responses").select("*", { count: "exact", head: true }).gte("created_at", thisMonth),

    db.from("profiles").select("*", { count: "exact", head: true }).gte("created_at", lastMonth).lt("created_at", thisMonth),
    db.from("invitations").select("*", { count: "exact", head: true }).gte("created_at", lastMonth).lt("created_at", thisMonth),
    db.from("rsvp_responses").select("*", { count: "exact", head: true }).gte("created_at", lastMonth).lt("created_at", thisMonth),

    db.from("profiles").select("*", { count: "exact", head: true }).gte("created_at", today),
    db.from("rsvp_responses").select("*", { count: "exact", head: true }).gte("created_at", today),

    db.from("profiles").select("id, full_name, email, created_at").order("created_at", { ascending: false }).limit(5),
    db.from("invitations").select("id, title, status, created_at, profiles(email)").order("created_at", { ascending: false }).limit(5),
    db.from("rsvp_responses").select("id, guest_name, attending, created_at, invitations(title)").order("created_at", { ascending: false }).limit(5),
  ]);

  const publishRate = totalInvites ? Math.round(((publishedInvites ?? 0) / totalInvites) * 100) : 0;

  return {
    totalUsers:      totalUsers      ?? 0,
    totalInvites:    totalInvites    ?? 0,
    publishedInvites:publishedInvites?? 0,
    totalRsvps:      totalRsvps      ?? 0,
    publishRate,
    growth: {
      users:   growth(usersThisMonth   ?? 0, usersLastMonth   ?? 0),
      invites: growth(invitesThisMonth ?? 0, invitesLastMonth ?? 0),
      rsvps:   growth(rsvpsThisMonth   ?? 0, rsvpsLastMonth   ?? 0),
    },
    today: {
      users: usersToday ?? 0,
      rsvps: rsvpsToday ?? 0,
    },
    recentUsers:   recentUsers   ?? [],
    recentInvites: recentInvites ?? [],
    recentRsvps:   recentRsvps   ?? [],
  };
}

// ── Stat card ─────────────────────────────────────────────────
function StatCard({
  icon, label, value, growthPct, today, color = "#700C34", href,
}: {
  icon: React.ReactNode; label: string; value: number;
  growthPct?: number; today?: number; color?: string; href?: string;
}) {
  const positive = (growthPct ?? 0) > 0;
  const neutral  = (growthPct ?? 0) === 0;

  const card = (
    <div className={`bg-white border border-rose/20 rounded-2xl px-5 py-5 flex flex-col gap-3 ${href ? "hover:border-wine/30 hover:shadow-sm transition-all cursor-pointer" : ""}`}>
      <div className="flex items-start justify-between">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: color + "18" }}>
          <span style={{ color }}>{icon}</span>
        </div>
        {growthPct !== undefined && (
          <span className={`inline-flex items-center gap-0.5 font-body text-[10px] font-bold px-2 py-1 rounded-full ${
            neutral  ? "bg-smoke/8 text-smoke/50" :
            positive ? "bg-green-50 text-green-600" :
                       "bg-red-50 text-red-500"
          }`}>
            {neutral ? <Minus size={10} /> : positive ? <TrendingUp size={10} /> : <TrendingDown size={10} />}
            {neutral ? "—" : `${positive ? "+" : ""}${growthPct}%`}
          </span>
        )}
      </div>
      <div>
        <div className="font-body text-3xl font-bold text-ink">{value.toLocaleString()}</div>
        <div className="font-body text-xs text-smoke/60 mt-0.5">{label}</div>
        {today !== undefined && (
          <div className="font-body text-[10px] text-smoke/40 mt-1">+{today} today</div>
        )}
        {growthPct !== undefined && (
          <div className="font-body text-[10px] text-smoke/35 mt-0.5">vs last month</div>
        )}
      </div>
    </div>
  );

  return href ? <Link href={href}>{card}</Link> : card;
}

// ── Activity feed item ────────────────────────────────────────
function FeedItem({ emoji, text, sub, time }: { emoji: string; text: string; sub: string; time: string }) {
  return (
    <div className="flex items-start gap-3 py-3">
      <div className="w-8 h-8 rounded-full bg-paper flex items-center justify-center flex-shrink-0 text-sm border border-rose/10">
        {emoji}
      </div>
      <div className="flex-1 min-w-0">
        <p className="font-body text-sm text-ink font-medium truncate">{text}</p>
        <p className="font-body text-xs text-smoke/50 truncate">{sub}</p>
      </div>
      <span className="font-body text-[10px] text-smoke/35 flex-shrink-0 mt-0.5">{timeAgo(time)}</span>
    </div>
  );
}

// ── Page ──────────────────────────────────────────────────────
export default async function AdminDashboard() {
  const d = await getData();

  // Combined activity feed sorted by date
  type FeedEntry = { type: string; text: string; sub: string; time: string };
  const feed: FeedEntry[] = [
    ...d.recentUsers.map((u) => ({
      type: "user",
      text: u.full_name ?? u.email ?? "New user",
      sub:  "New signup",
      time: u.created_at,
    })),
    ...d.recentInvites.map((inv) => ({
      type: "invite",
      text: inv.title,
      sub:  `${inv.status} · ${(inv.profiles as {email?:string}|null)?.email ?? ""}`,
      time: inv.created_at,
    })),
    ...d.recentRsvps.map((r) => ({
      type: "rsvp",
      text: r.guest_name,
      sub:  `RSVP for "${(r.invitations as {title?:string}|null)?.title ?? "invite"}"`,
      time: r.created_at,
    })),
  ].sort((a, b) => new Date(b.time).getTime() - new Date(a.time).getTime()).slice(0, 10);

  const EMOJIS: Record<string, string> = { user: "👤", invite: "📋", rsvp: "💌" };

  return (
    <div className="p-8 max-w-6xl">

      {/* Header */}
      <div className="mb-8 flex items-start justify-between">
        <div>
          <h1 className="text-ink text-3xl font-light" style={{ fontFamily: "var(--font-cormorant)" }}>
            Overview
          </h1>
          <p className="font-body text-sm text-smoke/50 mt-1">
            {new Date().toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}
          </p>
        </div>
        <Link
          href="/admin/analytics"
          className="inline-flex items-center gap-1.5 font-body text-sm text-wine hover:underline"
        >
          View analytics <ArrowRight size={14} />
        </Link>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard
          icon={<Users size={18} />}
          label="Total users"
          value={d.totalUsers}
          growthPct={d.growth.users}
          today={d.today.users}
          color="#700C34"
          href="/admin/users"
        />
        <StatCard
          icon={<FileText size={18} />}
          label="Total invitations"
          value={d.totalInvites}
          growthPct={d.growth.invites}
          color="#2563eb"
          href="/admin/invitations"
        />
        <StatCard
          icon={<Globe size={18} />}
          label="Published"
          value={d.publishedInvites}
          color="#16a34a"
          today={undefined}
        />
        <StatCard
          icon={<MessageSquare size={18} />}
          label="Total RSVPs"
          value={d.totalRsvps}
          growthPct={d.growth.rsvps}
          today={d.today.rsvps}
          color="#7c3aed"
          href="/admin/rsvps"
        />
      </div>

      {/* Secondary stat row */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 mb-10">
        {/* Publish rate */}
        <div className="bg-white border border-rose/20 rounded-2xl px-5 py-4">
          <p className="font-body text-xs text-smoke/50 mb-2">Publish rate</p>
          <div className="flex items-end gap-2 mb-2">
            <span className="font-body text-2xl font-bold text-ink">{d.publishRate}%</span>
            <span className="font-body text-xs text-smoke/40 mb-0.5">of all invitations</span>
          </div>
          <div className="h-2 bg-paper rounded-full overflow-hidden">
            <div className="h-full bg-wine rounded-full transition-all" style={{ width: `${d.publishRate}%` }} />
          </div>
        </div>

        {/* Avg RSVPs */}
        <div className="bg-white border border-rose/20 rounded-2xl px-5 py-4">
          <p className="font-body text-xs text-smoke/50 mb-2">Avg RSVPs / invite</p>
          <span className="font-body text-2xl font-bold text-ink">
            {d.publishedInvites > 0 ? (d.totalRsvps / d.publishedInvites).toFixed(1) : "0"}
          </span>
          <p className="font-body text-[10px] text-smoke/35 mt-1">across published invitations</p>
        </div>

        {/* Draft invites */}
        <div className="bg-white border border-rose/20 rounded-2xl px-5 py-4">
          <p className="font-body text-xs text-smoke/50 mb-2">Draft invitations</p>
          <span className="font-body text-2xl font-bold text-ink">
            {d.totalInvites - d.publishedInvites}
          </span>
          <p className="font-body text-[10px] text-smoke/35 mt-1">not yet published</p>
        </div>
      </div>

      {/* Activity feed */}
      <div className="bg-white border border-rose/20 rounded-2xl overflow-hidden">
        <div className="px-5 py-4 border-b border-rose/10 flex items-center justify-between">
          <h2 className="font-body text-sm font-semibold text-ink">Recent activity</h2>
          <div className="flex gap-3">
            <Link href="/admin/users"       className="font-body text-xs text-wine hover:underline">Users</Link>
            <Link href="/admin/invitations" className="font-body text-xs text-wine hover:underline">Invitations</Link>
            <Link href="/admin/rsvps"       className="font-body text-xs text-wine hover:underline">RSVPs</Link>
          </div>
        </div>
        <div className="px-5 divide-y divide-rose/8">
          {feed.length === 0 ? (
            <p className="font-body text-xs text-smoke/40 py-8 text-center">No activity yet</p>
          ) : (
            feed.map((item, i) => (
              <FeedItem
                key={i}
                emoji={EMOJIS[item.type]}
                text={item.text}
                sub={item.sub}
                time={item.time}
              />
            ))
          )}
        </div>
      </div>

    </div>
  );
}
