"use client";

import { useState, useEffect } from "react";
import { useBuilderStore } from "@/lib/builder-store";
import { Block, InviteTheme } from "@/lib/builder-types";
import WeddingEnvelopeReveal from "@/components/invite/WeddingEnvelopeReveal";

// ── Individual block renderers ────────────────────────────────

function HeroBlock({ content, theme }: { content: Record<string, unknown>; theme: InviteTheme }) {
  return (
    <div className="text-center px-8 py-10">
      <div className="flex items-center justify-center gap-3 mb-4 opacity-40">
        <div className="h-px w-10" style={{ background: theme.rule }} />
        <span style={{ color: theme.accent, fontSize: 12, fontFamily: "var(--font-cinzel)" }}>✦</span>
        <div className="h-px w-10" style={{ background: theme.rule }} />
      </div>
      <p style={{ color: theme.accentLight, fontFamily: "var(--font-cormorant)", fontSize: 13, marginBottom: 8 }}>
        {String(content.tagline || "Together with their families")}
      </p>
      <h1 style={{ color: theme.text, fontFamily: "var(--font-cormorant)", fontSize: 28, fontWeight: 300, lineHeight: 1.2 }}>
        {String(content.names || "Sophie & William")}
      </h1>
      <p style={{ color: theme.text, fontFamily: "var(--font-cormorant)", fontSize: 14, marginTop: 8, opacity: 0.7, fontStyle: "italic" }}>
        {String(content.subtitle || "request the honour of your presence")}
      </p>
      <div className="flex items-center justify-center gap-3 mt-4 opacity-40">
        <div className="h-px w-10" style={{ background: theme.rule }} />
        <span style={{ color: theme.accent, fontSize: 12, fontFamily: "var(--font-cinzel)" }}>✦</span>
        <div className="h-px w-10" style={{ background: theme.rule }} />
      </div>
    </div>
  );
}

function DateVenueBlock({ content, theme }: { content: Record<string, unknown>; theme: InviteTheme }) {
  return (
    <div className="text-center px-8 py-6">
      <p style={{ color: theme.accentLight, fontFamily: "var(--font-cinzel)", fontSize: 9, letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: 8 }}>
        Date &amp; Venue
      </p>
      {!!content.date && (
        <p style={{ color: theme.text, fontFamily: "var(--font-cormorant)", fontSize: 20, marginBottom: 2 }}>
          {String(content.date)}
        </p>
      )}
      {!!content.time && (
        <p style={{ color: theme.text, fontFamily: "var(--font-cormorant)", fontSize: 14, opacity: 0.7 }}>
          {String(content.time)}
        </p>
      )}
      {!!content.venue_name && (
        <>
          <div className="my-3 h-px mx-12 opacity-20" style={{ background: theme.rule }} />
          <p style={{ color: theme.text, fontFamily: "var(--font-cormorant)", fontSize: 16, fontWeight: 500 }}>
            {String(content.venue_name)}
          </p>
        </>
      )}
      {!!content.venue_address && (
        <p style={{ color: theme.text, fontFamily: "var(--font-dm-sans)", fontSize: 11, opacity: 0.6, marginTop: 4 }}>
          {String(content.venue_address)}
        </p>
      )}
    </div>
  );
}

function StoryBlock({ content, theme }: { content: Record<string, unknown>; theme: InviteTheme }) {
  return (
    <div className="px-8 py-6">
      <p style={{ color: theme.accentLight, fontFamily: "var(--font-cinzel)", fontSize: 9, letterSpacing: "0.2em", textTransform: "uppercase", textAlign: "center", marginBottom: 8 }}>
        {String(content.heading || "Our Story")}
      </p>
      <p style={{ color: theme.text, fontFamily: "var(--font-cormorant)", fontSize: 14, lineHeight: 1.8, opacity: 0.8, fontStyle: "italic", textAlign: "center" }}>
        {String(content.body || "")}
      </p>
    </div>
  );
}

function RsvpBlock({ content, theme }: { content: Record<string, unknown>; theme: InviteTheme }) {
  return (
    <div className="text-center px-8 py-6">
      <p style={{ color: theme.accentLight, fontFamily: "var(--font-cinzel)", fontSize: 9, letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: 8 }}>
        {String(content.heading || "RSVP")}
      </p>
      {!!content.deadline && (
        <p style={{ color: theme.text, fontFamily: "var(--font-cormorant)", fontSize: 13, opacity: 0.7, marginBottom: 12 }}>
          {String(content.message || "Kindly reply by")} {String(content.deadline)}
        </p>
      )}
      <button
        style={{
          background: theme.accent,
          color: theme.dark ? "#3A1820" : "#FBF7EE",
          fontFamily: "var(--font-dm-sans)",
          fontSize: 11,
          fontWeight: 600,
          padding: "8px 24px",
          borderRadius: 999,
          border: "none",
          cursor: "pointer",
        }}
      >
        RSVP Now
      </button>
    </div>
  );
}

function DressCodeBlock({ content, theme }: { content: Record<string, unknown>; theme: InviteTheme }) {
  return (
    <div className="text-center px-8 py-6">
      <p style={{ color: theme.accentLight, fontFamily: "var(--font-cinzel)", fontSize: 9, letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: 8 }}>
        Dress Code
      </p>
      <p style={{ color: theme.text, fontFamily: "var(--font-cormorant)", fontSize: 16 }}>
        {String(content.description || "Black tie preferred")}
      </p>
      {!!content.palette && (
        <p style={{ color: theme.text, fontFamily: "var(--font-dm-sans)", fontSize: 11, opacity: 0.6, marginTop: 4 }}>
          {String(content.palette)}
        </p>
      )}
    </div>
  );
}

function GalleryBlock({ content, theme }: { content: Record<string, unknown>; theme: InviteTheme }) {
  return (
    <div className="text-center px-8 py-6">
      <p style={{ color: theme.accentLight, fontFamily: "var(--font-cinzel)", fontSize: 9, letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: 8 }}>
        {String(content.heading || "Our Gallery")}
      </p>
      <div className="grid grid-cols-3 gap-1.5">
        {[1, 2, 3].map((i) => (
          <div key={i} className="aspect-square rounded-lg opacity-20" style={{ background: theme.rule }} />
        ))}
      </div>
      <p style={{ color: theme.text, fontFamily: "var(--font-dm-sans)", fontSize: 10, opacity: 0.4, marginTop: 8 }}>
        Upload photos in settings
      </p>
    </div>
  );
}

function CountdownBlock({ content, theme }: { content: Record<string, unknown>; theme: InviteTheme }) {
  return (
    <div className="text-center px-8 py-6">
      <p style={{ color: theme.text, fontFamily: "var(--font-cormorant)", fontSize: 14, opacity: 0.7, fontStyle: "italic", marginBottom: 8 }}>
        {String(content.heading || "Counting down to our big day")}
      </p>
      <div className="flex justify-center gap-3">
        {["Days", "Hours", "Min", "Sec"].map((unit) => (
          <div key={unit} className="text-center">
            <div style={{ color: theme.text, fontFamily: "var(--font-cinzel)", fontSize: 22, fontWeight: 600 }}>
              00
            </div>
            <div style={{ color: theme.accentLight, fontFamily: "var(--font-dm-sans)", fontSize: 9, textTransform: "uppercase", letterSpacing: "0.1em" }}>
              {unit}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function renderBlock(block: Block, theme: InviteTheme, isSelected: boolean, onClick: () => void) {
  const props = { content: block.content, theme };
  const BlockComponent = {
    hero: HeroBlock,
    date_venue: DateVenueBlock,
    story: StoryBlock,
    rsvp: RsvpBlock,
    dress_code: DressCodeBlock,
    gallery: GalleryBlock,
    countdown: CountdownBlock,
  }[block.type];

  if (!BlockComponent) return null;

  return (
    <div
      key={block.id}
      onClick={onClick}
      className={`relative cursor-pointer transition-all ${
        isSelected ? "ring-2 ring-wine ring-offset-1 rounded-sm" : "hover:ring-1 hover:ring-wine/30 rounded-sm"
      }`}
    >
      <BlockComponent {...props} />
    </div>
  );
}

// ── Main PreviewPane ──────────────────────────────────────────
export default function PreviewPane() {
  const { invitation, selectedBlockId, selectBlock, getTheme } = useBuilderStore();
  const theme = getTheme();
  const [showEnvPreview, setShowEnvPreview] = useState(false);

  // Close preview on Escape key
  useEffect(() => {
    if (!showEnvPreview) return;
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") setShowEnvPreview(false); };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [showEnvPreview]);

  if (!invitation) return null;

  // Extract couple names + date from blocks for the envelope preview
  const heroBlock    = invitation.blocks.find((b) => b.type === "hero");
  const dateBlock    = invitation.blocks.find((b) => b.type === "date_venue");
  const coupleNames  = String(heroBlock?.content?.names   ?? "Sophia & William");
  const eventDate    = String(dateBlock?.content?.date    ?? invitation.event_date ?? "");
  const eventTime    = String(dateBlock?.content?.time    ?? "");
  const venueName    = String(dateBlock?.content?.venue_name ?? "");

  return (
    <>
      {/* ── Envelope full-screen preview overlay ── */}
      {showEnvPreview && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 9999,
            overflow: "hidden",
          }}
        >
          {/* WeddingEnvelopeReveal fills this div naturally (minHeight:100svh) */}
          <div
            style={{ position: "absolute", inset: 0, overflowY: "auto" }}
            /* clicking the dark background outside the component closes it;
               the component itself has its own background so we can't rely
               on a separate backdrop — just use the close button */
          >
            <WeddingEnvelopeReveal
              coupleNames={coupleNames}
              eventDate={eventDate}
              eventTime={eventTime}
              venueName={venueName}
              autoPlay
            />
          </div>
          {/* Close button — always on top */}
          <button
            onClick={() => setShowEnvPreview(false)}
            style={{
              position: "fixed",
              top: 16,
              right: 18,
              width: 38,
              height: 38,
              borderRadius: "50%",
              background: "rgba(20,10,5,0.55)",
              border: "1.5px solid rgba(255,255,255,0.28)",
              color: "#fff",
              fontSize: 16,
              fontWeight: 600,
              lineHeight: 1,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              zIndex: 10000,
              backdropFilter: "blur(6px)",
              WebkitBackdropFilter: "blur(6px)",
              boxShadow: "0 2px 12px rgba(0,0,0,0.38)",
              transition: "background 0.15s",
            }}
            title="Close preview (Esc)"
          >
            ✕
          </button>
        </div>
      )}

    <main
      className="flex-1 bg-paper/50 overflow-auto flex items-start justify-center p-8"
      onClick={() => selectBlock(null)}
    >
      {/* Phone frame */}
      <div className="relative mt-4">
        {/* Device chrome */}
        <div className="w-[340px] rounded-[36px] border-[6px] border-ink shadow-2xl overflow-hidden">
          {/* Notch */}
          <div className="h-6 bg-ink flex items-center justify-center">
            <div className="w-16 h-1.5 bg-ink/60 rounded-full" />
          </div>

          {/* Invitation content */}
          <div
            className="overflow-y-auto"
            style={{
              background: theme.bg,
              minHeight: 560,
              maxHeight: 640,
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Envelope animation preview button */}
            {invitation.envelope_intro?.enabled && (
              <button
                onClick={(e) => { e.stopPropagation(); setShowEnvPreview(true); }}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 6,
                  width: "100%",
                  padding: "9px 12px",
                  background: "rgba(112,12,52,0.07)",
                  borderBottom: "1px solid rgba(112,12,52,0.12)",
                  border: "none",
                  borderTop: "none",
                  borderLeft: "none",
                  borderRight: "none",
                  cursor: "pointer",
                  transition: "background 0.15s",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(112,12,52,0.14)")}
                onMouseLeave={(e) => (e.currentTarget.style.background = "rgba(112,12,52,0.07)")}
                title="Preview envelope opening animation"
              >
                <span style={{ fontSize: 13 }}>✉</span>
                <span style={{
                  fontFamily: "var(--font-dm-sans)",
                  fontSize: 9,
                  color: "#700C34",
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  fontWeight: 600,
                }}>
                  ▶ Preview Opening Animation
                </span>
              </button>
            )}
            {invitation.blocks.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-64 text-center px-8">
                <p style={{ color: theme.text, fontFamily: "var(--font-cormorant)", fontSize: 18, opacity: 0.4 }}>
                  Your invitation is empty
                </p>
                <p style={{ color: theme.text, fontFamily: "var(--font-dm-sans)", fontSize: 11, opacity: 0.3, marginTop: 6 }}>
                  Add blocks from the left panel
                </p>
              </div>
            ) : (
              <div>
                {invitation.blocks.map((block) =>
                  renderBlock(
                    block,
                    theme,
                    selectedBlockId === block.id,
                    (e?: React.MouseEvent) => {
                      e?.stopPropagation?.();
                      selectBlock(selectedBlockId === block.id ? null : block.id);
                    }
                  )
                )}
                {/* Bottom padding */}
                <div className="h-10" />
              </div>
            )}
          </div>

          {/* Bottom bar */}
          <div className="h-5 bg-ink flex items-center justify-center">
            <div className="w-20 h-1 bg-white/20 rounded-full" />
          </div>
        </div>

        {/* Label */}
        <p className="font-body text-xs text-smoke/40 text-center mt-3">
          Live preview · {invitation.status}
        </p>
      </div>
    </main>
    </>
  );
}
