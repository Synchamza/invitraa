"use client";

import { useState } from "react";
import { useBuilderStore } from "@/lib/builder-store";
import { BLOCK_LABELS, BLOCK_ICONS, ENVELOPE_DEFAULTS } from "@/lib/builder-types";
import { Trash2 } from "lucide-react";

// ── Monogram constants ────────────────────────────────────────
const LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

const SYMBOLS: { char: string; label: string }[] = [
  { char: "♥", label: "Heart" },
  { char: "❤", label: "Heart filled" },
  { char: "♡", label: "Heart outline" },
  { char: "✦", label: "Star 4" },
  { char: "★", label: "Star" },
  { char: "✩", label: "Star outline" },
  { char: "✸", label: "Star burst" },
  { char: "❊", label: "Asterism" },
  { char: "✺", label: "Burst" },
  { char: "✿", label: "Flower" },
  { char: "❀", label: "Flower 2" },
  { char: "❁", label: "Flower 3" },
  { char: "✽", label: "Flower 4" },
  { char: "❃", label: "Flower 5" },
  { char: "✾", label: "Flower 6" },
  { char: "⚜", label: "Fleur-de-lis" },
  { char: "❧", label: "Floral heart" },
  { char: "✤", label: "Ornament" },
  { char: "❋", label: "Snowflake" },
  { char: "❖", label: "Diamond" },
  { char: "◆", label: "Diamond solid" },
  { char: "♦", label: "Suit diamond" },
  { char: "☽", label: "Crescent moon" },
  { char: "∞", label: "Infinity" },
  { char: "✞", label: "Cross" },
  { char: "✡", label: "Star of David" },
  { char: "☯", label: "Yin yang" },
  { char: "☮", label: "Peace" },
  { char: "♪", label: "Note" },
  { char: "♫", label: "Notes" },
];

const LETTER_SET = new Set(LETTERS);
function isInitials(v: string) {
  return v.length === 2 && [...v].every((c) => LETTER_SET.has(c.toUpperCase()));
}

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="font-body text-xs font-medium text-smoke/60 uppercase tracking-widest block mb-1.5">
        {label}
      </label>
      {children}
    </div>
  );
}

const inputClass =
  "w-full font-body text-sm bg-paper border border-rose/30 text-ink rounded-lg px-3 py-2 outline-none focus:border-wine/50 focus:ring-1 focus:ring-wine/10 transition-all";

const textareaClass =
  "w-full font-body text-sm bg-paper border border-rose/30 text-ink rounded-lg px-3 py-2 outline-none focus:border-wine/50 focus:ring-1 focus:ring-wine/10 transition-all resize-none";

export default function PropertiesPanel() {
  const { invitation, selectedBlockId, updateBlock, removeBlock, selectBlock, setTitle, setOccasion, setEventDate, setEnvelopeIntro } =
    useBuilderStore();

  // Monogram picker mode — lives here so it survives block selection changes
  const [monoMode, setMonoMode] = useState<"symbol" | "initials">("symbol");

  if (!invitation) return null;

  const selectedBlock = invitation.blocks.find((b) => b.id === selectedBlockId);

  // ── No block selected: invitation settings ────────────────
  if (!selectedBlock) {
    const env = invitation.envelope_intro ?? ENVELOPE_DEFAULTS;

    return (
      <aside className="w-72 flex-shrink-0 bg-white border-l border-rose/20 overflow-y-auto">
        <div className="p-4 border-b border-rose/20">
          <p className="font-body text-xs text-smoke/40 uppercase tracking-widest">
            Invitation settings
          </p>
        </div>
        <div className="p-4 space-y-4">
          <Field label="Title">
            <input
              className={inputClass}
              value={invitation.title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="My Invitation"
            />
          </Field>
          <Field label="Occasion">
            <select
              className={inputClass}
              value={invitation.occasion}
              onChange={(e) => setOccasion(e.target.value)}
            >
              {["wedding", "birthday", "anniversary", "baby_shower", "corporate", "other"].map((o) => (
                <option key={o} value={o}>{o.replace("_", " ").replace(/\b\w/g, (c) => c.toUpperCase())}</option>
              ))}
            </select>
          </Field>
          <Field label="Event date">
            <input
              type="date"
              className={inputClass}
              value={invitation.event_date?.split("T")[0] ?? ""}
              onChange={(e) => setEventDate(e.target.value)}
            />
          </Field>

          {/* ── Envelope Opening Animation ── */}
          <div className="pt-2 border-t border-rose/10">
            <div className="flex items-center justify-between mb-3">
              <div>
                <p className="font-body text-xs font-semibold text-ink">✉ Opening Animation</p>
                <p className="font-body text-[10px] text-smoke/50 mt-0.5">Envelope reveals when guests open the link</p>
              </div>
              {/* Toggle */}
              <button
                onClick={() => setEnvelopeIntro({ enabled: !env.enabled })}
                style={{
                  width: 40,
                  height: 22,
                  borderRadius: 999,
                  background: env.enabled ? "#700C34" : "#e2d6cf",
                  position: "relative",
                  border: "none",
                  cursor: "pointer",
                  flexShrink: 0,
                  transition: "background 0.2s",
                }}
              >
                <span
                  style={{
                    position: "absolute",
                    top: 3,
                    left: env.enabled ? 21 : 3,
                    width: 16,
                    height: 16,
                    borderRadius: "50%",
                    background: "#fff",
                    transition: "left 0.2s",
                    boxShadow: "0 1px 3px rgba(0,0,0,0.2)",
                  }}
                />
              </button>
            </div>

            {env.enabled && (
              <div className="space-y-3 pl-0">
                {/* Envelope colour */}
                <div>
                  <label className="font-body text-xs font-medium text-smoke/60 uppercase tracking-widest block mb-1.5">
                    Envelope colour
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      type="color"
                      value={env.envelope_color || "#F5EDE0"}
                      onChange={(e) => setEnvelopeIntro({ envelope_color: e.target.value })}
                      style={{
                        width: 36,
                        height: 32,
                        border: "1px solid rgba(216,155,152,0.3)",
                        borderRadius: 8,
                        cursor: "pointer",
                        padding: 2,
                        background: "none",
                      }}
                    />
                    <input
                      className={inputClass}
                      value={env.envelope_color || "#F5EDE0"}
                      onChange={(e) => setEnvelopeIntro({ envelope_color: e.target.value })}
                      placeholder="#F5EDE0"
                      style={{ flex: 1 }}
                    />
                  </div>
                </div>

                {/* Seal colour */}
                <div>
                  <label className="font-body text-xs font-medium text-smoke/60 uppercase tracking-widest block mb-1.5">
                    Seal colour
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      type="color"
                      value={env.seal_color || "#700C34"}
                      onChange={(e) => setEnvelopeIntro({ seal_color: e.target.value })}
                      style={{
                        width: 36,
                        height: 32,
                        border: "1px solid rgba(216,155,152,0.3)",
                        borderRadius: 8,
                        cursor: "pointer",
                        padding: 2,
                        background: "none",
                      }}
                    />
                    <input
                      className={inputClass}
                      value={env.seal_color || "#700C34"}
                      onChange={(e) => setEnvelopeIntro({ seal_color: e.target.value })}
                      placeholder="#700C34"
                      style={{ flex: 1 }}
                    />
                  </div>
                </div>

                {/* ── Seal monogram picker ── */}
                <div>
                  <label className="font-body text-xs font-medium text-smoke/60 uppercase tracking-widest block mb-2">
                    Seal monogram
                  </label>

                  {/* Mode tabs */}
                  <div style={{ display: "flex", gap: 4, marginBottom: 10 }}>
                    {(["symbol", "initials"] as const).map((tab) => (
                      <button
                        key={tab}
                        onClick={() => setMonoMode(tab)}
                        style={{
                          flex: 1,
                          padding: "5px 0",
                          borderRadius: 7,
                          border: `1.5px solid ${monoMode === tab ? "#700C34" : "rgba(216,155,152,0.3)"}`,
                          background: monoMode === tab ? "rgba(112,12,52,0.08)" : "transparent",
                          color: monoMode === tab ? "#700C34" : "#4A4036",
                          fontFamily: "var(--font-body)",
                          fontSize: 11,
                          fontWeight: monoMode === tab ? 600 : 400,
                          cursor: "pointer",
                          transition: "all 0.15s",
                        }}
                      >
                        {tab === "symbol" ? "♥  Symbols" : "AB  Initials"}
                      </button>
                    ))}
                  </div>

                  {/* ── SYMBOL mode ── */}
                  {monoMode === "symbol" && (
                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(6, 1fr)",
                        gap: 4,
                      }}
                    >
                      {SYMBOLS.map(({ char, label }) => {
                        const active = env.seal_monogram === char;
                        return (
                          <button
                            key={char}
                            title={label}
                            onClick={() => setEnvelopeIntro({ seal_monogram: char })}
                            style={{
                              aspectRatio: "1",
                              borderRadius: 8,
                              border: `1.5px solid ${active ? "#700C34" : "rgba(216,155,152,0.28)"}`,
                              background: active ? "rgba(112,12,52,0.1)" : "rgba(251,247,238,0.5)",
                              color: active ? "#700C34" : "#3A1820",
                              fontSize: 17,
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              cursor: "pointer",
                              transition: "all 0.12s",
                              lineHeight: 1,
                            }}
                          >
                            {char}
                          </button>
                        );
                      })}
                    </div>
                  )}

                  {/* ── INITIALS mode ── */}
                  {monoMode === "initials" && (() => {
                    const curFirst  = isInitials(env.seal_monogram) ? env.seal_monogram[0].toUpperCase() : "A";
                    const curSecond = isInitials(env.seal_monogram) ? env.seal_monogram[1].toUpperCase() : "B";

                    return (
                      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>

                        {/* First initial */}
                        <div>
                          <p style={{ fontFamily: "var(--font-body)", fontSize: 10, color: "rgba(74,64,54,0.55)", marginBottom: 5, letterSpacing: "0.1em", textTransform: "uppercase" }}>
                            First initial
                          </p>
                          <div style={{ display: "grid", gridTemplateColumns: "repeat(13, 1fr)", gap: 2 }}>
                            {LETTERS.map((l) => {
                              const active = curFirst === l;
                              return (
                                <button
                                  key={l}
                                  onClick={() => setEnvelopeIntro({ seal_monogram: l + curSecond })}
                                  style={{
                                    height: 22,
                                    borderRadius: 4,
                                    border: `1px solid ${active ? "#700C34" : "rgba(216,155,152,0.25)"}`,
                                    background: active ? "#700C34" : "rgba(251,247,238,0.6)",
                                    color: active ? "#FBF7EE" : "#3A1820",
                                    fontFamily: "var(--font-brand)",
                                    fontSize: 9,
                                    fontWeight: active ? 700 : 400,
                                    cursor: "pointer",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    transition: "all 0.1s",
                                    padding: 0,
                                  }}
                                >
                                  {l}
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        {/* Second initial */}
                        <div>
                          <p style={{ fontFamily: "var(--font-body)", fontSize: 10, color: "rgba(74,64,54,0.55)", marginBottom: 5, letterSpacing: "0.1em", textTransform: "uppercase" }}>
                            Second initial
                          </p>
                          <div style={{ display: "grid", gridTemplateColumns: "repeat(13, 1fr)", gap: 2 }}>
                            {LETTERS.map((l) => {
                              const active = curSecond === l;
                              return (
                                <button
                                  key={l}
                                  onClick={() => setEnvelopeIntro({ seal_monogram: curFirst + l })}
                                  style={{
                                    height: 22,
                                    borderRadius: 4,
                                    border: `1px solid ${active ? "#700C34" : "rgba(216,155,152,0.25)"}`,
                                    background: active ? "#700C34" : "rgba(251,247,238,0.6)",
                                    color: active ? "#FBF7EE" : "#3A1820",
                                    fontFamily: "var(--font-brand)",
                                    fontSize: 9,
                                    fontWeight: active ? 700 : 400,
                                    cursor: "pointer",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    transition: "all 0.1s",
                                    padding: 0,
                                  }}
                                >
                                  {l}
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        {/* Live preview mini seal */}
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            gap: 14,
                            padding: "10px 0",
                          }}
                        >
                          {/* Seal preview */}
                          <div
                            style={{
                              width: 52,
                              height: 52,
                              borderRadius: "50%",
                              background: `radial-gradient(circle at 36% 32%, ${(() => {
                                const sc = env.seal_color || "#700C34";
                                const h = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(sc);
                                if (!h) return sc;
                                const [, r, g, b] = h.map((x, i) => i === 0 ? x : parseInt(x, 16));
                                return `rgb(${Math.min(255,(r as number)+(255-(r as number))*0.4)},${Math.min(255,(g as number)+(255-(g as number))*0.4)},${Math.min(255,(b as number)+(255-(b as number))*0.4)})`;
                              })()}, ${env.seal_color || "#700C34"} 52%, #3a0a1e)`,
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              boxShadow: "0 3px 12px rgba(0,0,0,0.35)",
                              flexShrink: 0,
                            }}
                          >
                            <span
                              style={{
                                color: "rgba(255,255,255,0.95)",
                                fontFamily: "var(--font-script)",
                                fontSize: 18,
                                lineHeight: 1,
                                letterSpacing: "-0.02em",
                              }}
                            >
                              {env.seal_monogram || "♥"}
                            </span>
                          </div>
                          <div>
                            <p style={{ fontFamily: "var(--font-brand)", fontSize: 22, color: "#3A1820", letterSpacing: "0.1em", lineHeight: 1 }}>
                              {curFirst}{curSecond}
                            </p>
                            <p style={{ fontFamily: "var(--font-body)", fontSize: 9, color: "rgba(74,64,54,0.45)", marginTop: 3, letterSpacing: "0.1em" }}>
                              {curFirst + curSecond} — on seal
                            </p>
                          </div>
                        </div>

                        {/* Quick popular combos hint */}
                        <p style={{ fontFamily: "var(--font-body)", fontSize: 9, color: "rgba(74,64,54,0.4)", textAlign: "center", lineHeight: 1.5 }}>
                          All 676 combinations available (AA → ZZ)
                        </p>
                      </div>
                    );
                  })()}

                  {/* Current value chip */}
                  <div style={{ marginTop: 8, display: "flex", alignItems: "center", gap: 6 }}>
                    <span style={{
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      width: 26,
                      height: 26,
                      borderRadius: "50%",
                      background: env.seal_color || "#700C34",
                      color: "rgba(255,255,255,0.93)",
                      fontFamily: isInitials(env.seal_monogram || "") ? "var(--font-script)" : "var(--font-display)",
                      fontSize: isInitials(env.seal_monogram || "") ? 11 : 13,
                      flexShrink: 0,
                    }}>
                      {env.seal_monogram || "♥"}
                    </span>
                    <span style={{ fontFamily: "var(--font-body)", fontSize: 10, color: "rgba(74,64,54,0.45)" }}>
                      Current seal: <strong style={{ color: "#3A1820" }}>{env.seal_monogram || "♥"}</strong>
                      {isInitials(env.seal_monogram || "") ? " — calligraphy script" : " — symbol"}
                    </span>
                  </div>
                </div>

                {/* Quick presets */}
                <div>
                  <label className="font-body text-xs font-medium text-smoke/60 uppercase tracking-widest block mb-2">
                    Envelope presets
                  </label>
                  <div className="flex gap-1.5 flex-wrap">
                    {[
                      { label: "Ivory",  env: "#F5EDE0", seal: "#700C34" },
                      { label: "Blush",  env: "#FFE0DC", seal: "#9B5862" },
                      { label: "Sage",   env: "#DDE8DF", seal: "#3D5A45" },
                      { label: "Navy",   env: "#1E2E4A", seal: "#C9A84C" },
                      { label: "Black",  env: "#1A1218", seal: "#C9A84C" },
                      { label: "Wine",   env: "#700C34", seal: "#F5EDE0" },
                    ].map((p) => (
                      <button
                        key={p.label}
                        onClick={() => setEnvelopeIntro({ envelope_color: p.env, seal_color: p.seal })}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 5,
                          padding: "4px 8px",
                          borderRadius: 6,
                          border: "1px solid rgba(216,155,152,0.3)",
                          background: p.env,
                          cursor: "pointer",
                          fontSize: 10,
                          fontFamily: "var(--font-body)",
                          color: "#3A1820",
                          transition: "transform 0.1s",
                        }}
                        title={`${p.label} envelope`}
                      >
                        <span
                          style={{
                            width: 8,
                            height: 8,
                            borderRadius: "50%",
                            background: p.seal,
                            display: "inline-block",
                            flexShrink: 0,
                          }}
                        />
                        {p.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="pt-2 border-t border-rose/10">
            <p className="font-body text-xs text-smoke/30 leading-relaxed">
              Click a block in the preview or left panel to edit its content.
            </p>
          </div>
        </div>
      </aside>
    );
  }

  // ── Block properties ──────────────────────────────────────
  const c = selectedBlock.content;
  const upd = (key: string, val: unknown) => updateBlock(selectedBlock.id, { [key]: val });

  return (
    <aside className="w-72 flex-shrink-0 bg-white border-l border-rose/20 overflow-y-auto">
      {/* Header */}
      <div className="p-4 border-b border-rose/20 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span>{BLOCK_ICONS[selectedBlock.type]}</span>
          <p className="font-body text-sm font-medium text-ink">
            {BLOCK_LABELS[selectedBlock.type]}
          </p>
        </div>
        <button
          onClick={() => { removeBlock(selectedBlock.id); selectBlock(null); }}
          className="text-smoke/30 hover:text-red-500 transition-colors"
        >
          <Trash2 size={15} />
        </button>
      </div>

      <div className="p-4 space-y-4">
        {/* ── HERO ── */}
        {selectedBlock.type === "hero" && (
          <>
            <Field label="Names">
              <input className={inputClass} value={String(c.names ?? "")} onChange={(e) => upd("names", e.target.value)} placeholder="Sophie & William" />
            </Field>
            <Field label="Tagline">
              <input className={inputClass} value={String(c.tagline ?? "")} onChange={(e) => upd("tagline", e.target.value)} placeholder="Together with their families" />
            </Field>
            <Field label="Subtitle">
              <input className={inputClass} value={String(c.subtitle ?? "")} onChange={(e) => upd("subtitle", e.target.value)} placeholder="request the honour of your presence" />
            </Field>
          </>
        )}

        {/* ── DATE & VENUE ── */}
        {selectedBlock.type === "date_venue" && (
          <>
            <Field label="Date">
              <input type="date" className={inputClass} value={String(c.date ?? "")} onChange={(e) => upd("date", e.target.value)} />
            </Field>
            <Field label="Time">
              <input className={inputClass} value={String(c.time ?? "")} onChange={(e) => upd("time", e.target.value)} placeholder="4:00 PM" />
            </Field>
            <Field label="Venue name">
              <input className={inputClass} value={String(c.venue_name ?? "")} onChange={(e) => upd("venue_name", e.target.value)} placeholder="The Grand Ballroom" />
            </Field>
            <Field label="Address">
              <textarea className={textareaClass} rows={2} value={String(c.venue_address ?? "")} onChange={(e) => upd("venue_address", e.target.value)} placeholder="123 Park Lane, London" />
            </Field>
            <Field label="Maps link">
              <input className={inputClass} value={String(c.venue_url ?? "")} onChange={(e) => upd("venue_url", e.target.value)} placeholder="https://maps.google.com/…" />
            </Field>
          </>
        )}

        {/* ── STORY ── */}
        {selectedBlock.type === "story" && (
          <>
            <Field label="Heading">
              <input className={inputClass} value={String(c.heading ?? "")} onChange={(e) => upd("heading", e.target.value)} placeholder="Our Story" />
            </Field>
            <Field label="Story text">
              <textarea className={textareaClass} rows={6} value={String(c.body ?? "")} onChange={(e) => upd("body", e.target.value)} placeholder="How you met…" />
            </Field>
          </>
        )}

        {/* ── RSVP ── */}
        {selectedBlock.type === "rsvp" && (
          <>
            <Field label="Heading">
              <input className={inputClass} value={String(c.heading ?? "")} onChange={(e) => upd("heading", e.target.value)} placeholder="RSVP" />
            </Field>
            <Field label="Message">
              <input className={inputClass} value={String(c.message ?? "")} onChange={(e) => upd("message", e.target.value)} placeholder="Kindly reply by" />
            </Field>
            <Field label="Deadline">
              <input type="date" className={inputClass} value={String(c.deadline ?? "")} onChange={(e) => upd("deadline", e.target.value)} />
            </Field>
            <Field label="Meal options (comma-separated)">
              <input className={inputClass} value={String(c.meal_options ?? "")} onChange={(e) => upd("meal_options", e.target.value)} placeholder="Standard, Vegetarian, Vegan" />
            </Field>
          </>
        )}

        {/* ── DRESS CODE ── */}
        {selectedBlock.type === "dress_code" && (
          <>
            <Field label="Dress code">
              <input className={inputClass} value={String(c.description ?? "")} onChange={(e) => upd("description", e.target.value)} placeholder="Black tie preferred" />
            </Field>
            <Field label="Colour palette">
              <input className={inputClass} value={String(c.palette ?? "")} onChange={(e) => upd("palette", e.target.value)} placeholder="Jewel tones, no white" />
            </Field>
            <Field label="Note">
              <textarea className={textareaClass} rows={2} value={String(c.note ?? "")} onChange={(e) => upd("note", e.target.value)} placeholder="Optional note for guests…" />
            </Field>
          </>
        )}

        {/* ── GALLERY ── */}
        {selectedBlock.type === "gallery" && (
          <Field label="Heading">
            <input className={inputClass} value={String(c.heading ?? "")} onChange={(e) => upd("heading", e.target.value)} placeholder="Our Gallery" />
          </Field>
        )}

        {/* ── COUNTDOWN ── */}
        {selectedBlock.type === "countdown" && (
          <Field label="Heading">
            <input className={inputClass} value={String(c.heading ?? "")} onChange={(e) => upd("heading", e.target.value)} placeholder="Counting down to our big day" />
          </Field>
        )}
      </div>
    </aside>
  );
}
