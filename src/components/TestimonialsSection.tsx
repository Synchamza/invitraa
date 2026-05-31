const testimonials = [
  {
    quote:
      "Our guests were absolutely blown away. Several of them said it was the most beautiful wedding invitation they'd ever received — digital or paper.",
    name: "Charlotte & James",
    event: "Wedding · London, UK",
    initials: "CJ",
  },
  {
    quote:
      "The RSVP dashboard alone was worth it. I could see exactly who had opened the invite and who hadn't responded yet. No more awkward follow-up calls!",
    name: "Priya Sharma",
    event: "Birthday party · Toronto",
    initials: "PS",
  },
  {
    quote:
      "I used the AI writer to get the wording just right for a formal anniversary dinner. It gave me three beautiful options in seconds. Absolutely loved it.",
    name: "Marie-Claire D.",
    event: "Anniversary · Paris",
    initials: "MD",
  },
];

export default function TestimonialsSection() {
  return (
    <section className="bg-wine py-24 lg:py-32 relative overflow-hidden">
      {/* Decorative */}
      <div
        aria-hidden
        className="absolute top-0 right-0 w-64 h-64 rounded-full opacity-10"
        style={{ background: "radial-gradient(circle, #EDBEBA, transparent)" }}
      />
      <div
        aria-hidden
        className="absolute bottom-0 left-0 w-64 h-64 rounded-full opacity-10"
        style={{ background: "radial-gradient(circle, #EDBEBA, transparent)" }}
      />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <p
            className="text-rose text-2xl mb-2"
            style={{ fontFamily: "var(--font-pinyon)" }}
          >
            Loved by hosts worldwide
          </p>
          <h2
            className="text-blush text-4xl sm:text-5xl font-light"
            style={{ fontFamily: "var(--font-cormorant)" }}
          >
            What our hosts say
          </h2>
          <div className="mt-4 w-16 h-px bg-rose-rule/50 mx-auto" />
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="bg-white/8 border border-blush/10 rounded-2xl p-7 flex flex-col"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-blush text-sm">
                    ★
                  </span>
                ))}
              </div>

              {/* Quote */}
              <blockquote
                className="text-blush/80 text-lg leading-relaxed flex-1 mb-6 italic"
                style={{ fontFamily: "var(--font-cormorant)" }}
              >
                &ldquo;{t.quote}&rdquo;
              </blockquote>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-blush/20 flex items-center justify-center flex-shrink-0">
                  <span
                    className="text-blush text-xs font-semibold"
                    style={{ fontFamily: "var(--font-cinzel)" }}
                  >
                    {t.initials}
                  </span>
                </div>
                <div>
                  <div
                    className="text-blush text-sm font-medium"
                    style={{ fontFamily: "var(--font-cormorant)" }}
                  >
                    {t.name}
                  </div>
                  <div className="font-body text-blush/50 text-xs">{t.event}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
