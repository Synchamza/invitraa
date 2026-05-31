"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { Search, Check, X, Download, ExternalLink } from "lucide-react";

interface RsvpRow {
  id:           string;
  guest_name:   string;
  attending:    boolean;
  meal_choice:  string | null;
  plus_one:     boolean;
  message:      string | null;
  created_at:   string;
  invite_id:    string;
  invite_title: string;
}

function fmtDate(s: string) {
  return new Date(s).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
}

function initials(name: string) {
  return name.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();
}

function exportCsv(rows: RsvpRow[]) {
  const csv = [
    ["Guest", "Attending", "Plus One", "Meal", "Message", "Invitation", "Date"],
    ...rows.map((r) => [
      r.guest_name,
      r.attending ? "Yes" : "No",
      r.plus_one  ? "Yes" : "No",
      r.meal_choice ?? "",
      (r.message ?? "").replace(/,/g, " "),
      r.invite_title.replace(/,/g, " "),
      fmtDate(r.created_at),
    ]),
  ].map((row) => row.join(",")).join("\n");

  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
  a.download = "all-rsvps.csv";
  a.click();
}

export default function AdminRsvpsTable({ rows }: { rows: RsvpRow[] }) {
  const [search,  setSearch]  = useState("");
  const [filter,  setFilter]  = useState<"all"|"attending"|"declined">("all");

  const visible = useMemo(() => {
    const q = search.toLowerCase();
    return rows.filter((r) => {
      const matchSearch =
        !q ||
        r.guest_name.toLowerCase().includes(q)   ||
        r.invite_title.toLowerCase().includes(q) ||
        (r.meal_choice ?? "").toLowerCase().includes(q);
      const matchFilter =
        filter === "all" ||
        (filter === "attending" &&  r.attending) ||
        (filter === "declined"  && !r.attending);
      return matchSearch && matchFilter;
    });
  }, [rows, search, filter]);

  return (
    <div>
      {/* Controls */}
      <div className="flex items-center gap-3 mb-4 flex-wrap">
        <div className="relative flex-1 min-w-48">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-smoke/40" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by guest, invitation…"
            className="w-full pl-9 pr-4 py-2 bg-white border border-rose/20 rounded-xl font-body text-sm text-ink outline-none focus:border-wine/40 transition-colors placeholder:text-smoke/30"
          />
        </div>

        <div className="flex gap-1 bg-white border border-rose/20 rounded-xl p-1">
          {(["all", "attending", "declined"] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`font-body text-xs font-medium px-3 py-1.5 rounded-lg transition-all capitalize ${
                filter === f ? "bg-wine text-blush" : "text-smoke/60 hover:text-smoke"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <span className="font-body text-xs text-smoke/40">{visible.length} results</span>

        {rows.length > 0 && (
          <button
            onClick={() => exportCsv(visible)}
            className="flex items-center gap-1.5 font-body text-xs font-medium text-smoke hover:text-wine border border-rose/20 hover:border-wine/30 rounded-xl px-3 py-2 transition-colors"
          >
            <Download size={13} />
            Export CSV
          </button>
        )}
      </div>

      {/* Table */}
      <div className="bg-white border border-rose/20 rounded-2xl overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-rose/10">
              <th className="px-5 py-3 text-left font-body text-[10px] font-semibold text-smoke/50 uppercase tracking-widest">Guest</th>
              <th className="px-5 py-3 text-center font-body text-[10px] font-semibold text-smoke/50 uppercase tracking-widest">Status</th>
              <th className="px-5 py-3 text-left font-body text-[10px] font-semibold text-smoke/50 uppercase tracking-widest hidden md:table-cell">Invitation</th>
              <th className="px-5 py-3 text-left font-body text-[10px] font-semibold text-smoke/50 uppercase tracking-widest hidden lg:table-cell">Meal</th>
              <th className="px-5 py-3 text-left font-body text-[10px] font-semibold text-smoke/50 uppercase tracking-widest hidden xl:table-cell">Message</th>
              <th className="px-5 py-3 text-right font-body text-[10px] font-semibold text-smoke/50 uppercase tracking-widest hidden sm:table-cell">Date</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-rose/8">
            {visible.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-5 py-12 text-center font-body text-sm text-smoke/40">
                  No RSVPs found
                </td>
              </tr>
            ) : visible.map((r) => (
              <tr key={r.id} className="hover:bg-paper/60 transition-colors">
                {/* Guest */}
                <td className="px-5 py-3">
                  <div className="flex items-center gap-2.5">
                    <div
                      className="w-7 h-7 rounded-full flex items-center justify-center text-white font-body text-[10px] font-bold flex-shrink-0"
                      style={{ background: r.attending ? "#16a34aCC" : "#dc2626CC" }}
                    >
                      {initials(r.guest_name)}
                    </div>
                    <div>
                      <p className="font-body text-sm font-medium text-ink">{r.guest_name}</p>
                      {r.plus_one && (
                        <p className="font-body text-[10px] text-wine">+1 guest</p>
                      )}
                    </div>
                  </div>
                </td>

                {/* Status */}
                <td className="px-5 py-3 text-center">
                  <span
                    className={`inline-flex items-center gap-1 font-body text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      r.attending ? "bg-green-50 text-green-700" : "bg-red-50 text-red-600"
                    }`}
                  >
                    {r.attending ? <Check size={9} /> : <X size={9} />}
                    {r.attending ? "Yes" : "No"}
                  </span>
                </td>

                {/* Invitation */}
                <td className="px-5 py-3 hidden md:table-cell">
                  <Link
                    href={`/dashboard/responses/${r.invite_id}`}
                    className="flex items-center gap-1 font-body text-xs text-wine hover:underline"
                  >
                    <span className="truncate max-w-[140px]">{r.invite_title}</span>
                    <ExternalLink size={10} className="flex-shrink-0" />
                  </Link>
                </td>

                {/* Meal */}
                <td className="px-5 py-3 hidden lg:table-cell">
                  <span className="font-body text-xs text-smoke/60">
                    {r.meal_choice ?? <span className="opacity-30">—</span>}
                  </span>
                </td>

                {/* Message */}
                <td className="px-5 py-3 hidden xl:table-cell max-w-[200px]">
                  {r.message ? (
                    <p className="font-body text-xs text-smoke/60 italic truncate" title={r.message}>
                      &ldquo;{r.message}&rdquo;
                    </p>
                  ) : <span className="text-smoke/25 text-xs">—</span>}
                </td>

                {/* Date */}
                <td className="px-5 py-3 text-right font-body text-xs text-smoke/50 hidden sm:table-cell whitespace-nowrap">
                  {fmtDate(r.created_at)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
