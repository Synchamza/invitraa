import {
  Sparkles,
  Users,
  BarChart3,
  Music,
  MapPin,
  Lock,
  CalendarCheck,
  MessageCircle,
} from "lucide-react";

const features = [
  {
    icon: Sparkles,
    title: "AI Invitation Writer",
    description:
      "Describe your event and let AI craft the perfect wording — formal, playful, or poetic. In any language.",
  },
  {
    icon: Users,
    title: "Guest Management",
    description:
      "Import your guest list, create groups (bride side, groom side, VIP), and send personalised links to each.",
  },
  {
    icon: BarChart3,
    title: "Live RSVP Dashboard",
    description:
      "Track opens, acceptances, declines, and meal preferences in real time. Export to CSV anytime.",
  },
  {
    icon: Music,
    title: "Custom Music",
    description:
      "Upload your first-dance song or a favourite melody and it plays softly as guests open your invite.",
  },
  {
    icon: MapPin,
    title: "Interactive Venue Map",
    description:
      "Embed a live map, add directions, and include travel tips so no one gets lost on the big day.",
  },
  {
    icon: Lock,
    title: "Password Protection",
    description:
      "Keep private events private. Lock your invite page so only invited guests can view it.",
  },
  {
    icon: CalendarCheck,
    title: "Save the Date & Reminders",
    description:
      "Automatically send a save-the-date, then follow up with reminders as your event approaches.",
  },
  {
    icon: MessageCircle,
    title: "WhatsApp & Email Share",
    description:
      "Blast your invite to all guests via WhatsApp or email in one click — no manual copy-pasting.",
  },
];

export default function FeaturesSection() {
  return (
    <section id="features" className="bg-paper py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <p
            className="text-wine text-2xl mb-2"
            style={{ fontFamily: "var(--font-pinyon)" }}
          >
            Everything you need
          </p>
          <h2
            className="text-ink text-4xl sm:text-5xl font-light"
            style={{ fontFamily: "var(--font-cormorant)" }}
          >
            Built for the perfect event
          </h2>
          <div className="mt-4 w-16 h-px bg-rose-rule mx-auto" />
        </div>

        {/* Features grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f) => {
            const Icon = f.icon;
            return (
              <div
                key={f.title}
                className="group bg-white border border-rose/20 rounded-2xl p-6 hover:border-wine/30 hover:shadow-lg transition-all duration-300"
              >
                <div className="w-10 h-10 rounded-xl bg-wine/8 flex items-center justify-center mb-4 group-hover:bg-wine/15 transition-colors">
                  <Icon size={18} className="text-wine" />
                </div>
                <h3
                  className="text-ink text-xl font-medium mb-2"
                  style={{ fontFamily: "var(--font-cormorant)" }}
                >
                  {f.title}
                </h3>
                <p className="font-body text-smoke text-sm leading-relaxed">
                  {f.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
