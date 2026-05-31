"use client";

import { useEffect, useCallback, useState, useRef } from "react";
import { motion, useAnimation } from "framer-motion";

/* ═══════════════════════════════════════════════════════════
   PAMPAS GRASS DECORATIONS
═══════════════════════════════════════════════════════════ */
function PampasCluster({ flip = false }: { flip?: boolean }) {
  const STEMS = [
    { cx: 58, rot: -6,  fronds: 11, alpha: 0.90 },
    { cx: 74, rot:  5,  fronds: 9,  alpha: 0.75 },
    { cx: 42, rot: -17, fronds: 8,  alpha: 0.65 },
    { cx: 84, rot: 14,  fronds: 7,  alpha: 0.55 },
    { cx: 28, rot: -26, fronds: 6,  alpha: 0.45 },
  ];
  return (
    <svg
      viewBox="0 0 130 290"
      fill="none"
      style={{
        width: "100%",
        height: "100%",
        transform: flip ? "scaleX(-1)" : undefined,
      }}
    >
      {STEMS.map((s, si) => {
        const y0 = 285;
        const yTip = 30 + si * 12;
        return (
          <g key={si} transform={`rotate(${s.rot}, ${s.cx}, ${y0})`} opacity={s.alpha}>
            {/* Stem */}
            <path
              d={`M${s.cx} ${y0} C${s.cx - 3} ${(y0 + yTip) / 2} ${s.cx + 2} ${(y0 + yTip) / 2 - 20} ${s.cx} ${yTip}`}
              stroke="#C2A070"
              strokeWidth={1.3 - si * 0.1}
              strokeLinecap="round"
            />
            {/* Fronds */}
            {Array.from({ length: s.fronds }).map((_, fi) => {
              const t = fi / (s.fronds - 1);
              const fy = y0 + (yTip - y0) * t;
              const spread = 8 + fi * 2.5 + si * 1.5;
              const opac = 0.55 + (fi % 4) * 0.1;
              return (
                <g key={fi} opacity={opac}>
                  <path
                    d={`M${s.cx} ${fy} C${s.cx - spread * 0.6} ${fy - 9} ${s.cx - spread} ${fy - 7} ${s.cx - spread - 4} ${fy - 15}`}
                    stroke="#C2A070" strokeWidth={0.65} strokeLinecap="round"
                  />
                  <path
                    d={`M${s.cx} ${fy} C${s.cx + spread * 0.6} ${fy - 9} ${s.cx + spread} ${fy - 7} ${s.cx + spread + 4} ${fy - 15}`}
                    stroke="#C2A070" strokeWidth={0.65} strokeLinecap="round"
                  />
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
   WAX SEAL (standalone, used in scene)
═══════════════════════════════════════════════════════════ */
function WaxSeal({ size = 92 }: { size?: number }) {
  const c = size / 2;
  const r1 = size * 0.44; // outer edge
  const r2 = size * 0.22; // inner ring
  return (
    <div style={{ width: size, height: size, position: "relative", flexShrink: 0 }}>
      {/* Main wax disc — organic border-radius */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: "47% 53% 50% 52% / 52% 48% 54% 46%",
          background: `radial-gradient(
            circle at 33% 28%,
            #F0CC65 0%,
            #D4A235 20%,
            #B8841A 45%,
            #8B6010 70%,
            #5A3D08 100%
          )`,
          boxShadow: [
            "0 6px 26px rgba(0,0,0,0.52)",
            "0 2px 8px rgba(0,0,0,0.38)",
            "inset 0 2px 5px rgba(255,220,100,0.38)",
            "inset 0 -3px 8px rgba(0,0,0,0.28)",
          ].join(", "),
        }}
      />

      {/* Embossed decorative layer */}
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        style={{ position: "absolute", inset: 0 }}
      >
        {/* 16 radiating lines */}
        {Array.from({ length: 16 }).map((_, i) => {
          const a = (i / 16) * Math.PI * 2;
          return (
            <line
              key={i}
              x1={c + Math.cos(a) * r2}
              y1={c + Math.sin(a) * r2}
              x2={c + Math.cos(a) * r1}
              y2={c + Math.sin(a) * r1}
              stroke="rgba(255,255,255,0.20)"
              strokeWidth={0.75}
            />
          );
        })}
        {/* Inner ring */}
        <circle cx={c} cy={c} r={r2}
          fill="none" stroke="rgba(255,255,255,0.28)" strokeWidth={0.85} />
        {/* Outer ring */}
        <circle cx={c} cy={c} r={r1 * 0.92}
          fill="none" stroke="rgba(255,255,255,0.14)" strokeWidth={0.65} />

        {/* Wedding rings icon */}
        <circle cx={c - size*0.09} cy={c + size*0.03} r={size*0.115}
          fill="none" stroke="rgba(255,255,255,0.82)" strokeWidth={size*0.028} />
        <circle cx={c + size*0.09} cy={c + size*0.03} r={size*0.115}
          fill="none" stroke="rgba(255,255,255,0.82)" strokeWidth={size*0.028} />
        {/* Diamond on left ring */}
        <path
          d={`M${c-size*0.12} ${c-size*0.09} L${c-size*0.09} ${c-size*0.13} L${c-size*0.06} ${c-size*0.09} L${c-size*0.09} ${c-size*0.03} Z`}
          fill="rgba(255,255,255,0.68)"
        />
      </svg>

      {/* Specular highlight (light catching the wax) */}
      <div
        style={{
          position: "absolute",
          top: "10%",
          left: "13%",
          width: "32%",
          height: "23%",
          borderRadius: "50%",
          background:
            "radial-gradient(ellipse, rgba(255,255,255,0.44) 0%, transparent 100%)",
          transform: "rotate(-22deg)",
          pointerEvents: "none",
        }}
      />
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   INVITATION CARD (bottom layer)
═══════════════════════════════════════════════════════════ */
function InvitationCard({
  coupleNames,
  eventDate,
  eventTime,
  venueName,
  photoUrl,
}: {
  coupleNames: string;
  eventDate: string;
  eventTime: string;
  venueName: string;
  photoUrl?: string;
}) {
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        background: "#F8F4ED",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
      }}
    >
      {/* ── Photo area — top 48% ── */}
      <div style={{ height: "48%", position: "relative", flexShrink: 0, overflow: "hidden" }}>
        {photoUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={photoUrl}
            alt="Couple"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "center top",
              filter: "grayscale(100%) contrast(1.06) brightness(0.96)",
            }}
          />
        ) : (
          /* Placeholder: dark gradient + couple silhouette */
          <div
            style={{
              width: "100%",
              height: "100%",
              background:
                "linear-gradient(175deg, #1E1E1E 0%, #181818 35%, #202020 65%, #161212 100%)",
              position: "relative",
              overflow: "hidden",
            }}
          >
            {/* Soft spotlight */}
            <div
              style={{
                position: "absolute",
                top: "-10%",
                left: "50%",
                transform: "translateX(-50%)",
                width: "130%",
                height: "80%",
                background:
                  "radial-gradient(ellipse at 50% 0%, rgba(50,46,40,0.5) 0%, transparent 70%)",
              }}
            />
            {/* Couple silhouette SVG */}
            <svg
              style={{
                position: "absolute",
                bottom: 0,
                left: "50%",
                transform: "translateX(-50%)",
                width: "72%",
              }}
              viewBox="0 0 210 200"
              fill="none"
            >
              {/* Ground */}
              <line x1={0} y1={198} x2={210} y2={198} stroke="rgba(255,255,255,0.05)" strokeWidth={1} />
              {/* Bride */}
              <ellipse cx={74} cy={36} rx={14} ry={15} fill="rgba(175,168,155,0.40)" />
              <path
                d="M62 52 C58 62 52 82 46 124 C42 152 48 170 60 178 C66 181 82 183 88 178 C94 172 98 152 96 122 C94 92 90 72 86 52 Z"
                fill="rgba(155,148,135,0.38)"
              />
              {/* Veil */}
              <path
                d="M67 26 C62 22 56 24 54 30 C50 40 52 52 56 64"
                stroke="rgba(220,212,195,0.28)"
                strokeWidth={10}
                strokeLinecap="round"
                fill="none"
              />
              {/* Bouquet */}
              <ellipse cx={60} cy={115} rx={9} ry={7} fill="rgba(130,125,115,0.30)" />

              {/* Groom */}
              <ellipse cx={132} cy={34} rx={13} ry={14} fill="rgba(145,138,126,0.38)" />
              <rect x={116} y={50} width={32} height={84} rx={4} fill="rgba(95,90,82,0.38)" />
              <rect x={120} y={56} width={10} height={42} rx={2} fill="rgba(78,74,66,0.38}" />
              {/* Tie */}
              <path d="M125 56 L128 56 L130 80 L128 84 L126 80 Z" fill="rgba(40,36,30,0.5)" />

              {/* Arms / embrace */}
              <path
                d="M86 96 Q100 86 116 96"
                stroke="rgba(155,148,135,0.30)"
                strokeWidth={5}
                strokeLinecap="round"
                fill="none"
              />
            </svg>
            {/* Photo → paper gradient fade */}
            <div
              style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
                height: "45%",
                background: "linear-gradient(to bottom, transparent, #F8F4ED)",
              }}
            />
          </div>
        )}
      </div>

      {/* ── Paper / marble card area — starts at 42% (overlaps photo) ── */}
      <div
        style={{
          position: "absolute",
          top: "42%",
          left: 0,
          right: 0,
          bottom: 0,
          background:
            "linear-gradient(170deg, #FDFCF8 0%, #FAF7F0 45%, #F4EFE3 100%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "18px 24px 24px",
          gap: 0,
        }}
      >
        {/* Marble cloud texture */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: `
              radial-gradient(ellipse at 18% 28%, rgba(255,255,255,0.72) 0%, transparent 44%),
              radial-gradient(ellipse at 82% 72%, rgba(215,207,192,0.38) 0%, transparent 42%)
            `,
            pointerEvents: "none",
          }}
        />
        {/* Double gold border */}
        <div style={{ position:"absolute", inset:10, border:"0.75px solid rgba(180,148,55,0.28)", pointerEvents:"none" }} />
        <div style={{ position:"absolute", inset:14, border:"0.35px solid rgba(180,148,55,0.16)", pointerEvents:"none" }} />

        {/* Text stack */}
        <div
          style={{
            position: "relative",
            zIndex: 1,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            width: "100%",
            gap: 0,
          }}
        >
          {/* Tagline */}
          <p style={{ fontFamily:"var(--font-dm-sans,sans-serif)", fontSize:7.5, letterSpacing:"0.22em", color:"#8A7A60", textTransform:"uppercase", margin:"0 0 7px", textAlign:"center" }}>
            Together with their families
          </p>

          {/* Rule ✦ Rule */}
          <GoldRule />

          {/* Main script headline */}
          <h1 style={{ fontFamily:"var(--font-pinyon,cursive)", fontSize:36, fontWeight:400, color:"#1A1A1A", margin:"6px 0 2px", lineHeight:1.05, textAlign:"center", letterSpacing:"0.01em" }}>
            Our Wedding
          </h1>

          {/* Rule ◆ Rule */}
          <GoldRule small />

          {/* Names */}
          <p style={{ fontFamily:"var(--font-cormorant,serif)", fontSize:12, fontWeight:500, color:"#2A2A2A", letterSpacing:"0.10em", textTransform:"uppercase", margin:"6px 0 8px", textAlign:"center" }}>
            {coupleNames}
          </p>

          {/* Thin gold line */}
          <div style={{ width:"42%", height:"0.5px", background:"rgba(180,148,55,0.35)", marginBottom:8 }} />

          {/* Date */}
          <p style={{ fontFamily:"var(--font-cinzel,serif)", fontSize:8, letterSpacing:"0.16em", color:"#5A4A38", textTransform:"uppercase", margin:"0 0 3px", textAlign:"center" }}>
            {eventDate}
          </p>

          {/* Time */}
          <p style={{ fontFamily:"var(--font-cormorant,serif)", fontSize:10.5, color:"#6A5A48", fontStyle:"italic", margin:"0 0 3px", textAlign:"center" }}>
            {eventTime}
          </p>

          {/* Venue */}
          <p style={{ fontFamily:"var(--font-cinzel,serif)", fontSize:7.5, letterSpacing:"0.12em", color:"#8A7A60", textTransform:"uppercase", margin:0, textAlign:"center" }}>
            {venueName}
          </p>
        </div>
      </div>
    </div>
  );
}

function GoldRule({ small = false }: { small?: boolean }) {
  return (
    <div style={{ display:"flex", alignItems:"center", gap:7, width:"100%", margin: small ? "0 0 0" : "0 0 0" }}>
      <div style={{ flex:1, height:"0.5px", background:"linear-gradient(to right, transparent, #C4A050)" }} />
      <span style={{ color:"#C4A050", fontSize: small ? 7 : 9, lineHeight:1 }}>{small ? "◆" : "✦"}</span>
      <div style={{ flex:1, height:"0.5px", background:"linear-gradient(to left, transparent, #C4A050)" }} />
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   ANIMATED SCENE (everything inside the phone screen)
═══════════════════════════════════════════════════════════ */
function AnimatedScene({
  coupleNames,
  eventDate,
  eventTime,
  venueName,
  photoUrl,
  autoPlay,
}: {
  coupleNames: string;
  eventDate: string;
  eventTime: string;
  venueName: string;
  photoUrl?: string;
  autoPlay: boolean;
}) {
  const kraftCtrl = useAnimation();
  const blackCtrl = useAnimation();
  const sealCtrl  = useAnimation();
  const running   = useRef(false);

  const runAnimation = useCallback(async () => {
    if (running.current) return;
    running.current = true;

    // Snap to closed state
    kraftCtrl.set({ x: 0, y: 0, rotate: 0, opacity: 1 });
    blackCtrl.set({ x: 0, y: 0, rotate: 0, opacity: 1 });
    sealCtrl.set({ scale: 1, opacity: 1, y: 0 });

    await new Promise((r) => setTimeout(r, 280));

    // Seal fades first (slightly ahead of flaps)
    sealCtrl.start({
      scale: 0.72,
      opacity: 0,
      y: 36,
      transition: { duration: 0.60, ease: [0.4, 0, 0.2, 1], delay: 0.10 },
    });

    // Kraft flap — upper-left + slight CCW rotation
    kraftCtrl.start({
      x: -122,
      y: -92,
      rotate: -12,
      opacity: 0.10,
      transition: { duration: 1.55, ease: [0.22, 1, 0.36, 1], delay: 0.08 },
    });

    // Black flap — lower-right + slight CW rotation (tiny stagger)
    await blackCtrl.start({
      x: 132,
      y: 74,
      rotate: 10,
      opacity: 0.08,
      transition: { duration: 1.55, ease: [0.22, 1, 0.36, 1], delay: 0.18 },
    });

    running.current = false;
  }, [kraftCtrl, blackCtrl, sealCtrl]);

  // Auto-play on mount
  useEffect(() => {
    if (!autoPlay) return;
    const t = setTimeout(runAnimation, 500);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div
      style={{ position: "absolute", inset: 0, overflow: "hidden", cursor: "pointer" }}
      onClick={runAnimation}
    >
      {/* ── Z-10: Invitation card ── */}
      <div style={{ position: "absolute", inset: 0, zIndex: 10 }}>
        <InvitationCard
          coupleNames={coupleNames}
          eventDate={eventDate}
          eventTime={eventTime}
          venueName={venueName}
          photoUrl={photoUrl}
        />
      </div>

      {/* ── Z-20: Kraft paper flap (top-left diagonal) ── */}
      {/*
          Covers top-left and left side.
          clip-path cuts diagonally from top-right down toward center.
          Shape: top-left (0,0) → top-right (100%,0) → mid-center (58%,48%) → bottom-left (0,100%)
      */}
      <motion.div
        initial={{ x: 0, y: 0, rotate: 0, opacity: 1 }}
        animate={kraftCtrl}
        style={{
          position: "absolute",
          top:    "-5%",
          left:   "-10%",
          width:  "85%",
          height: "105%",
          zIndex: 20,
          transformOrigin: "center center",
          clipPath: "polygon(0% 0%, 100% 0%, 58% 48%, 0% 100%)",
          background: `
            linear-gradient(
              148deg,
              #CC9848 0%,
              #C29040 12%,
              #C89848 25%,
              #BA8B3C 38%,
              #C49248 52%,
              #BC8A40 65%,
              #B08038 80%,
              #A87A36 100%
            )
          `,
          boxShadow: "3px 3px 22px rgba(0,0,0,0.32), 1px 1px 8px rgba(0,0,0,0.22)",
          willChange: "transform",
        }}
      >
        {/* Linen grain */}
        <div
          style={{
            position: "absolute", inset: 0,
            backgroundImage: `
              repeating-linear-gradient(87deg, transparent, transparent 2px, rgba(255,255,255,0.022) 2px, rgba(255,255,255,0.022) 3px),
              repeating-linear-gradient(3deg, transparent, transparent 4px, rgba(0,0,0,0.038) 4px, rgba(0,0,0,0.038) 5px),
              repeating-linear-gradient(134deg, transparent, transparent 10px, rgba(0,0,0,0.012) 10px, rgba(0,0,0,0.012) 11px)
            `,
          }}
        />
        {/* Directional shading */}
        <div
          style={{
            position: "absolute", inset: 0,
            background:
              "linear-gradient(138deg, rgba(255,255,255,0.07) 0%, transparent 28%, rgba(0,0,0,0.06) 68%, rgba(0,0,0,0.13) 100%)",
          }}
        />
        {/* Diagonal edge shadow (where it meets the black flap) */}
        <div
          style={{
            position: "absolute",
            right: 0, top: 0,
            width: "28%", height: "60%",
            background:
              "linear-gradient(135deg, transparent 0%, rgba(0,0,0,0.10) 100%)",
          }}
        />
      </motion.div>

      {/* ── Z-30: Black flap (right → bottom-right diagonal) ── */}
      {/*
          Shape: top starts at 35% from left → covers right side and bottom-right.
          polygon(35%,0) → (100%,0) → (100%,100%) → (0%,70%)
      */}
      <motion.div
        initial={{ x: 0, y: 0, rotate: 0, opacity: 1 }}
        animate={blackCtrl}
        style={{
          position: "absolute",
          top:   "18%",
          right: "-8%",
          width:  "70%",
          height: "90%",
          zIndex: 30,
          transformOrigin: "center center",
          clipPath: "polygon(35% 0%, 100% 0%, 100% 100%, 0% 70%)",
          background: `
            linear-gradient(
              158deg,
              #111111 0%,
              #0C0C0C 22%,
              #161616 44%,
              #0A0A0A 62%,
              #141414 82%,
              #0D0D0D 100%
            )
          `,
          boxShadow: "-4px -4px 24px rgba(0,0,0,0.48), -1px -1px 10px rgba(0,0,0,0.32)",
          willChange: "transform",
        }}
      >
        {/* Subtle sheen on black paper */}
        <div
          style={{
            position: "absolute", inset: 0,
            background:
              "linear-gradient(138deg, rgba(255,255,255,0.038) 0%, transparent 38%, rgba(255,255,255,0.012) 72%, transparent 100%)",
          }}
        />
        {/* Diagonal edge highlight (fold line) */}
        <div
          style={{
            position: "absolute",
            top: 0, left: "35%",
            width: "65%", height: "1.5px",
            background:
              "linear-gradient(90deg, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0.04) 100%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: 0, left: 0,
            width: "1.5px", height: "70%",
            background:
              "linear-gradient(180deg, rgba(255,255,255,0.18) 0%, transparent 100%)",
          }}
        />
      </motion.div>

      {/* ── Z-40: Wax seal ── */}
      {/* Centered at ~54% x, 50% y — where the two flaps meet */}
      <div
        style={{
          position: "absolute",
          left: "54%",
          top: "50%",
          transform: "translate(-50%, -50%)",
          zIndex: 40,
          pointerEvents: "none",
        }}
      >
        <motion.div
          initial={{ scale: 1, opacity: 1, y: 0 }}
          animate={sealCtrl}
        >
          <WaxSeal size={92} />
        </motion.div>
      </div>

      {/* Subtle inner vignette */}
      <div
        style={{
          position: "absolute", inset: 0, zIndex: 5, pointerEvents: "none",
          background:
            "radial-gradient(ellipse at 50% 50%, transparent 38%, rgba(0,0,0,0.06) 100%)",
        }}
      />
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   iPHONE MOCKUP FRAME
═══════════════════════════════════════════════════════════ */
function IPhoneMockup({ children }: { children: React.ReactNode }) {
  return (
    <div
      style={{
        width: "min(340px, calc(100vw - 36px))",
        aspectRatio: "390 / 844",
        borderRadius: 52,
        background:
          "linear-gradient(175deg, #2E2E2E 0%, #1A1A1A 50%, #252525 100%)",
        boxShadow: [
          "0 0 0 1px rgba(255,255,255,0.10)",
          "0 0 0 2.5px rgba(0,0,0,0.85)",
          "0 40px 110px rgba(0,0,0,0.42)",
          "0 16px 44px rgba(0,0,0,0.32)",
          "inset 0 1px 1px rgba(255,255,255,0.09)",
        ].join(", "),
        padding: "14px 6px",
        position: "relative",
        flexShrink: 0,
      }}
    >
      {/* Silent switch */}
      <div style={{ position:"absolute", left:-3, top:"14%", width:3, height:22, background:"#1E1E1E", borderRadius:"2px 0 0 2px" }} />
      {/* Vol up */}
      <div style={{ position:"absolute", left:-3, top:"21%", width:3, height:42, background:"#1E1E1E", borderRadius:"2px 0 0 2px" }} />
      {/* Vol down */}
      <div style={{ position:"absolute", left:-3, top:"30%", width:3, height:42, background:"#1E1E1E", borderRadius:"2px 0 0 2px" }} />
      {/* Power */}
      <div style={{ position:"absolute", right:-3, top:"25%", width:3, height:70, background:"#1E1E1E", borderRadius:"0 2px 2px 0" }} />

      {/* Screen */}
      <div
        style={{
          width: "100%", height: "100%",
          borderRadius: 42,
          overflow: "hidden",
          background: "#000",
          position: "relative",
        }}
      >
        {/* Status bar */}
        <div
          style={{
            position: "absolute",
            top: 0, left: 0, right: 0, height: 44,
            background: "rgba(0,0,0,0.88)",
            zIndex: 50,
            display: "flex",
            alignItems: "flex-start",
            justifyContent: "space-between",
            padding: "12px 22px 0",
            borderRadius: "42px 42px 0 0",
          }}
        >
          <span style={{ color:"rgba(255,255,255,0.9)", fontSize:11, fontFamily:"var(--font-dm-sans,sans-serif)", fontWeight:600, lineHeight:1 }}>
            9:41
          </span>
          {/* Dynamic Island */}
          <div style={{ position:"absolute", left:"50%", top:8, transform:"translateX(-50%)", width:96, height:28, borderRadius:16, background:"#000", boxShadow:"0 0 0 1px rgba(255,255,255,0.06)" }} />
          {/* System icons */}
          <div style={{ display:"flex", gap:5, alignItems:"center" }}>
            <svg width={17} height={11} viewBox="0 0 17 11">
              {[0, 3.8, 7.6, 11.4].map((x, i) => (
                <rect key={i} x={x} y={10 - (i+1)*2.4} width={2.4} height={(i+1)*2.4} rx={0.5} fill={`rgba(255,255,255,${0.32+i*0.2})`} />
              ))}
            </svg>
            <svg width={18} height={12} viewBox="0 0 18 12">
              <rect x={0.5} y={1} width={13} height={10} rx={2.5} stroke="rgba(255,255,255,0.58)" strokeWidth={1} fill="none" />
              <rect x={2} y={2.5} width={7.5} height={7} rx={1.2} fill="rgba(255,255,255,0.76)" />
              <rect x={14} y={4} width={2.5} height={4} rx={1} fill="rgba(255,255,255,0.38)" />
            </svg>
          </div>
        </div>

        {/* Content area */}
        <div style={{ position:"absolute", top:44, left:0, right:0, bottom:0 }}>
          {children}
        </div>

        {/* Home indicator */}
        <div style={{ position:"absolute", bottom:8, left:"50%", transform:"translateX(-50%)", width:100, height:4, borderRadius:2, background:"rgba(255,255,255,0.26)", zIndex:50 }} />
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   MAIN PAGE COMPONENT
═══════════════════════════════════════════════════════════ */
export default function WeddingEnvelopeReveal({
  coupleNames  = "Sophia & William",
  eventDate    = "Saturday, 14th February 2025",
  eventTime    = "4:00 in the afternoon",
  venueName    = "The Grand Garden",
  photoUrl,
  autoPlay     = true,
}: {
  coupleNames?: string;
  eventDate?:   string;
  eventTime?:   string;
  venueName?:   string;
  photoUrl?:    string;
  autoPlay?:    boolean;
}) {
  const [replayKey, setReplayKey] = useState(0);

  return (
    <div
      style={{
        minHeight: "100svh",
        width: "100%",
        background:
          "radial-gradient(ellipse 110% 80% at 50% 58%, #F8EDD5 0%, #EEE0C0 42%, #E4D4A8 100%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 18,
        position: "relative",
        overflow: "hidden",
        padding: "36px 20px 44px",
        fontFamily: "var(--font-dm-sans, sans-serif)",
      }}
    >
      {/* ── Pampas grass ─────────────────────────────────── */}
      <div aria-hidden style={{ position:"absolute", bottom:-24, left:-36, width:200, height:340, opacity:0.58, pointerEvents:"none" }}>
        <PampasCluster />
      </div>
      <div aria-hidden style={{ position:"absolute", bottom:-20, left:80, width:140, height:280, opacity:0.30, pointerEvents:"none", transform:"rotate(-4deg)" }}>
        <PampasCluster />
      </div>
      <div aria-hidden style={{ position:"absolute", bottom:-24, right:-36, width:190, height:330, opacity:0.52, pointerEvents:"none" }}>
        <PampasCluster flip />
      </div>
      <div aria-hidden style={{ position:"absolute", bottom:-20, right:72, width:130, height:265, opacity:0.26, pointerEvents:"none", transform:"rotate(5deg)" }}>
        <PampasCluster flip />
      </div>
      {/* top corner wisps */}
      <div aria-hidden style={{ position:"absolute", top:0, left:8, width:70, height:130, opacity:0.16, pointerEvents:"none", transform:"rotate(165deg)" }}>
        <PampasCluster />
      </div>
      <div aria-hidden style={{ position:"absolute", top:0, right:8, width:65, height:120, opacity:0.14, pointerEvents:"none", transform:"rotate(-165deg)" }}>
        <PampasCluster />
      </div>

      {/* ── Scattered gold dots ──────────────────────────── */}
      {[
        { top:"11%", left:"7%",   s:3,   o:0.22 },
        { top:"18%", right:"9%",  s:2.5, o:0.18 },
        { top:"72%", left:"5%",   s:2,   o:0.18 },
        { top:"78%", right:"7%",  s:3,   o:0.20 },
        { top:"38%", left:"4%",   s:2,   o:0.14 },
        { top:"55%", right:"5%",  s:2,   o:0.16 },
        { top:"25%", left:"14%",  s:1.5, o:0.12 },
        { top:"62%", right:"14%", s:1.5, o:0.12 },
      ].map((d, i) => (
        <div key={i} aria-hidden style={{
          position:"absolute",
          width: d.s, height: d.s,
          borderRadius:"50%",
          background:"#C4A040",
          opacity: d.o,
          top: d.top,
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          left: (d as any).left,
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          right: (d as any).right,
          pointerEvents:"none",
        }} />
      ))}

      {/* ── Pause icon decoration (top-right) ───────────── */}
      <div aria-hidden style={{
        position:"absolute", top:20, right:20,
        width:36, height:36, borderRadius:"50%",
        border:"1.5px solid rgba(139,115,70,0.32)",
        display:"flex", alignItems:"center", justifyContent:"center",
        gap:4, opacity:0.45, pointerEvents:"none",
      }}>
        <div style={{ width:3, height:13, background:"#8B7350", borderRadius:1.5 }} />
        <div style={{ width:3, height:13, background:"#8B7350", borderRadius:1.5 }} />
      </div>

      {/* ── Header text ──────────────────────────────────── */}
      <div style={{ textAlign:"center", position:"relative", zIndex:10 }}>
        <p style={{ fontFamily:"var(--font-cinzel,serif)", fontSize:9, letterSpacing:"0.32em", color:"#8A7252", textTransform:"uppercase", margin:0, opacity:0.82 }}>
          You&apos;re Invited
        </p>
        <p style={{ fontFamily:"var(--font-pinyon,cursive)", fontSize:32, color:"#3A2812", margin:"3px 0 0", lineHeight:1 }}>
          {coupleNames}
        </p>
      </div>

      {/* ── iPhone ───────────────────────────────────────── */}
      <div
        style={{ position:"relative", zIndex:10 }}
        onClick={() => setReplayKey(k => k + 1)}
        title="Tap to replay"
      >
        <IPhoneMockup>
          <AnimatedScene
            key={replayKey}
            coupleNames={coupleNames}
            eventDate={eventDate}
            eventTime={eventTime}
            venueName={venueName}
            photoUrl={photoUrl}
            autoPlay={autoPlay}
          />
        </IPhoneMockup>
      </div>

      {/* ── Replay hint ──────────────────────────────────── */}
      <motion.div
        key={`hint-${replayKey}`}
        initial={{ opacity: 0, y: 5 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2.9, duration: 0.55 }}
        style={{
          position:"relative", zIndex:10,
          display:"flex", alignItems:"center", gap:7,
          cursor:"pointer",
        }}
        onClick={() => setReplayKey(k => k + 1)}
      >
        <svg width={14} height={14} viewBox="0 0 14 14" fill="none">
          <path d="M12.5 7 A5.5 5.5 0 1 1 10.2 2.2" stroke="#8A7252" strokeWidth={1.35} strokeLinecap="round" />
          <path d="M9.6 0.4 L11.6 3 L7.4 3.2 Z" fill="#8A7252" />
        </svg>
        <span style={{ fontFamily:"var(--font-cinzel,serif)", fontSize:9, letterSpacing:"0.24em", color:"#8A7252", textTransform:"uppercase" }}>
          Tap to replay
        </span>
      </motion.div>
    </div>
  );
}
