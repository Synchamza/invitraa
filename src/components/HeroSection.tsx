import Link from "next/link";
import { ArrowRight, Star } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-ink">
      {/* Background texture / decorative elements */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 80% 60% at 50% -10%, #D89B98 0%, transparent 70%)",
        }}
      />
      <div
        aria-hidden
        className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full opacity-5"
        style={{ background: "radial-gradient(circle, #EDBEBA, transparent)" }}
      />
      <div
        aria-hidden
        className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full opacity-5"
        style={{ background: "radial-gradient(circle, #700C34, transparent)" }}
      />

      {/* Decorative rule lines */}
      <div
        aria-hidden
        className="absolute left-8 top-1/2 -translate-y-1/2 w-px h-48 bg-rose-rule/20 hidden lg:block"
      />
      <div
        aria-hidden
        className="absolute right-8 top-1/2 -translate-y-1/2 w-px h-48 bg-rose-rule/20 hidden lg:block"
      />

      <div className="relative max-w-5xl mx-auto px-6 lg:px-8 pt-28 pb-20 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-wine/30 border border-rose-rule/30 rounded-full px-4 py-1.5 mb-8">
          <Star size={12} className="text-blush fill-blush" />
          <span className="font-body text-xs font-medium text-blush tracking-widest uppercase">
            Trusted by 50,000+ event hosts
          </span>
          <Star size={12} className="text-blush fill-blush" />
        </div>

        {/* Headline */}
        <h1 className="font-display font-light text-blush leading-[1.05] mb-4">
          <span className="block text-5xl sm:text-7xl lg:text-8xl italic">
            Beautiful invitations
          </span>
          <span
            className="block text-4xl sm:text-6xl lg:text-7xl mt-2"
            style={{ fontFamily: "var(--font-cinzel)" }}
          >
            for every occasion
          </span>
        </h1>

        {/* Script accent */}
        <p
          className="text-rose text-3xl sm:text-4xl mt-3 mb-6"
          style={{ fontFamily: "var(--font-pinyon)" }}
        >
          Invitations · Reimagined
        </p>

        {/* Sub-copy */}
        <p className="font-body text-blush/70 text-lg sm:text-xl max-w-2xl mx-auto leading-relaxed mb-10">
          Create stunning animated invitation pages in minutes. Share a link,
          collect RSVPs, and manage your guests — all in one elegant platform.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <Link
            href="/signup"
            className="group inline-flex items-center gap-2 bg-blush text-ink font-body font-semibold text-sm px-8 py-3.5 rounded-full hover:bg-rose transition-colors"
          >
            Create your invitation
            <ArrowRight
              size={16}
              className="group-hover:translate-x-0.5 transition-transform"
            />
          </Link>
          <Link
            href="#themes"
            className="inline-flex items-center gap-2 border border-rose-rule/40 text-blush font-body font-medium text-sm px-8 py-3.5 rounded-full hover:border-rose-rule/70 hover:bg-white/5 transition-all"
          >
            Browse themes
          </Link>
        </div>

        {/* Social proof / stats */}
        <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-12">
          {[
            { num: "50k+", label: "Invitations sent" },
            { num: "120+", label: "Animated themes" },
            { num: "98%", label: "Guest open rate" },
            { num: "4.9★", label: "Average rating" },
          ].map((s) => (
            <div key={s.label} className="text-center">
              <div className="font-brand text-blush text-2xl sm:text-3xl font-semibold tracking-wide">
                {s.num}
              </div>
              <div className="font-body text-rose/70 text-xs uppercase tracking-widest mt-0.5">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom fade */}
      <div
        aria-hidden
        className="absolute bottom-0 inset-x-0 h-24 bg-gradient-to-t from-paper to-transparent pointer-events-none"
      />
    </section>
  );
}
