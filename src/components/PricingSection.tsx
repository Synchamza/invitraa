import Link from "next/link";
import { Check } from "lucide-react";

const plans = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    tagline: "Try it, love it.",
    features: [
      "1 invitation",
      "5 basic themes",
      "Up to 50 guests",
      "RSVP tracking",
      "Shareable link",
    ],
    cta: "Start for free",
    href: "/signup",
    highlight: false,
  },
  {
    name: "Standard",
    price: "$12",
    period: "per event",
    tagline: "For your special occasion.",
    features: [
      "1 invitation",
      "All 120+ themes",
      "Unlimited guests",
      "Custom music",
      "Venue map",
      "Guest groups",
      "Analytics dashboard",
      "Email reminders",
    ],
    cta: "Get started",
    href: "/signup?plan=standard",
    highlight: true,
  },
  {
    name: "Premium",
    price: "$29",
    period: "per event",
    tagline: "For unforgettable events.",
    features: [
      "Everything in Standard",
      "AI invitation writer",
      "Password protection",
      "WhatsApp blast",
      "Seating chart tool",
      "Meal preference tracking",
      "Save the date emails",
      "Priority support",
    ],
    cta: "Go premium",
    href: "/signup?plan=premium",
    highlight: false,
  },
];

export default function PricingSection() {
  return (
    <section id="pricing" className="bg-paper py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <p
            className="text-wine text-2xl mb-2"
            style={{ fontFamily: "var(--font-pinyon)" }}
          >
            Transparent pricing
          </p>
          <h2
            className="text-ink text-4xl sm:text-5xl font-light"
            style={{ fontFamily: "var(--font-cormorant)" }}
          >
            Pay once, celebrate forever
          </h2>
          <div className="mt-4 w-16 h-px bg-rose-rule mx-auto" />
          <p className="font-body text-smoke text-sm mt-4">
            No subscriptions. No surprises. One event, one price.
          </p>
        </div>

        {/* Plans */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative rounded-3xl flex flex-col p-8 ${
                plan.highlight
                  ? "bg-wine text-blush shadow-2xl scale-[1.02]"
                  : "bg-white border border-rose/20 text-ink"
              }`}
            >
              {plan.highlight && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span
                    className="bg-blush text-ink text-xs font-semibold px-4 py-1 rounded-full"
                    style={{ fontFamily: "var(--font-cinzel)" }}
                  >
                    Most popular
                  </span>
                </div>
              )}

              {/* Plan header */}
              <div className="mb-6">
                <div
                  className={`text-sm font-semibold tracking-widest uppercase mb-1 ${
                    plan.highlight ? "text-blush/60" : "text-wine"
                  }`}
                  style={{ fontFamily: "var(--font-cinzel)", fontSize: "11px" }}
                >
                  {plan.name}
                </div>
                <div className="flex items-end gap-1 mb-1">
                  <span
                    className={`text-5xl font-light ${
                      plan.highlight ? "text-blush" : "text-ink"
                    }`}
                    style={{ fontFamily: "var(--font-cormorant)" }}
                  >
                    {plan.price}
                  </span>
                  <span
                    className={`font-body text-sm mb-2 ${
                      plan.highlight ? "text-blush/60" : "text-smoke"
                    }`}
                  >
                    /{plan.period}
                  </span>
                </div>
                <p
                  className={`font-body text-sm italic ${
                    plan.highlight ? "text-blush/70" : "text-smoke"
                  }`}
                  style={{ fontFamily: "var(--font-cormorant)" }}
                >
                  {plan.tagline}
                </p>
              </div>

              {/* Divider */}
              <div
                className={`h-px mb-6 ${
                  plan.highlight ? "bg-blush/20" : "bg-rose/20"
                }`}
              />

              {/* Features */}
              <ul className="space-y-3 flex-1 mb-8">
                {plan.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5">
                    <Check
                      size={14}
                      className={`mt-0.5 flex-shrink-0 ${
                        plan.highlight ? "text-blush" : "text-wine"
                      }`}
                    />
                    <span
                      className={`font-body text-sm ${
                        plan.highlight ? "text-blush/80" : "text-smoke"
                      }`}
                    >
                      {feat}
                    </span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <Link
                href={plan.href}
                className={`font-body text-sm font-semibold text-center py-3 rounded-full transition-all ${
                  plan.highlight
                    ? "bg-blush text-ink hover:bg-rose"
                    : "bg-wine text-blush hover:bg-wine-light"
                }`}
              >
                {plan.cta}
              </Link>
            </div>
          ))}
        </div>

        <p className="font-body text-center text-smoke/60 text-xs mt-8">
          All plans include a free preview before purchasing. No credit card
          required to start.
        </p>
      </div>
    </section>
  );
}
