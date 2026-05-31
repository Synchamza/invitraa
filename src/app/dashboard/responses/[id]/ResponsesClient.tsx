"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Users,
  Heart,
  HeartCrack,
  UserPlus,
  Download,
  Check,
  X,
} from "lucide-react";

interface Response {
  id: string;
  guest_name: string;
  attending: boolean;
  meal_choice: string | null;
  plus_one: boolean;
  message: string | null;
  created_at: string;
}

interface Invitation {
  id: string;
  title: string;
  event_date: string | null;
  status: string;
  occasion: string;
}

interface Props {
  invitation: Invitation;
  responses: Response[];
}

type Filter = "all" | "attending" | "declined";

// ── Helpers ───────────────────────────────────────────────────
function initials(name: string) {
  return name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

function timeAgo(dateStr: string) {
  const diff = Date.now() - new Date(dateStr).getTime();
  const mins  = Math.floor(diff / 60_000);
  const hours = Math.floor(diff / 3_600_000);
  const days  = Math.floor(diff / 86_400_000);
  if (mins < 1)   return "just now";
  if (mins < 60)  return `${mins}m ago`;
  if (hours < 24) return `${hours}h ago`;
  if (days < 30)  return `${days}d ago`;
  return new Date(dateStr).toLocaleDateString("en-GB", { day: "numeric", month: "short" });
}

function exportCsv(responses: Response[], title: string) {
  const rows = [
    ["Name", "Attending", "Plus One", "Meal Choice", "Message", "Submitted"],
    ...responses.map((r) => [
      r.guest_name,
      r.attending ? "Yes" : "No",
      r.plus_one ? "Yes" : "No",
      r.meal_choice ?? "",
      (r.message ?? "").replace(/,/g, " "),
      new Date(r.created_at).toLocaleDateString("en-GB"),
    ]),
  ];
  const csv = rows.map((r) => r.join(",")).join("\n");
  const blob = new Blob([csv], { type: "text/csv" });
  const url  = URL.createObjectURL(blob);
  const a    = document.createElement("a");
  a.href     = url;
  a.download = `${title.toLowerCase().replace(/\s+/g, "-")}-rsvps.csv`;
  a.click();
  URL.revokeObjectURL(url);
}

// ── Stat card ─────────────────────────────────────────────────
function StatCard({
  icon,
  label,
  value,
  sub,
  accent,
}: {
  icon: React.ReactNode;
  label: string;
  value: number | string;
  sub?: string;
  accent?: string;
}) {
  return (
    <div className="bg-white border border-rose/20 rounded-2xl px-5 py-4 flex items-center gap-4">
      <div
        className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
        style={{ background: accent ? accent + "18" : "#700C3418" }}
      >
        {icon}
      </div>
      <div>
        <div className="font-body text-2xl font-semibold text-ink leading-none">{value}</div>
        <div className="font-body text-xs text-smoke/60 mt-0.5">{label}</div>
        {sub && <div className="font-body text-[10px] text-smoke/40 mt-0.5">{sub}</div>}
      </div>
    </div>
  );
}

// ── Response card ─────────────────────────────────────────────
function ResponseCard({ r }: { r: Response }) {
  const bg = r.attending ? "#16a34a" : "#dc2626";

  return (
    <div className="bg-white border border-rose/20 rounded-2xl p-5 flex gap-4">
      {/* Avatar */}
      <div
        className="w-10 h-10 rounded-full flex-shrink-0 flex items-center justify-center text-white font-body text-sm font-bold"
        style={{ background: bg + "CC" }}
      >
        {initials(r.guest_name)}
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2 flex-wrap">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="font-body text-sm font-semibold text-ink">{r.guest_name}</span>

            {/* Attending chip */}
            <span
              className={`inline-flex items-center gap-1 font-body text-[10px] font-bold px-2 py-0.5 rounded-full ${
                r.attending
                  ? "bg-green-50 text-green-700"
                  : "bg-red-50 text-red-600"
              }`}
            >
              {r.attending ? <Check size={10} /> : <X size={10} />}
              {r.attending ? "Attending" : "Declined"}
            </span>

            {/* Plus one */}
            {r.attending && r.plus_one && (
              <span className="inline-flex items-center gap-1 font-body text-[10px] font-medium px-2 py-0.5 rounded-full bg-wine/8 text-wine">
                <UserPlus size={10} />
                +1
              </span>
            )}

            {/* Meal */}
            {r.meal_choice && (
              <span className="font-body text-[10px] text-smoke/60 px-2 py-0.5 rounded-full bg-paper border border-rose/20">
                {r.meal_choice}
              </span>
            )}
          </div>

          {/* Time */}
          <span className="font-body text-xs text-smoke/40 flex-shrink-0">{timeAgo(r.created_at)}</span>
        </div>

        {/* Message */}
        {r.message && (
          <p
            className="mt-2 text-sm leading-relaxed opacity-70"
            style={{ fontFamily: "var(--font-cormorant)", color: "#3A1820", fontStyle: "italic" }}
          >
            &ldquo;{r.message}&rdquo;
          </p>
        )}
      </div>
    </div>
  );
}

// ── Main ──────────────────────────────────────────────────────
export default function ResponsesClient({ invitation, responses }: Props) {
  const [filter, setFilter] = useState<Filter>("all");

  const attending = responses.filter((r) => r.attending);
  const declined  = responses.filter((r) => !r.attending);
  const plusOnes  = attending.filter((r) => r.plus_one).length;
  const total     = responses.length;
  const pct       = total > 0 ? Math.round((attending.length / total) * 100) : 0;

  const visible =
    filter === "attending" ? attending :
    filter === "declined"  ? declined  :
    responses;

  const eventDateStr = invitation.event_date
    ? new Date(invitation.event_date).toLocaleDateString("en-GB", {
        weekday: "long", day: "numeric", month: "long", year: "numeric",
      })
    : null;

  return (
    <div className="min-h-screen bg-paper">

      {/* Navbar */}
      <header className="bg-white border-b border-rose/20 sticky top-0 z-40">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between gap-4">
          <Link
            href="/dashboard"
            className="flex items-center gap-1.5 font-body text-sm text-smoke hover:text-wine transition-colors flex-shrink-0"
          >
            <ArrowLeft size={15} />
            Dashboard
          </Link>

          <div className="flex-1 min-w-0">
            <p
              className="text-ink text-xl font-light truncate"
              style={{ fontFamily: "var(--font-cormorant)" }}
            >
              {invitation.title}
            </p>
          </div>

          {responses.length > 0 && (
            <button
              onClick={() => exportCsv(responses, invitation.title)}
              className="flex items-center gap-1.5 font-body text-xs font-medium text-smoke hover:text-wine border border-rose/20 hover:border-wine/30 rounded-full px-3 py-1.5 transition-colors flex-shrink-0"
            >
              <Download size={13} />
              Export CSV
            </button>
          )}
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-10">

        {/* Title block */}
        <div className="mb-8">
          <h1
            className="text-ink text-4xl font-light"
            style={{ fontFamily: "var(--font-cormorant)" }}
          >
            RSVP Responses
          </h1>
          {eventDateStr && (
            <p className="font-body text-sm text-smoke/60 mt-1">{eventDateStr}</p>
          )}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-8">
          <StatCard
            icon={<Users size={18} style={{ color: "#700C34" }} />}
            label="Total responses"
            value={total}
          />
          <StatCard
            icon={<Heart size={18} style={{ color: "#16a34a" }} />}
            label="Attending"
            value={attending.length}
            sub={total > 0 ? `${pct}% of guests` : undefined}
            accent="#16a34a"
          />
          <StatCard
            icon={<HeartCrack size={18} style={{ color: "#dc2626" }} />}
            label="Declined"
            value={declined.length}
            accent="#dc2626"
          />
          <StatCard
            icon={<UserPlus size={18} style={{ color: "#700C34" }} />}
            label="Plus ones"
            value={plusOnes}
          />
        </div>

        {/* Empty state */}
        {total === 0 ? (
          <div className="bg-white border border-rose/20 rounded-2xl p-16 text-center">
            <div className="w-14 h-14 rounded-full bg-wine/8 flex items-center justify-center mx-auto mb-4">
              <Users size={22} className="text-wine" />
            </div>
            <h2
              className="text-ink text-2xl font-light mb-2"
              style={{ fontFamily: "var(--font-cormorant)" }}
            >
              No responses yet
            </h2>
            <p className="font-body text-sm text-smoke/60 max-w-xs mx-auto">
              Once guests open your invite and RSVP, their responses will appear here.
            </p>
            {invitation.status !== "published" && (
              <div className="mt-6 inline-flex items-center gap-2 bg-wine/8 text-wine font-body text-xs font-medium px-4 py-2 rounded-full">
                ⚠ Your invite is not published yet
              </div>
            )}
          </div>
        ) : (
          <>
            {/* Filter tabs */}
            <div className="flex gap-1 mb-5 bg-white border border-rose/20 rounded-xl p-1 w-fit">
              {(["all", "attending", "declined"] as Filter[]).map((f) => {
                const count = f === "all" ? total : f === "attending" ? attending.length : declined.length;
                return (
                  <button
                    key={f}
                    onClick={() => setFilter(f)}
                    className={`font-body text-xs font-medium px-4 py-1.5 rounded-lg transition-all capitalize ${
                      filter === f
                        ? "bg-wine text-blush shadow-sm"
                        : "text-smoke/60 hover:text-smoke"
                    }`}
                  >
                    {f} <span className="opacity-60">({count})</span>
                  </button>
                );
              })}
            </div>

            {/* Response list */}
            <div className="space-y-3">
              {visible.length === 0 ? (
                <p className="font-body text-sm text-smoke/50 text-center py-12">
                  No {filter} responses.
                </p>
              ) : (
                visible.map((r) => <ResponseCard key={r.id} r={r} />)
              )}
            </div>
          </>
        )}
      </main>
    </div>
  );
}
