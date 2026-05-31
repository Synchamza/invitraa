"use client";

import { useState, useEffect } from "react";
import { Block, InviteTheme, THEMES, EnvelopeSettings, ENVELOPE_DEFAULTS } from "@/lib/builder-types";
import EnvelopeOpening from "@/components/invite/EnvelopeOpening";
import { MapPin, Clock, Calendar, Heart, Check } from "lucide-react";

interface Invitation {
  id: string;
  title: string;
  theme_id: string;
  blocks: Block[];
  event_date?: string | null;
  slug: string;
  envelope_intro?: EnvelopeSettings | null;
}

interface Props {
  invitation: Invitation;
}

// ── Live Countdown Hook ───────────────────────────────────────
function useCountdown(targetDate?: string | null) {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0, past: false });

  useEffect(() => {
    if (!targetDate) return;

    function tick() {
      const diff = new Date(targetDate!).getTime() - Date.now();
      if (diff <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0, past: true });
        return;
      }
      setTimeLeft({
        days: Math.floor(diff / 86_400_000),
        hours: Math.floor((diff % 86_400_000) / 3_600_000),
        minutes: Math.floor((diff % 3_600_000) / 60_000),
        seconds: Math.floor((diff % 60_000) / 1_000),
        past: false,
      });
    }

    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [targetDate]);

  return timeLeft;
}

// ── Shared Divider ────────────────────────────────────────────
function Divider({ theme }: { theme: InviteTheme }) {
  return (
    <div className="flex items-center justify-center gap-4 py-2">
      <div className="h-px flex-1 max-w-20 opacity-25" style={{ background: theme.rule }} />
      <span className="opacity-40" style={{ color: theme.accent, fontSize: 10, fontFamily: "var(--font-cinzel)" }}>✦</span>
      <div className="h-px flex-1 max-w-20 opacity-25" style={{ background: theme.rule }} />
    </div>
  );
}

// ── Block: Hero ───────────────────────────────────────────────
function HeroBlock({ content, theme }: { content: Record<string, unknown>; theme: InviteTheme }) {
  return (
    <section className="text-center px-6 pt-16 pb-10">
      <Divider theme={theme} />
      <p
        className="mt-5 mb-3"
        style={{ color: theme.accentLight, fontFamily: "var(--font-cormorant)", fontSize: 20, fontStyle: "italic" }}
      >
        {String(content.tagline || "Together with their families")}
      </p>
      <h1
        style={{ color: theme.text, fontFamily: "var(--font-cormorant)", fontSize: 54, fontWeight: 300, lineHeight: 1.1 }}
      >
        {String(content.names || "")}
      </h1>
      <p
        className="mt-4"
        style={{ color: theme.text, fontFamily: "var(--font-cormorant)", fontSize: 18, opacity: 0.65, fontStyle: "italic" }}
      >
        {String(content.subtitle || "request the honour of your presence")}
      </p>
      <div className="mt-6">
        <Divider theme={theme} />
      </div>
    </section>
  );
}

// ── Block: Date & Venue ───────────────────────────────────────
function DateVenueBlock({ content, theme }: { content: Record<string, unknown>; theme: InviteTheme }) {
  const rawDate = String(content.date || "");
  const formattedDate = rawDate
    ? new Date(rawDate).toLocaleDateString("en-GB", { weekday: "long", year: "numeric", month: "long", day: "numeric" })
    : "";

  return (
    <section className="text-center px-6 py-10">
      <p
        className="mb-5"
        style={{ color: theme.accentLight, fontFamily: "var(--font-cinzel)", fontSize: 10, letterSpacing: "0.25em", textTransform: "uppercase" }}
      >
        Date &amp; Venue
      </p>

      {formattedDate && (
        <div className="flex items-center justify-center gap-2 mb-2">
          <Calendar size={14} style={{ color: theme.accentLight }} />
          <p style={{ color: theme.text, fontFamily: "var(--font-cormorant)", fontSize: 24 }}>
            {formattedDate}
          </p>
        </div>
      )}

      {!!content.time && (
        <div className="flex items-center justify-center gap-2 mb-6">
          <Clock size={13} style={{ color: theme.accentLight }} />
          <p style={{ color: theme.text, fontFamily: "var(--font-cormorant)", fontSize: 18, opacity: 0.7 }}>
            {String(content.time)}
          </p>
        </div>
      )}

      {!!content.venue_name && (
        <>
          <div className="h-px max-w-xs mx-auto mb-6 opacity-15" style={{ background: theme.rule }} />
          <p style={{ color: theme.text, fontFamily: "var(--font-cormorant)", fontSize: 30, fontWeight: 500 }}>
            {String(content.venue_name)}
          </p>
          {!!content.venue_address && (
            <p className="mt-2" style={{ color: theme.text, fontFamily: "var(--font-dm-sans)", fontSize: 13, opacity: 0.55 }}>
              {String(content.venue_address)}
            </p>
          )}
          {!!content.venue_url && (
            <a
              href={String(content.venue_url)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 mt-4 text-xs font-medium hover:underline underline-offset-2 transition-all"
              style={{ color: theme.accent, fontFamily: "var(--font-dm-sans)" }}
            >
              <MapPin size={12} />
              Get directions
            </a>
          )}
        </>
      )}
    </section>
  );
}

// ── Block: Story ──────────────────────────────────────────────
function StoryBlock({ content, theme }: { content: Record<string, unknown>; theme: InviteTheme }) {
  return (
    <section className="text-center px-6 py-10">
      <p
        className="mb-4"
        style={{ color: theme.accentLight, fontFamily: "var(--font-cinzel)", fontSize: 10, letterSpacing: "0.25em", textTransform: "uppercase" }}
      >
        {String(content.heading || "Our Story")}
      </p>
      <div className="h-px max-w-xs mx-auto mb-6 opacity-15" style={{ background: theme.rule }} />
      <p
        style={{
          color: theme.text,
          fontFamily: "var(--font-cormorant)",
          fontSize: 20,
          lineHeight: 1.85,
          opacity: 0.8,
          fontStyle: "italic",
          maxWidth: "38ch",
          margin: "0 auto",
        }}
      >
        {String(content.body || "")}
      </p>
    </section>
  );
}

// ── Block: Countdown ──────────────────────────────────────────
function CountdownBlock({ content, theme, eventDate }: { content: Record<string, unknown>; theme: InviteTheme; eventDate?: string | null }) {
  const { days, hours, minutes, seconds, past } = useCountdown(eventDate);

  return (
    <section className="text-center px-6 py-10">
      <p
        className="mb-6"
        style={{ color: theme.text, fontFamily: "var(--font-cormorant)", fontSize: 20, opacity: 0.65, fontStyle: "italic" }}
      >
        {past ? "The celebration has begun!" : String(content.heading || "Counting down to our big day")}
      </p>
      <div className="flex justify-center gap-5">
        {[
          { val: days, label: "Days" },
          { val: hours, label: "Hours" },
          { val: minutes, label: "Min" },
          { val: seconds, label: "Sec" },
        ].map(({ val, label }) => (
          <div key={label} className="text-center">
            <div
              style={{ color: theme.text, fontFamily: "var(--font-cinzel)", fontSize: 38, fontWeight: 600, minWidth: 52, lineHeight: 1 }}
            >
              {String(val).padStart(2, "0")}
            </div>
            <div
              className="mt-1.5"
              style={{ color: theme.accentLight, fontFamily: "var(--font-dm-sans)", fontSize: 9, textTransform: "uppercase", letterSpacing: "0.18em" }}
            >
              {label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

// ── Block: Dress Code ─────────────────────────────────────────
function DressCodeBlock({ content, theme }: { content: Record<string, unknown>; theme: InviteTheme }) {
  return (
    <section className="text-center px-6 py-10">
      <p
        className="mb-4"
        style={{ color: theme.accentLight, fontFamily: "var(--font-cinzel)", fontSize: 10, letterSpacing: "0.25em", textTransform: "uppercase" }}
      >
        Dress Code
      </p>
      <p style={{ color: theme.text, fontFamily: "var(--font-cormorant)", fontSize: 30 }}>
        {String(content.description || "")}
      </p>
      {!!content.palette && (
        <p className="mt-2" style={{ color: theme.text, fontFamily: "var(--font-dm-sans)", fontSize: 13, opacity: 0.55 }}>
          {String(content.palette)}
        </p>
      )}
      {!!content.note && (
        <p className="mt-3" style={{ color: theme.text, fontFamily: "var(--font-cormorant)", fontSize: 17, opacity: 0.6, fontStyle: "italic" }}>
          {String(content.note)}
        </p>
      )}
    </section>
  );
}

// ── Block: Gallery ────────────────────────────────────────────
function GalleryBlock({ content, theme }: { content: Record<string, unknown>; theme: InviteTheme }) {
  const images = Array.isArray(content.images) ? content.images as string[] : [];
  if (images.length === 0) return null;

  return (
    <section className="px-4 py-10">
      <p
        className="text-center mb-5"
        style={{ color: theme.accentLight, fontFamily: "var(--font-cinzel)", fontSize: 10, letterSpacing: "0.25em", textTransform: "uppercase" }}
      >
        {String(content.heading || "Gallery")}
      </p>
      <div className="grid grid-cols-3 gap-1.5">
        {images.map((src, i) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={i}
            src={src}
            alt=""
            className="w-full aspect-square object-cover rounded-lg"
          />
        ))}
      </div>
    </section>
  );
}

// ── Block: RSVP Form ──────────────────────────────────────────
function RsvpBlock({
  content,
  theme,
  invitationId,
}: {
  content: Record<string, unknown>;
  theme: InviteTheme;
  invitationId: string;
}) {
  const [name, setName] = useState("");
  const [attending, setAttending] = useState<"yes" | "no" | "">("");
  const [mealChoice, setMealChoice] = useState("");
  const [plusOne, setPlusOne] = useState(false);
  const [note, setNote] = useState("");
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const mealOptions = content.collect_meal
    ? String(content.meal_options || "")
        .split(",")
        .map((m) => m.trim())
        .filter(Boolean)
    : [];

  const cardBg   = theme.dark ? "rgba(255,255,255,0.07)" : "rgba(255,255,255,0.65)";
  const border   = theme.dark ? "rgba(255,255,255,0.12)" : "rgba(0,0,0,0.09)";
  const inputBg  = theme.dark ? "rgba(255,255,255,0.09)" : "rgba(255,255,255,0.85)";

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !attending) return;
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/rsvp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          invitation_id: invitationId,
          guest_name: name.trim(),
          attending: attending === "yes",
          meal_choice: mealChoice || null,
          plus_one: plusOne,
          message: note.trim() || null,
        }),
      });
      if (!res.ok) throw new Error();
      setSubmitted(true);
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  const deadlineFormatted = content.deadline
    ? new Date(String(content.deadline)).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })
    : "";

  if (submitted) {
    return (
      <section className="text-center px-6 py-14">
        <div
          className="inline-flex items-center justify-center w-16 h-16 rounded-full mb-6"
          style={{ background: theme.accent + "25" }}
        >
          <Heart size={28} style={{ color: theme.accent }} />
        </div>
        <p style={{ color: theme.text, fontFamily: "var(--font-cormorant)", fontSize: 36, fontWeight: 300 }}>
          {attending === "yes" ? "We'll see you there!" : "We'll miss you"}
        </p>
        <p className="mt-3" style={{ color: theme.text, fontFamily: "var(--font-dm-sans)", fontSize: 14, opacity: 0.6 }}>
          {attending === "yes"
            ? `Thank you, ${name}. We're so excited to celebrate with you!`
            : `Thank you, ${name}. You'll be in our hearts on the day.`}
        </p>
      </section>
    );
  }

  return (
    <section className="px-4 py-12">
      <p
        className="text-center mb-2"
        style={{ color: theme.accentLight, fontFamily: "var(--font-cinzel)", fontSize: 10, letterSpacing: "0.25em", textTransform: "uppercase" }}
      >
        {String(content.heading || "RSVP")}
      </p>
      {deadlineFormatted && (
        <p
          className="text-center mb-6"
          style={{ color: theme.text, fontFamily: "var(--font-cormorant)", fontSize: 17, opacity: 0.6, fontStyle: "italic" }}
        >
          {String(content.message || "Kindly reply by")} {deadlineFormatted}
        </p>
      )}

      <form onSubmit={submit}>
        <div
          className="rounded-2xl p-6 space-y-5"
          style={{ background: cardBg, border: `1px solid ${border}`, backdropFilter: "blur(12px)" }}
        >
          {/* Name */}
          <div>
            <label
              className="block mb-1.5"
              style={{ color: theme.text, fontFamily: "var(--font-dm-sans)", fontSize: 10, opacity: 0.55, textTransform: "uppercase", letterSpacing: "0.12em" }}
            >
              Your name
            </label>
            <input
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Full name"
              style={{
                width: "100%",
                background: inputBg,
                border: `1px solid ${border}`,
                borderRadius: 10,
                padding: "10px 14px",
                color: theme.text,
                fontFamily: "var(--font-dm-sans)",
                fontSize: 14,
                outline: "none",
              }}
            />
          </div>

          {/* Attendance */}
          <div>
            <label
              className="block mb-2"
              style={{ color: theme.text, fontFamily: "var(--font-dm-sans)", fontSize: 10, opacity: 0.55, textTransform: "uppercase", letterSpacing: "0.12em" }}
            >
              Will you be joining us?
            </label>
            <div className="grid grid-cols-2 gap-2">
              {(["yes", "no"] as const).map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setAttending(opt)}
                  style={{
                    padding: "10px 8px",
                    borderRadius: 10,
                    border: `1.5px solid ${attending === opt ? theme.accent : border}`,
                    background: attending === opt ? theme.accent + "20" : inputBg,
                    color: attending === opt ? theme.accent : theme.text,
                    fontFamily: "var(--font-dm-sans)",
                    fontSize: 12,
                    fontWeight: 500,
                    cursor: "pointer",
                    transition: "all 0.15s",
                    opacity: theme.dark && attending !== opt ? 0.75 : 1,
                  }}
                >
                  {opt === "yes" ? "✓  Joyfully accepts" : "✗  Regretfully declines"}
                </button>
              ))}
            </div>
          </div>

          {/* Meal preference */}
          {attending === "yes" && mealOptions.length > 0 && (
            <div>
              <label
                className="block mb-2"
                style={{ color: theme.text, fontFamily: "var(--font-dm-sans)", fontSize: 10, opacity: 0.55, textTransform: "uppercase", letterSpacing: "0.12em" }}
              >
                Meal preference
              </label>
              <div className="grid grid-cols-2 gap-2">
                {mealOptions.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setMealChoice(mealChoice === opt ? "" : opt)}
                    style={{
                      padding: "8px",
                      borderRadius: 10,
                      border: `1.5px solid ${mealChoice === opt ? theme.accent : border}`,
                      background: mealChoice === opt ? theme.accent + "20" : inputBg,
                      color: mealChoice === opt ? theme.accent : theme.text,
                      fontFamily: "var(--font-dm-sans)",
                      fontSize: 12,
                      cursor: "pointer",
                      transition: "all 0.15s",
                    }}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Plus one */}
          {attending === "yes" && (
            <button
              type="button"
              onClick={() => setPlusOne(!plusOne)}
              className="flex items-center gap-3 w-full text-left"
            >
              <div
                style={{
                  width: 20,
                  height: 20,
                  borderRadius: 5,
                  border: `1.5px solid ${plusOne ? theme.accent : border}`,
                  background: plusOne ? theme.accent : "transparent",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                  transition: "all 0.15s",
                }}
              >
                {plusOne && <Check size={12} style={{ color: theme.dark ? "#3A1820" : "#FBF7EE" }} />}
              </div>
              <span style={{ color: theme.text, fontFamily: "var(--font-dm-sans)", fontSize: 13, opacity: 0.8 }}>
                I&apos;m bringing a plus one
              </span>
            </button>
          )}

          {/* Message */}
          <div>
            <label
              className="block mb-1.5"
              style={{ color: theme.text, fontFamily: "var(--font-dm-sans)", fontSize: 10, opacity: 0.55, textTransform: "uppercase", letterSpacing: "0.12em" }}
            >
              Leave a message <span style={{ opacity: 0.5 }}>(optional)</span>
            </label>
            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="A note for the couple…"
              rows={3}
              style={{
                width: "100%",
                background: inputBg,
                border: `1px solid ${border}`,
                borderRadius: 10,
                padding: "10px 14px",
                color: theme.text,
                fontFamily: "var(--font-dm-sans)",
                fontSize: 13,
                outline: "none",
                resize: "none",
              }}
            />
          </div>

          {error && (
            <p style={{ color: "#e53e3e", fontFamily: "var(--font-dm-sans)", fontSize: 12 }}>
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading || !name.trim() || !attending}
            style={{
              width: "100%",
              background: !name.trim() || !attending ? border : theme.accent,
              color: !name.trim() || !attending
                ? theme.text
                : theme.dark ? "#3A1820" : "#FBF7EE",
              fontFamily: "var(--font-dm-sans)",
              fontSize: 12,
              fontWeight: 700,
              padding: "13px",
              borderRadius: 12,
              border: "none",
              cursor: !name.trim() || !attending ? "not-allowed" : "pointer",
              opacity: loading ? 0.7 : 1,
              transition: "all 0.2s",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
            }}
          >
            {loading ? "Sending…" : "Send RSVP"}
          </button>
        </div>
      </form>
    </section>
  );
}

// ── Render dispatch ───────────────────────────────────────────
function renderBlock(block: Block, theme: InviteTheme, invId: string, eventDate?: string | null) {
  switch (block.type) {
    case "hero":       return <HeroBlock       key={block.id} content={block.content} theme={theme} />;
    case "date_venue": return <DateVenueBlock  key={block.id} content={block.content} theme={theme} />;
    case "story":      return <StoryBlock      key={block.id} content={block.content} theme={theme} />;
    case "countdown":  return <CountdownBlock  key={block.id} content={block.content} theme={theme} eventDate={eventDate} />;
    case "dress_code": return <DressCodeBlock  key={block.id} content={block.content} theme={theme} />;
    case "gallery":    return <GalleryBlock    key={block.id} content={block.content} theme={theme} />;
    case "rsvp":       return <RsvpBlock       key={block.id} content={block.content} theme={theme} invitationId={invId} />;
    default:           return null;
  }
}

// ── Invitation content ────────────────────────────────────────
function InvitationContent({ invitation, theme }: { invitation: Invitation; theme: InviteTheme }) {
  return (
    <div className="min-h-screen" style={{ background: theme.bg }}>
      {/* Max-width container centred on desktop */}
      <div className="max-w-lg mx-auto">
        {invitation.blocks.map((block) =>
          renderBlock(block, theme, invitation.id, invitation.event_date)
        )}
      </div>

      {/* Thin separator + branding footer */}
      <div className="max-w-lg mx-auto px-6 pb-10 pt-6">
        <div className="h-px opacity-15" style={{ background: theme.rule }} />
        <p
          className="text-center mt-6"
          style={{ color: theme.text, fontFamily: "var(--font-cinzel)", fontSize: 8, letterSpacing: "0.35em", opacity: 0.3, textTransform: "uppercase" }}
        >
          Created with Invitraa
        </p>
      </div>
    </div>
  );
}

// ── Page ──────────────────────────────────────────────────────
export default function InviteClient({ invitation }: Props) {
  const theme = THEMES.find((t) => t.id === invitation.theme_id) ?? THEMES[0];
  const envelopeSettings: EnvelopeSettings = invitation.envelope_intro ?? ENVELOPE_DEFAULTS;

  if (envelopeSettings.enabled) {
    return (
      <EnvelopeOpening settings={envelopeSettings}>
        <InvitationContent invitation={invitation} theme={theme} />
      </EnvelopeOpening>
    );
  }

  return <InvitationContent invitation={invitation} theme={theme} />;
}
