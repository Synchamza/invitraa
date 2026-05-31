"use client";

import {
  AreaChart, Area, BarChart, Bar,
  XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, PieChart, Pie, Cell, Legend,
} from "recharts";

interface DayPoint  { date: string; signups: number; invites: number; rsvps: number }
interface OccPoint  { name: string; count: number }
interface FunnelPt  { label: string; value: number; pct: number }

interface Props {
  activity:  DayPoint[];
  occasions: OccPoint[];
  funnel:    FunnelPt[];
  range:     number;
}

const WINE   = "#700C34";
const ROSE   = "#D89B98";
const BLUE   = "#2563eb";
const PURPLE = "#7c3aed";
const GREEN  = "#16a34a";

const OCCASION_COLORS = [WINE, ROSE, BLUE, PURPLE, GREEN, "#f59e0b"];

function fmtDate(str: string, range: number) {
  const d = new Date(str);
  if (range <= 14) return d.toLocaleDateString("en-GB", { day: "numeric", month: "short" });
  return d.toLocaleDateString("en-GB", { day: "numeric", month: "short" });
}

// Custom tooltip
function ChartTooltip({ active, payload, label }: { active?: boolean; payload?: {name:string;value:number;color:string}[]; label?: string }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white border border-rose/20 rounded-xl shadow-lg px-3 py-2.5 text-xs font-body">
      <p className="text-smoke/60 mb-1.5">{label}</p>
      {payload.map((p) => (
        <div key={p.name} className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full" style={{ background: p.color }} />
          <span className="text-smoke/70 capitalize">{p.name}</span>
          <span className="font-semibold text-ink ml-auto">{p.value}</span>
        </div>
      ))}
    </div>
  );
}

export default function AnalyticsCharts({ activity, occasions, funnel, range }: Props) {
  const tickCount = range <= 14 ? range : Math.min(8, range);
  const step      = Math.floor(activity.length / tickCount);
  const ticks     = activity.filter((_, i) => i % step === 0).map((d) => d.date);

  return (
    <div className="space-y-6">

      {/* ── Activity over time ── */}
      <div className="bg-white border border-rose/20 rounded-2xl p-6">
        <h3 className="font-body text-sm font-semibold text-ink mb-1">Activity over time</h3>
        <p className="font-body text-xs text-smoke/50 mb-5">Signups, invitations created, and RSVPs</p>
        <ResponsiveContainer width="100%" height={240}>
          <AreaChart data={activity} margin={{ top: 4, right: 4, bottom: 0, left: -20 }}>
            <defs>
              {[["signups", WINE], ["invites", BLUE], ["rsvps", PURPLE]].map(([key, color]) => (
                <linearGradient key={key} id={`grad-${key}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor={color} stopOpacity={0.18} />
                  <stop offset="95%" stopColor={color} stopOpacity={0}    />
                </linearGradient>
              ))}
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0e8e4" vertical={false} />
            <XAxis
              dataKey="date"
              ticks={ticks}
              tickFormatter={(v) => fmtDate(v, range)}
              tick={{ fontFamily: "var(--font-dm-sans)", fontSize: 10, fill: "#9B8080" }}
              axisLine={false} tickLine={false}
            />
            <YAxis
              allowDecimals={false}
              tick={{ fontFamily: "var(--font-dm-sans)", fontSize: 10, fill: "#9B8080" }}
              axisLine={false} tickLine={false}
            />
            <Tooltip content={<ChartTooltip />} />
            <Area type="monotone" dataKey="signups" stroke={WINE}   fill={`url(#grad-signups)`} strokeWidth={2} dot={false} />
            <Area type="monotone" dataKey="invites" stroke={BLUE}   fill={`url(#grad-invites)`} strokeWidth={2} dot={false} />
            <Area type="monotone" dataKey="rsvps"   stroke={PURPLE} fill={`url(#grad-rsvps)`}   strokeWidth={2} dot={false} />
          </AreaChart>
        </ResponsiveContainer>

        {/* Legend */}
        <div className="flex gap-5 mt-4 justify-center">
          {[["Signups", WINE], ["Invitations", BLUE], ["RSVPs", PURPLE]].map(([label, color]) => (
            <div key={label} className="flex items-center gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full" style={{ background: color }} />
              <span className="font-body text-xs text-smoke/60">{label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* ── Bottom row: occasions + funnel ── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* Occasions breakdown */}
        <div className="bg-white border border-rose/20 rounded-2xl p-6">
          <h3 className="font-body text-sm font-semibold text-ink mb-1">Occasions breakdown</h3>
          <p className="font-body text-xs text-smoke/50 mb-5">Invitations by event type</p>
          {occasions.length === 0 ? (
            <p className="font-body text-xs text-smoke/40 text-center py-12">No data yet</p>
          ) : (
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie
                  data={occasions}
                  dataKey="count"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={85}
                  paddingAngle={3}
                >
                  {occasions.map((_, i) => (
                    <Cell key={i} fill={OCCASION_COLORS[i % OCCASION_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(v) => [v, "invitations"]}
                  contentStyle={{ fontFamily: "var(--font-dm-sans)", fontSize: 12, borderRadius: 12, border: "1px solid #D89B98" }}
                />
                <Legend
                  iconType="circle"
                  iconSize={8}
                  formatter={(v) => <span style={{ fontFamily: "var(--font-dm-sans)", fontSize: 11, color: "#4A4036" }}>{v}</span>}
                />
              </PieChart>
            </ResponsiveContainer>
          )}
        </div>

        {/* Conversion funnel */}
        <div className="bg-white border border-rose/20 rounded-2xl p-6">
          <h3 className="font-body text-sm font-semibold text-ink mb-1">Conversion funnel</h3>
          <p className="font-body text-xs text-smoke/50 mb-6">From created → published → RSVPs</p>
          <div className="space-y-4">
            {funnel.map((step, i) => (
              <div key={step.label}>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="font-body text-xs font-medium text-smoke/70">{step.label}</span>
                  <div className="flex items-center gap-2">
                    <span className="font-body text-xs text-smoke/50">{step.pct}%</span>
                    <span className="font-body text-sm font-bold text-ink">{step.value.toLocaleString()}</span>
                  </div>
                </div>
                <div className="h-2.5 bg-paper rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all"
                    style={{
                      width: `${step.pct}%`,
                      background: i === 0 ? WINE : i === 1 ? BLUE : PURPLE,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* ── Daily RSVPs bar chart ── */}
      <div className="bg-white border border-rose/20 rounded-2xl p-6">
        <h3 className="font-body text-sm font-semibold text-ink mb-1">Daily RSVPs</h3>
        <p className="font-body text-xs text-smoke/50 mb-5">RSVP submissions per day</p>
        <ResponsiveContainer width="100%" height={180}>
          <BarChart data={activity} margin={{ top: 4, right: 4, bottom: 0, left: -20 }} barSize={range <= 14 ? 18 : 8}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0e8e4" vertical={false} />
            <XAxis
              dataKey="date"
              ticks={ticks}
              tickFormatter={(v) => fmtDate(v, range)}
              tick={{ fontFamily: "var(--font-dm-sans)", fontSize: 10, fill: "#9B8080" }}
              axisLine={false} tickLine={false}
            />
            <YAxis
              allowDecimals={false}
              tick={{ fontFamily: "var(--font-dm-sans)", fontSize: 10, fill: "#9B8080" }}
              axisLine={false} tickLine={false}
            />
            <Tooltip content={<ChartTooltip />} />
            <Bar dataKey="rsvps" fill={PURPLE} radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

    </div>
  );
}
