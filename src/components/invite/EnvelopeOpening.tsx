"use client";

import { useCallback, useRef, useState } from "react";
import { motion, useAnimation } from "framer-motion";
import { EnvelopeSettings } from "@/lib/builder-types";

/* ═══════════════════════════════════════════════════════════
   COLOUR HELPERS
═══════════════════════════════════════════════════════════ */
function hexToRgb(h: string): [number, number, number] {
  const m = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(h);
  if (!m) return [200, 180, 150];
  return [parseInt(m[1], 16), parseInt(m[2], 16), parseInt(m[3], 16)];
}
function lighten(h: string, amt: number) {
  const [r, g, b] = hexToRgb(h);
  return `rgb(${Math.min(255,Math.round(r+(255-r)*amt))},${Math.min(255,Math.round(g+(255-g)*amt))},${Math.min(255,Math.round(b+(255-b)*amt))})`;
}
function darken(h: string, amt: number) {
  const [r, g, b] = hexToRgb(h);
  return `rgb(${Math.max(0,Math.round(r*(1-amt)))},${Math.max(0,Math.round(g*(1-amt)))},${Math.max(0,Math.round(b*(1-amt)))})`;
}

/* ═══════════════════════════════════════════════════════════
   PAMPAS WISP
═══════════════════════════════════════════════════════════ */
function PampasWisp({ flip = false }: { flip?: boolean }) {
  const STEMS = [
    { cx: 38, rot: 0,   fronds: 9, alpha: 0.88 },
    { cx: 54, rot: 9,   fronds: 7, alpha: 0.66 },
    { cx: 22, rot: -14, fronds: 6, alpha: 0.50 },
    { cx: 64, rot: 18,  fronds: 5, alpha: 0.38 },
  ];
  return (
    <svg viewBox="0 0 90 220" fill="none"
      style={{ width:"100%", height:"100%", transform: flip ? "scaleX(-1)" : undefined }}>
      {STEMS.map((s, si) => {
        const y0 = 218, yTip = 20 + si * 16;
        return (
          <g key={si} transform={`rotate(${s.rot},${s.cx},${y0})`} opacity={s.alpha}>
            <path d={`M${s.cx} ${y0} C${s.cx-2} ${(y0+yTip)/2} ${s.cx+1} ${(y0+yTip)/2-14} ${s.cx} ${yTip}`}
              stroke="#C2A070" strokeWidth={1.2} strokeLinecap="round" />
            {Array.from({ length: s.fronds }).map((_, fi) => {
              const fy = y0 + (yTip - y0) * (fi / (s.fronds - 1));
              const sp = 6 + fi * 2.4 + si * 1.2;
              return (
                <g key={fi} opacity={0.50 + (fi % 3) * 0.12}>
                  <path d={`M${s.cx} ${fy} C${s.cx-sp*.6} ${fy-8} ${s.cx-sp} ${fy-5} ${s.cx-sp-3} ${fy-13}`}
                    stroke="#C2A070" strokeWidth={0.58} strokeLinecap="round" />
                  <path d={`M${s.cx} ${fy} C${s.cx+sp*.6} ${fy-8} ${s.cx+sp} ${fy-5} ${s.cx+sp+3} ${fy-13}`}
                    stroke="#C2A070" strokeWidth={0.58} strokeLinecap="round" />
                </g>
              );
            })}
          </g>
        );
      })}
    </svg>
  );
}

/* ═══════════════════════════════════════════════════════════
   SEAL MONOGRAM
═══════════════════════════════════════════════════════════ */
const LETTER_RE = /^[A-Za-z]{2}$/;
function SealMonogram({ text, size }: { text: string; size: number }) {
  const isLetters = LETTER_RE.test(text);
  const fs = isLetters ? Math.round(size * 0.28) : Math.round(size * 0.36);
  if (isLetters) {
    return (
      <div style={{ display:"flex", alignItems:"center", justifyContent:"center", gap: Math.round(size*.06), lineHeight:1 }}>
        {[text[0].toUpperCase(), text[1].toUpperCase()].map((ch, i) => (
          <span key={i} style={{ fontFamily:"var(--font-pinyon,cursive)", fontSize:fs, fontWeight:400, color:"rgba(255,255,255,0.96)", textShadow:"0 1px 4px rgba(0,0,0,0.32)", lineHeight:1 }}>{ch}</span>
        ))}
      </div>
    );
  }
  return <span style={{ fontFamily:"var(--font-pinyon,cursive)", fontSize:fs, color:"rgba(255,255,255,0.96)", textShadow:"0 1px 4px rgba(0,0,0,0.32)", lineHeight:1 }}>{text}</span>;
}

/* ═══════════════════════════════════════════════════════════
   WAX SEAL
═══════════════════════════════════════════════════════════ */
function WaxSeal({ sealColor, monogram, size = 108 }: { sealColor: string; monogram: string; size?: number }) {
  const c = size / 2, r1 = size * 0.44, r2 = size * 0.22;
  const s0 = lighten(sealColor, 0.52);
  const s1 = lighten(sealColor, 0.26);
  const s3 = darken(sealColor, 0.32);
  const s4 = darken(sealColor, 0.58);

  return (
    <div style={{ width:size, height:size, position:"relative", flexShrink:0 }}>
      <div style={{
        position:"absolute", inset:0,
        borderRadius:"47% 53% 50% 52% / 52% 48% 54% 46%",
        background:`radial-gradient(circle at 32% 27%, ${s0} 0%, ${s1} 18%, ${sealColor} 46%, ${s3} 72%, ${s4} 100%)`,
        boxShadow:[
          "0 10px 40px rgba(0,0,0,0.50)",
          "0 4px 14px rgba(0,0,0,0.34)",
          "inset 0 2px 8px rgba(255,255,255,0.34)",
          "inset 0 -4px 10px rgba(0,0,0,0.26)",
        ].join(", "),
      }} />
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{ position:"absolute", inset:0 }}>
        {Array.from({ length:16 }).map((_,i) => {
          const a = (i/16)*Math.PI*2;
          return <line key={i} x1={c+Math.cos(a)*r2} y1={c+Math.sin(a)*r2} x2={c+Math.cos(a)*r1} y2={c+Math.sin(a)*r1} stroke="rgba(255,255,255,0.22)" strokeWidth={0.72} />;
        })}
        <circle cx={c} cy={c} r={r2}      fill="none" stroke="rgba(255,255,255,0.30)" strokeWidth={0.82} />
        <circle cx={c} cy={c} r={r1*.92}  fill="none" stroke="rgba(255,255,255,0.14)" strokeWidth={0.62} />
        <circle cx={c} cy={c} r={r1*.98}  fill="none" stroke="rgba(0,0,0,0.08)"       strokeWidth={1.2}  />
      </svg>
      <div style={{ position:"absolute", inset:0, display:"flex", alignItems:"center", justifyContent:"center" }}>
        <SealMonogram text={monogram || "♥"} size={size} />
      </div>
      <div style={{
        position:"absolute", top:"9%", left:"12%", width:"31%", height:"22%",
        borderRadius:"50%",
        background:"radial-gradient(ellipse, rgba(255,255,255,0.50) 0%, transparent 100%)",
        transform:"rotate(-20deg)", pointerEvents:"none",
      }} />
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   MAIN COMPONENT

   Layout  (z-index layers):
   ┌─────────────────────────────────┐
   │  children (behind, z=0)         │  ← always rendered, revealed by opening
   │─────────────────────────────────│
   │  envelope overlay (z=9999)      │
   │   z-5   background + vignette   │
   │   z-10  pampas                  │
   │   z-20  kraft flap (upper-left) │
   │   z-30  dark flap (lower-right) │
   │   z-45  light burst             │
   │   z-50  wax seal (clickable)    │
   │   z-55  "Touch the seal" hint   │
   └─────────────────────────────────┘

   Flap seam — straight diagonal, center to corners:
     (100%, 0%) ──────► (50%, 50%) ──────► (0%, 100%)
   Seal sits at exact center: left:50%, top:50%

   On seal click:
     1. Light burst  (scale 0→screen-fill→fade)
     2. Seal shrinks + drops
     3. Kraft flies upper-left, dark flies lower-right
     4. Overlay unmounts → letter was already behind it ✓
═══════════════════════════════════════════════════════════ */
export default function EnvelopeOpening({
  settings,
  children,
}: {
  settings: EnvelopeSettings;
  children: React.ReactNode;
}) {
  const [phase, setPhase] = useState<"idle" | "opening" | "done">("idle");
  const kraftCtrl = useAnimation();
  const darkCtrl  = useAnimation();
  const sealCtrl  = useAnimation();
  const lightCtrl = useAnimation();
  const running   = useRef(false);

  const ec  = settings.envelope_color || "#F5EDE0";
  const sc  = settings.seal_color     || "#700C34";
  const mon = settings.seal_monogram  || "♥";

  const kraftTop = lighten(ec, 0.22);
  const kraftBot = darken(ec, 0.10);
  const darkTop  = darken(ec, 0.52);
  const darkBot  = darken(ec, 0.76);
  const bgCenter = lighten(ec, 0.40);
  const bgEdge   = darken(ec, 0.04);

  const open = useCallback(async () => {
    if (running.current || phase === "done") return;
    running.current = true;
    setPhase("opening");

    /* ① Light burst — sun-rise from center */
    lightCtrl.start({
      opacity: [0, 1, 0.94, 0],
      scale:   [0.02, 0.60, 1.5, 3.5],
      transition: {
        duration: 2.2,
        times:    [0, 0.11, 0.38, 1.0],
        ease:     "easeOut",
      },
    });

    /* ② Seal fades + drops */
    sealCtrl.start({
      scale:   0.45,
      opacity: 0,
      y:       58,
      transition: { duration: 0.72, ease: [0.42, 0, 0.58, 1] },
    });

    /* ③ Kraft flap — upper-left */
    kraftCtrl.start({
      x:       "-65vw",
      y:       "-50vh",
      rotate:  -15,
      opacity: 0,
      transition: { duration: 1.90, ease: [0.16, 1, 0.3, 1], delay: 0.10 },
    });

    /* ④ Dark flap — lower-right */
    await darkCtrl.start({
      x:       "65vw",
      y:       "50vh",
      rotate:  14,
      opacity: 0,
      transition: { duration: 1.90, ease: [0.16, 1, 0.3, 1], delay: 0.22 },
    });

    setPhase("done");
    running.current = false;
  }, [kraftCtrl, darkCtrl, sealCtrl, lightCtrl, phase]);

  return (
    <>
      {/*
        ── LETTER (children) — always rendered behind the overlay.
           During animation: pointer-events blocked so user can't
           interact with it before the envelope opens.
           After done: overlay unmounts, letter is already there. ✓
      */}
      <div style={{ pointerEvents: phase === "done" ? "auto" : "none" }}>
        {children}
      </div>

      {/* ── ENVELOPE OVERLAY — unmounts when done ── */}
      {phase !== "done" && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 9999,
            overflow: "hidden",
            /* warm parchment bg */
            background: `radial-gradient(ellipse 130% 95% at 50% 50%, ${bgCenter} 0%, ${lighten(ec, 0.14)} 44%, ${bgEdge} 100%)`,
          }}
        >
          {/* ── Pampas corners ── */}
          <div aria-hidden style={{ position:"absolute", bottom:-22, left:-28,  width:"min(162px,22vw)", height:"min(282px,38vw)", opacity:0.52, pointerEvents:"none" }}>
            <PampasWisp />
          </div>
          <div aria-hidden style={{ position:"absolute", bottom:-22, right:-28, width:"min(148px,20vw)", height:"min(264px,36vw)", opacity:0.46, pointerEvents:"none" }}>
            <PampasWisp flip />
          </div>
          <div aria-hidden style={{ position:"absolute", top:0, left:6,  width:"min(64px,9vw)", height:"min(120px,17vw)", opacity:0.15, pointerEvents:"none", transform:"rotate(168deg)" }}>
            <PampasWisp />
          </div>
          <div aria-hidden style={{ position:"absolute", top:0, right:6, width:"min(58px,8vw)", height:"min(110px,16vw)", opacity:0.14, pointerEvents:"none", transform:"rotate(-168deg)" }}>
            <PampasWisp flip />
          </div>

          {/* ── Vignette ── */}
          <div aria-hidden style={{
            position:"absolute", inset:0, zIndex:5, pointerEvents:"none",
            background:"radial-gradient(ellipse at 50% 50%, transparent 30%, rgba(0,0,0,0.06) 100%)",
          }} />

          {/*
            ── KRAFT FLAP (upper-left half)
               Straight diagonal seam: (100%,0) → (0%,100%)
               Clip = upper-left triangle of the viewport
          */}
          <motion.div
            initial={{ x:0, y:0, rotate:0, opacity:1 }}
            animate={kraftCtrl}
            style={{
              position:"absolute", inset:0,
              zIndex:20,
              transformOrigin:"25% 25%",
              clipPath:"polygon(0% 0%, 100% 0%, 0% 100%)",
              background:`linear-gradient(135deg, ${kraftTop} 0%, ${ec} 40%, ${kraftBot} 100%)`,
              boxShadow:"6px 6px 36px rgba(0,0,0,0.24), 2px 2px 10px rgba(0,0,0,0.16)",
              willChange:"transform, opacity",
            }}
          >
            {/* Linen grain */}
            <div aria-hidden style={{
              position:"absolute", inset:0, pointerEvents:"none",
              backgroundImage:`
                repeating-linear-gradient(88deg, transparent, transparent 2px, rgba(255,255,255,0.024) 2px, rgba(255,255,255,0.024) 3px),
                repeating-linear-gradient(2deg,  transparent, transparent 4px, rgba(0,0,0,0.028)       4px, rgba(0,0,0,0.028)       5px)
              `,
            }} />
            <div aria-hidden style={{
              position:"absolute", inset:0, pointerEvents:"none",
              background:"linear-gradient(135deg, rgba(255,255,255,0.10) 0%, transparent 30%, rgba(0,0,0,0.08) 70%, rgba(0,0,0,0.14) 100%)",
            }} />
            {/* Seam shadow */}
            <div aria-hidden style={{
              position:"absolute", inset:0, pointerEvents:"none",
              background:"linear-gradient(135deg, transparent 72%, rgba(0,0,0,0.12) 100%)",
            }} />
          </motion.div>

          {/*
            ── DARK FLAP (lower-right half)
               Mirror triangle — together they tile 100% of viewport
          */}
          <motion.div
            initial={{ x:0, y:0, rotate:0, opacity:1 }}
            animate={darkCtrl}
            style={{
              position:"absolute", inset:0,
              zIndex:30,
              transformOrigin:"75% 75%",
              clipPath:"polygon(100% 0%, 100% 100%, 0% 100%)",
              background:`linear-gradient(135deg, ${darkTop} 0%, ${darken(ec,0.64)} 50%, ${darkBot} 100%)`,
              boxShadow:"-6px -6px 36px rgba(0,0,0,0.36), -2px -2px 10px rgba(0,0,0,0.24)",
              willChange:"transform, opacity",
            }}
          >
            <div aria-hidden style={{
              position:"absolute", inset:0, pointerEvents:"none",
              background:"linear-gradient(135deg, rgba(255,255,255,0.044) 0%, transparent 38%, rgba(255,255,255,0.016) 74%, transparent 100%)",
            }} />
            {/* seam highlight */}
            <div aria-hidden style={{
              position:"absolute",
              top:0, left:0,
              width:"141%", height:"1.5px",
              transform:"rotate(45deg)", transformOrigin:"0 0",
              background:"linear-gradient(90deg, rgba(255,255,255,0.24) 0%, rgba(255,255,255,0.04) 100%)",
              pointerEvents:"none",
            }} />
          </motion.div>

          {/*
            ── LIGHT BURST
               Centred at 50%/50% (same as seal).
               4000×4000 circle — starts at scale≈0 (tiny dot),
               expands to fill screen, then fades.
          */}
          <motion.div
            initial={{ scale:0.02, opacity:0 }}
            animate={lightCtrl}
            aria-hidden
            style={{
              position:"absolute",
              left:"50%", top:"50%",
              width:4000, height:4000,
              marginLeft:-2000, marginTop:-2000,
              borderRadius:"50%",
              background:`radial-gradient(circle at center,
                rgba(255,253,235,0.98)  0%,
                rgba(255,242,178,0.92) 12%,
                rgba(255,224,112,0.72) 28%,
                rgba(255,208, 78,0.40) 50%,
                rgba(255,195, 52,0.14) 68%,
                transparent 82%
              )`,
              zIndex:45,
              pointerEvents:"none",
              mixBlendMode:"screen",
            }}
          />

          {/*
            ── WAX SEAL — dead center (50%, 50%)
               Pulsing glow rings in idle; hover/tap spring on click.
          */}
          <div style={{
            position:"absolute",
            left:"50%", top:"50%",
            transform:"translate(-50%, -50%)",
            zIndex:50,
          }}>
            {/* Pulsing rings (idle only) */}
            {phase === "idle" && (
              <>
                <div aria-hidden style={{
                  position:"absolute", inset:"-10%", borderRadius:"50%",
                  border:`2px solid ${lighten(sc, 0.28)}`,
                  animation:"seal-ring-1 2.2s ease-out infinite",
                  opacity:0.55, pointerEvents:"none",
                }} />
                <div aria-hidden style={{
                  position:"absolute", inset:"-10%", borderRadius:"50%",
                  border:`1.5px solid ${lighten(sc, 0.22)}`,
                  animation:"seal-ring-2 2.2s ease-out infinite 0.7s",
                  opacity:0.38, pointerEvents:"none",
                }} />
              </>
            )}

            <motion.div
              whileHover={{ scale:1.08, transition:{ type:"spring", stiffness:340, damping:20 } }}
              whileTap={{   scale:0.92, transition:{ type:"spring", stiffness:400, damping:24 } }}
              animate={sealCtrl}
              onClick={open}
              style={{ cursor:"pointer", display:"block" }}
              title="Open invitation"
            >
              <WaxSeal sealColor={sc} monogram={mon} size={108} />
            </motion.div>
          </div>

          {/* ── "Touch the seal" hint ── */}
          {phase === "idle" && (
            <motion.div
              initial={{ opacity:0, y:8 }}
              animate={{ opacity:1, y:0 }}
              transition={{ delay:0.55, duration:0.55, ease:"easeOut" }}
              style={{
                position:"absolute", bottom:48, left:"50%",
                transform:"translateX(-50%)",
                display:"flex", alignItems:"center", gap:7,
                zIndex:55, pointerEvents:"none",
              }}
            >
              <div style={{ position:"relative", width:18, height:18, flexShrink:0 }}>
                <div style={{
                  position:"absolute", inset:0, borderRadius:"50%",
                  border:`1.5px solid ${darken(ec,0.40)}`,
                  animation:"tap-ring 1.8s ease-in-out infinite",
                  opacity:0.55,
                }} />
                <div style={{
                  position:"absolute", inset:"26%", borderRadius:"50%",
                  background:darken(ec,0.40), opacity:0.60,
                }} />
              </div>
              <span style={{
                fontFamily:"var(--font-cinzel,serif)",
                fontSize:9, letterSpacing:"0.28em",
                color:darken(ec,0.48), textTransform:"uppercase",
                opacity:0.80, whiteSpace:"nowrap",
              }}>
                Touch the seal
              </span>
            </motion.div>
          )}
        </div>
      )}
    </>
  );
}
