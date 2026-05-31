"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Loader2 } from "lucide-react";
import { THEMES } from "@/lib/builder-types";

// ── Occasions ─────────────────────────────────────────────────
const OCCASIONS = [
  { value: "wedding",      label: "Wedding",     emoji: "💍" },
  { value: "birthday",     label: "Birthday",    emoji: "🎂" },
  { value: "anniversary",  label: "Anniversary", emoji: "🥂" },
  { value: "baby_shower",  label: "Baby Shower", emoji: "👶" },
  { value: "corporate",    label: "Corporate",   emoji: "🏢" },
  { value: "other",        label: "Other",       emoji: "✨" },
];

// ── Title suggestions per occasion ────────────────────────────
const PLACEHOLDERS: Record<string, string> = {
  wedding:     "e.g. Sophie & William's Wedding",
  birthday:    "e.g. Emma's 30th Birthday",
  anniversary: "e.g. Our 10th Anniversary",
  baby_shower: "e.g. Baby Johnson's Shower",
  corporate:   "e.g. Annual Gala 2026",
  other:       "e.g. My Special Celebration",
};

export default function NewInviteForm() {
  const router = useRouter();

  const [title,    setTitle]    = useState("");
  const [occasion, setOccasion] = useState("wedding");
  const [themeId,  setThemeId]  = useState("ivory-garden");
  const [loading,  setLoading]  = useState(false);
  const [error,    setError]    = useState("");

  async function handleCreate() {
    if (!title.trim()) {
      setError("Please add a title for your invitation.");
      return;
    }
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/invitations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: title.trim(), occasion, theme_id: themeId }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Failed to create");
      router.push(`/builder/${data.id}`);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Something went wrong. Please try again.");
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-paper">

      {/* Top bar */}
      <header className="bg-white border-b border-rose/20 h-14 flex items-center px-6">
        <Link
          href="/dashboard"
          className="flex items-center gap-1.5 font-body text-sm text-smoke hover:text-wine transition-colors"
        >
          <ArrowLeft size={15} />
          Dashboard
        </Link>
        <div className="flex-1 flex justify-center">
          <Image src="/logo-trans.png" alt="Invitraa" width={110} height={34} className="h-8 w-auto" />
        </div>
        <div className="w-20" /> {/* spacer */}
      </header>

      {/* Content */}
      <main className="max-w-2xl mx-auto px-6 py-12">

        {/* Heading */}
        <div className="text-center mb-10">
          <h1
            className="text-ink text-5xl font-light mb-2"
            style={{ fontFamily: "var(--font-cormorant)" }}
          >
            New Invitation
          </h1>
          <p className="font-body text-sm text-smoke/60">
            Set the basics — you can change everything later in the builder.
          </p>
        </div>

        <div className="space-y-8">

          {/* ── 1. Occasion ── */}
          <section>
            <p className="font-body text-xs font-semibold text-smoke/50 uppercase tracking-widest mb-3">
              1 — What&apos;s the occasion?
            </p>
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
              {OCCASIONS.map((occ) => (
                <button
                  key={occ.value}
                  type="button"
                  onClick={() => setOccasion(occ.value)}
                  className={`flex flex-col items-center gap-1.5 py-4 rounded-2xl border transition-all ${
                    occasion === occ.value
                      ? "border-wine bg-wine/8 shadow-sm"
                      : "border-rose/20 bg-white hover:border-rose/40"
                  }`}
                >
                  <span className="text-2xl leading-none">{occ.emoji}</span>
                  <span
                    className={`font-body text-xs font-medium ${
                      occasion === occ.value ? "text-wine" : "text-smoke/70"
                    }`}
                  >
                    {occ.label}
                  </span>
                </button>
              ))}
            </div>
          </section>

          {/* ── 2. Title ── */}
          <section>
            <p className="font-body text-xs font-semibold text-smoke/50 uppercase tracking-widest mb-3">
              2 — Give it a title
            </p>
            <input
              value={title}
              onChange={(e) => { setTitle(e.target.value); setError(""); }}
              placeholder={PLACEHOLDERS[occasion]}
              className={`w-full bg-white border rounded-2xl px-5 py-4 font-body text-base text-ink outline-none transition-all placeholder:text-smoke/30 ${
                error
                  ? "border-red-300 ring-1 ring-red-200"
                  : "border-rose/20 focus:border-wine/50 focus:ring-1 focus:ring-wine/10"
              }`}
              style={{ fontFamily: "var(--font-cormorant)", fontSize: 20 }}
              onKeyDown={(e) => e.key === "Enter" && handleCreate()}
              autoFocus
            />
            {error && (
              <p className="font-body text-xs text-red-500 mt-2">{error}</p>
            )}
          </section>

          {/* ── 3. Theme ── */}
          <section>
            <p className="font-body text-xs font-semibold text-smoke/50 uppercase tracking-widest mb-3">
              3 — Choose a starting theme
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {THEMES.map((theme) => (
                <button
                  key={theme.id}
                  type="button"
                  onClick={() => setThemeId(theme.id)}
                  className={`relative flex items-center gap-3 p-3 rounded-2xl border transition-all text-left ${
                    themeId === theme.id
                      ? "border-wine shadow-sm"
                      : "border-rose/20 bg-white hover:border-rose/40"
                  }`}
                >
                  {/* Swatch */}
                  <div
                    className="w-12 h-12 rounded-xl flex-shrink-0 shadow-sm"
                    style={{ background: theme.bg }}
                  />
                  <div>
                    <div className="font-body text-sm font-medium text-ink">{theme.name}</div>
                    <div className="font-body text-xs text-smoke/50">{theme.dark ? "Dark" : "Light"}</div>
                  </div>
                  {/* Selected indicator */}
                  {themeId === theme.id && (
                    <div className="absolute top-2.5 right-2.5 w-4 h-4 rounded-full bg-wine flex items-center justify-center">
                      <div className="w-1.5 h-1.5 rounded-full bg-blush" />
                    </div>
                  )}
                </button>
              ))}
            </div>
          </section>

          {/* ── CTA ── */}
          <div className="pt-2">
            <button
              onClick={handleCreate}
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 bg-wine text-blush font-body text-sm font-semibold py-4 rounded-2xl hover:bg-wine-light transition-colors disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  Creating…
                </>
              ) : (
                <>
                  Start building
                  <ArrowRight size={16} />
                </>
              )}
            </button>
            <p className="text-center font-body text-xs text-smoke/40 mt-3">
              All fields can be changed later in the builder.
            </p>
          </div>

        </div>
      </main>
    </div>
  );
}
