import Link from "next/link";
import { ArrowRight } from "lucide-react";

const themes = [
  {
    name: "Ivory Garden",
    occasion: "Wedding",
    bg: "bg-gradient-to-br from-[#FBF7EE] to-[#F5EDE0]",
    accent: "#700C34",
    accentLight: "#D89B98",
    preview: "Together with their families",
    names: "Sophie & William",
    date: "14 June 2026",
    dark: false,
  },
  {
    name: "Midnight Luxe",
    occasion: "Wedding",
    bg: "bg-gradient-to-br from-[#1C1218] to-[#3A1820]",
    accent: "#EDBEBA",
    accentLight: "#9B5862",
    preview: "The honour of your presence",
    names: "Amara & Daniel",
    date: "22 August 2026",
    dark: true,
  },
  {
    name: "Rose & Gold",
    occasion: "Birthday",
    bg: "bg-gradient-to-br from-[#FFF0EB] to-[#FFE5DE]",
    accent: "#9B5862",
    accentLight: "#D89B98",
    preview: "Please join us to celebrate",
    names: "Emma's 30th",
    date: "5 September 2026",
    dark: false,
  },
  {
    name: "Deep Wine",
    occasion: "Anniversary",
    bg: "bg-gradient-to-br from-[#700C34] to-[#4A0820]",
    accent: "#EDBEBA",
    accentLight: "#D89B98",
    preview: "You are cordially invited",
    names: "James & Clara",
    date: "10 October 2026",
    dark: true,
  },
  {
    name: "Blush Petal",
    occasion: "Baby Shower",
    bg: "bg-gradient-to-br from-[#FDEEF0] to-[#F9DEDE]",
    accent: "#B5757A",
    accentLight: "#D89B98",
    preview: "A little one is on the way",
    names: "Baby Rivera",
    date: "18 July 2026",
    dark: false,
  },
  {
    name: "Sage & Linen",
    occasion: "Wedding",
    bg: "bg-gradient-to-br from-[#F0EDE6] to-[#E4DDD1]",
    accent: "#4A4036",
    accentLight: "#8A8478",
    preview: "Together with their families",
    names: "Lily & Noah",
    date: "3 May 2026",
    dark: false,
  },
];

export default function ThemesPreview() {
  return (
    <section id="themes" className="bg-ink py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <p
            className="text-rose text-2xl mb-2"
            style={{ fontFamily: "var(--font-pinyon)" }}
          >
            120+ designs
          </p>
          <h2
            className="text-blush text-4xl sm:text-5xl font-light"
            style={{ fontFamily: "var(--font-cormorant)" }}
          >
            A theme for every story
          </h2>
          <div className="mt-4 w-16 h-px bg-rose-rule/50 mx-auto" />
          <p className="font-body text-rose/70 text-sm mt-4 max-w-md mx-auto">
            Each theme features a bespoke animated envelope opening, custom
            typography, and a fully personalised layout.
          </p>
        </div>

        {/* Theme grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 lg:gap-6 mb-10">
          {themes.map((theme) => (
            <div
              key={theme.name}
              className="group relative rounded-2xl overflow-hidden aspect-[3/4] cursor-pointer shadow-md hover:shadow-xl transition-shadow duration-300"
            >
              {/* Card bg */}
              <div className={`absolute inset-0 ${theme.bg}`} />

              {/* Mini invitation preview */}
              <div className="relative h-full flex flex-col items-center justify-center p-5 text-center">

                {/* Decorative top ornament */}
                <div className="mb-3 opacity-50">
                  <svg width="40" height="20" viewBox="0 0 40 20" fill="none">
                    <line x1="0" y1="10" x2="14" y2="10" stroke={theme.accent} strokeWidth="0.8" />
                    <circle cx="20" cy="10" r="3" fill="none" stroke={theme.accent} strokeWidth="0.8" />
                    <circle cx="20" cy="10" r="1" fill={theme.accent} />
                    <line x1="26" y1="10" x2="40" y2="10" stroke={theme.accent} strokeWidth="0.8" />
                  </svg>
                </div>

                {/* Occasion badge */}
                <div
                  className="text-[9px] font-semibold tracking-[0.2em] uppercase mb-2"
                  style={{ fontFamily: "var(--font-cinzel)", color: theme.accentLight }}
                >
                  {theme.occasion}
                </div>

                {/* Invite copy line */}
                <div
                  className="text-[11px] italic mb-2 opacity-70 leading-snug"
                  style={{
                    fontFamily: "var(--font-cormorant)",
                    color: theme.dark ? "#EDBEBA" : "#3A1820",
                  }}
                >
                  {theme.preview}
                </div>

                {/* Thin divider */}
                <div
                  className="w-8 h-px my-2 opacity-40"
                  style={{ background: theme.accent }}
                />

                {/* Names — the hero element */}
                <div
                  className="leading-tight mb-1"
                  style={{
                    fontFamily: "var(--font-cormorant)",
                    color: theme.dark ? "#EDBEBA" : "#3A1820",
                    fontSize: "clamp(14px, 2.5vw, 20px)",
                    fontWeight: 400,
                  }}
                >
                  {theme.names}
                </div>

                {/* Date */}
                <div
                  className="text-[10px] tracking-widest uppercase mt-1 opacity-60"
                  style={{
                    fontFamily: "var(--font-cinzel)",
                    color: theme.accent,
                  }}
                >
                  {theme.date}
                </div>

                {/* Bottom ornament */}
                <div className="mt-3 opacity-40">
                  <svg width="24" height="14" viewBox="0 0 24 14" fill="none">
                    <path d="M12 1 L20 7 L12 13 L4 7 Z" fill="none" stroke={theme.accent} strokeWidth="0.8" />
                    <circle cx="12" cy="7" r="2" fill={theme.accent} opacity="0.6" />
                  </svg>
                </div>

                {/* Theme name label at bottom */}
                <div
                  className="absolute bottom-3 left-0 right-0 text-center text-[9px] tracking-widest uppercase opacity-50"
                  style={{ fontFamily: "var(--font-cinzel)", color: theme.accent }}
                >
                  {theme.name}
                </div>
              </div>

              {/* Hover overlay */}
              <div className="absolute inset-0 bg-ink/0 group-hover:bg-ink/65 transition-all duration-300 flex items-center justify-center rounded-2xl">
                <span
                  className="font-body text-blush text-xs font-semibold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity duration-300 border border-blush/40 px-4 py-2 rounded-full"
                >
                  Preview theme
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <Link
            href="/themes"
            className="group inline-flex items-center gap-2 border border-rose-rule/40 text-blush font-body font-medium text-sm px-8 py-3 rounded-full hover:bg-white/5 hover:border-rose-rule/70 transition-all"
          >
            Browse all 120+ themes
            <ArrowRight
              size={15}
              className="group-hover:translate-x-0.5 transition-transform"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
