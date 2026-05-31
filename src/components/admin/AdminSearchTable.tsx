"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { Search, Users, MessageSquare, Download, ExternalLink } from "lucide-react";

// ── Types ─────────────────────────────────────────────────────
interface UserRow {
  id: string;
  name: string;
  email: string;
  invitations: number;
  joined: string;
}

interface InvitationRow {
  id: string;
  title: string;
  owner: string;
  occasion: string;
  status: string;
  rsvps: number;
  created: string;
}

type Props =
  | { type: "users";       rows: UserRow[]       }
  | { type: "invitations"; rows: InvitationRow[] };

// ── Helpers ───────────────────────────────────────────────────
function fmt(date: string) {
  return new Date(date).toLocaleDateString("en-GB", {
    day: "numeric", month: "short", year: "numeric",
  });
}

function initials(name: string) {
  return name.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();
}

function exportUsersCsv(rows: UserRow[]) {
  const csv = [
    ["Name", "Email", "Invitations", "Joined"],
    ...rows.map((r) => [r.name, r.email, r.invitations, fmt(r.joined)]),
  ].map((r) => r.join(",")).join("\n");
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
  a.download = "users.csv";
  a.click();
}

function exportInvitesCsv(rows: InvitationRow[]) {
  const csv = [
    ["Title", "Owner", "Occasion", "Status", "RSVPs", "Created"],
    ...rows.map((r) => [r.title.replace(/,/g, " "), r.owner, r.occasion, r.status, r.rsvps, fmt(r.created)]),
  ].map((r) => r.join(",")).join("\n");
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
  a.download = "invitations.csv";
  a.click();
}

// ── Users table ───────────────────────────────────────────────
function UsersTable({ rows }: { rows: UserRow[] }) {
  return (
    <div className="bg-white border border-rose/20 rounded-2xl overflow-hidden">
      <table className="w-full">
        <thead>
          <tr className="border-b border-rose/10">
            <th className="px-5 py-3 text-left font-body text-[10px] font-semibold text-smoke/50 uppercase tracking-widest">User</th>
            <th className="px-5 py-3 text-left font-body text-[10px] font-semibold text-smoke/50 uppercase tracking-widest hidden md:table-cell">Email</th>
            <th className="px-5 py-3 text-center font-body text-[10px] font-semibold text-smoke/50 uppercase tracking-widest">Invites</th>
            <th className="px-5 py-3 text-right font-body text-[10px] font-semibold text-smoke/50 uppercase tracking-widest hidden sm:table-cell">Joined</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-rose/8">
          {rows.length === 0 ? (
            <tr>
              <td colSpan={4} className="px-5 py-12 text-center font-body text-sm text-smoke/40">
                No users found
              </td>
            </tr>
          ) : rows.map((u) => (
            <tr key={u.id} className="hover:bg-paper/60 transition-colors">
              <td className="px-5 py-3">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-wine/10 flex items-center justify-center flex-shrink-0">
                    <span className="font-body text-xs font-bold text-wine">
                      {initials(u.name !== "—" ? u.name : u.email)}
                    </span>
                  </div>
                  <div>
                    <p className="font-body text-sm font-medium text-ink">{u.name}</p>
                    <p className="font-body text-xs text-smoke/50 md:hidden">{u.email}</p>
                  </div>
                </div>
              </td>
              <td className="px-5 py-3 font-body text-sm text-smoke/70 hidden md:table-cell">{u.email}</td>
              <td className="px-5 py-3 text-center">
                <div className="inline-flex items-center gap-1">
                  <Users size={12} className="text-smoke/40" />
                  <span className="font-body text-sm text-ink font-medium">{u.invitations}</span>
                </div>
              </td>
              <td className="px-5 py-3 text-right font-body text-xs text-smoke/50 hidden sm:table-cell">
                {fmt(u.joined)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// ── Invitations table ─────────────────────────────────────────
function InvitationsTable({ rows }: { rows: InvitationRow[] }) {
  return (
    <div className="bg-white border border-rose/20 rounded-2xl overflow-hidden">
      <table className="w-full">
        <thead>
          <tr className="border-b border-rose/10">
            <th className="px-5 py-3 text-left font-body text-[10px] font-semibold text-smoke/50 uppercase tracking-widest">Title</th>
            <th className="px-5 py-3 text-left font-body text-[10px] font-semibold text-smoke/50 uppercase tracking-widest hidden lg:table-cell">Owner</th>
            <th className="px-5 py-3 text-left font-body text-[10px] font-semibold text-smoke/50 uppercase tracking-widest hidden md:table-cell">Occasion</th>
            <th className="px-5 py-3 text-center font-body text-[10px] font-semibold text-smoke/50 uppercase tracking-widest">Status</th>
            <th className="px-5 py-3 text-center font-body text-[10px] font-semibold text-smoke/50 uppercase tracking-widest">RSVPs</th>
            <th className="px-5 py-3 text-right font-body text-[10px] font-semibold text-smoke/50 uppercase tracking-widest hidden sm:table-cell">Created</th>
            <th className="px-5 py-3 text-right font-body text-[10px] font-semibold text-smoke/50 uppercase tracking-widest">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-rose/8">
          {rows.length === 0 ? (
            <tr>
              <td colSpan={7} className="px-5 py-12 text-center font-body text-sm text-smoke/40">
                No invitations found
              </td>
            </tr>
          ) : rows.map((inv) => (
            <tr key={inv.id} className="hover:bg-paper/60 transition-colors">
              <td className="px-5 py-3">
                <p className="font-body text-sm font-medium text-ink truncate max-w-[200px]">{inv.title}</p>
              </td>
              <td className="px-5 py-3 font-body text-xs text-smoke/60 hidden lg:table-cell truncate max-w-[160px]">
                {inv.owner}
              </td>
              <td className="px-5 py-3 hidden md:table-cell">
                <span className="font-body text-xs text-smoke/60 capitalize">
                  {inv.occasion.replace("_", " ")}
                </span>
              </td>
              <td className="px-5 py-3 text-center">
                <span
                  className={`font-body text-[10px] font-bold px-2.5 py-1 rounded-full ${
                    inv.status === "published"
                      ? "bg-green-50 text-green-700"
                      : "bg-rose/10 text-rose-deep"
                  }`}
                >
                  {inv.status}
                </span>
              </td>
              <td className="px-5 py-3 text-center">
                <Link
                  href={`/dashboard/responses/${inv.id}`}
                  className="inline-flex items-center gap-1 hover:text-wine transition-colors"
                >
                  <MessageSquare size={11} className="text-smoke/40" />
                  <span className="font-body text-sm text-ink font-medium hover:text-wine">{inv.rsvps}</span>
                </Link>
              </td>
              <td className="px-5 py-3 text-right font-body text-xs text-smoke/50 hidden sm:table-cell">
                {fmt(inv.created)}
              </td>
              <td className="px-5 py-3 text-right">
                <div className="flex items-center justify-end gap-2">
                  <Link
                    href={`/builder/${inv.id}`}
                    className="font-body text-[10px] text-smoke/50 hover:text-wine transition-colors px-2 py-1 rounded-lg hover:bg-wine/5"
                  >
                    Edit
                  </Link>
                  {inv.status === "published" && (
                    <a
                      href={`/invite/${inv.id}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-0.5 font-body text-[10px] text-wine hover:underline"
                    >
                      View <ExternalLink size={9} />
                    </a>
                  )}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// ── Main component ────────────────────────────────────────────
export default function AdminSearchTable(props: Props) {
  const [search, setSearch]   = useState("");
  const [filter, setFilter]   = useState("all"); // invitations only

  const filtered = useMemo(() => {
    if (props.type === "users") {
      const q = search.toLowerCase();
      return props.rows.filter(
        (u) =>
          !q ||
          u.name.toLowerCase().includes(q) ||
          u.email.toLowerCase().includes(q)
      );
    } else {
      const q = search.toLowerCase();
      return props.rows.filter((inv) => {
        const matchSearch =
          !q ||
          inv.title.toLowerCase().includes(q) ||
          inv.owner.toLowerCase().includes(q);
        const matchFilter =
          filter === "all" || inv.status === filter;
        return matchSearch && matchFilter;
      });
    }
  }, [props, search, filter]);

  return (
    <div>
      {/* Controls */}
      <div className="flex items-center gap-3 mb-4 flex-wrap">
        {/* Search */}
        <div className="relative flex-1 min-w-48">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-smoke/40" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={props.type === "users" ? "Search by name or email…" : "Search by title or owner…"}
            className="w-full pl-9 pr-4 py-2 bg-white border border-rose/20 rounded-xl font-body text-sm text-ink outline-none focus:border-wine/40 transition-colors placeholder:text-smoke/30"
          />
        </div>

        {/* Status filter (invitations only) */}
        {props.type === "invitations" && (
          <div className="flex gap-1 bg-white border border-rose/20 rounded-xl p-1">
            {["all", "published", "draft"].map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`font-body text-xs font-medium px-3 py-1.5 rounded-lg transition-all capitalize ${
                  filter === f
                    ? "bg-wine text-blush"
                    : "text-smoke/60 hover:text-smoke"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        )}

        {/* Count */}
        <span className="font-body text-xs text-smoke/40">
          {filtered.length} result{filtered.length !== 1 ? "s" : ""}
        </span>

        {/* Export CSV */}
        <button
          onClick={() =>
            props.type === "users"
              ? exportUsersCsv(filtered as UserRow[])
              : exportInvitesCsv(filtered as InvitationRow[])
          }
          className="flex items-center gap-1.5 font-body text-xs font-medium text-smoke hover:text-wine border border-rose/20 hover:border-wine/30 rounded-xl px-3 py-2 transition-colors"
        >
          <Download size={13} />
          Export CSV
        </button>
      </div>

      {/* Table */}
      {props.type === "users" ? (
        <UsersTable rows={filtered as UserRow[]} />
      ) : (
        <InvitationsTable rows={filtered as InvitationRow[]} />
      )}
    </div>
  );
}
