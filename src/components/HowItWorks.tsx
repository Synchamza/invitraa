const steps = [
  {
    number: "01",
    title: "Pick your theme",
    description:
      "Browse 120+ animated themes for weddings, birthdays, anniversaries, and more. Every design is crafted to impress.",
    icon: "✦",
  },
  {
    number: "02",
    title: "Personalise every detail",
    description:
      "Add your names, photos, venue map, music, and custom blocks with our intuitive drag-and-drop builder.",
    icon: "✦",
  },
  {
    number: "03",
    title: "Share & track RSVPs",
    description:
      "Send your invite link via WhatsApp, email, or social media. Watch RSVPs roll in on your live dashboard.",
    icon: "✦",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-paper py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <p
            className="text-wine text-2xl mb-2"
            style={{ fontFamily: "var(--font-pinyon)" }}
          >
            Simple by design
          </p>
          <h2
            className="text-ink text-4xl sm:text-5xl font-light"
            style={{ fontFamily: "var(--font-cormorant)" }}
          >
            Ready in three steps
          </h2>
          <div className="mt-4 w-16 h-px bg-rose-rule mx-auto" />
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16 relative">
          {/* Connector line (desktop) */}
          <div
            aria-hidden
            className="hidden md:block absolute top-8 left-[calc(16.67%+1rem)] right-[calc(16.67%+1rem)] h-px bg-rose/30"
          />

          {steps.map((step) => (
            <div key={step.number} className="relative flex flex-col items-center text-center">
              {/* Number circle */}
              <div className="relative mb-6">
                <div className="w-16 h-16 rounded-full bg-wine flex items-center justify-center shadow-lg">
                  <span
                    className="text-blush text-xl font-semibold"
                    style={{ fontFamily: "var(--font-cinzel)" }}
                  >
                    {step.number}
                  </span>
                </div>
              </div>

              <h3
                className="text-ink text-2xl font-medium mb-3"
                style={{ fontFamily: "var(--font-cormorant)" }}
              >
                {step.title}
              </h3>
              <p className="font-body text-smoke text-sm leading-relaxed max-w-xs">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
