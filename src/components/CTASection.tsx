import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function CTASection() {
  return (
    <section className="bg-paper py-24 lg:py-32">
      <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
        {/* Decorative rule */}
        <div className="flex items-center justify-center gap-4 mb-10">
          <div className="h-px w-16 bg-rose-rule" />
          <span
            className="text-wine text-2xl"
            style={{ fontFamily: "var(--font-pinyon)" }}
          >
            ✦
          </span>
          <div className="h-px w-16 bg-rose-rule" />
        </div>

        <p
          className="text-rose-deep text-3xl sm:text-4xl mb-3"
          style={{ fontFamily: "var(--font-pinyon)" }}
        >
          Your story deserves a beautiful beginning
        </p>

        <h2
          className="text-ink text-4xl sm:text-6xl lg:text-7xl font-light leading-tight mb-6"
          style={{ fontFamily: "var(--font-cormorant)" }}
        >
          Create your invitation{" "}
          <span className="italic text-wine">today.</span>
        </h2>

        <p className="font-body text-smoke text-base sm:text-lg max-w-xl mx-auto leading-relaxed mb-10">
          Join thousands of hosts who have made their celebrations unforgettable
          with Invitraa. Start for free — no credit card needed.
        </p>

        <Link
          href="/signup"
          className="group inline-flex items-center gap-2 bg-wine text-blush font-body font-semibold text-sm px-10 py-4 rounded-full hover:bg-wine-light transition-colors shadow-lg"
        >
          Start creating for free
          <ArrowRight
            size={16}
            className="group-hover:translate-x-0.5 transition-transform"
          />
        </Link>

        {/* Decorative rule bottom */}
        <div className="flex items-center justify-center gap-4 mt-10">
          <div className="h-px w-16 bg-rose-rule" />
          <span
            className="text-wine text-2xl"
            style={{ fontFamily: "var(--font-pinyon)" }}
          >
            ✦
          </span>
          <div className="h-px w-16 bg-rose-rule" />
        </div>
      </div>
    </section>
  );
}
