import Image from "next/image";
import Link from "next/link";

const footerLinks = {
  Product: [
    { label: "Themes", href: "/themes" },
    { label: "How it works", href: "#how-it-works" },
    { label: "Pricing", href: "#pricing" },
    { label: "Features", href: "#features" },
  ],
  Company: [
    { label: "About", href: "/about" },
    { label: "Blog", href: "/blog" },
    { label: "Careers", href: "/careers" },
    { label: "Contact", href: "/contact" },
  ],
  Support: [
    { label: "Help centre", href: "/help" },
    { label: "FAQ", href: "/faq" },
    { label: "Privacy policy", href: "/privacy" },
    { label: "Terms of service", href: "/terms" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-ink text-blush">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-12">
          {/* Brand column */}
          <div className="lg:col-span-2">
            <Image
              src="/logo-trans.png"
              alt="Invitraa"
              width={200}
              height={60}
              className="h-16 w-auto mb-4 brightness-0 invert opacity-90"
            />
            <p
              className="text-rose/80 text-lg italic mb-4"
              style={{ fontFamily: "var(--font-cormorant)" }}
            >
              Invitations · Reimagined
            </p>
            <p className="font-body text-blush/50 text-sm leading-relaxed max-w-xs">
              Beautiful digital invitations for weddings, birthdays, and every
              occasion that deserves to be remembered.
            </p>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([group, links]) => (
            <div key={group}>
              <h4
                className="text-blush/40 text-xs uppercase tracking-widest mb-4"
                style={{ fontFamily: "var(--font-cinzel)" }}
              >
                {group}
              </h4>
              <ul className="space-y-2.5">
                {links.map((l) => (
                  <li key={l.label}>
                    <Link
                      href={l.href}
                      className="font-body text-sm text-blush/60 hover:text-blush transition-colors"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-blush/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-body text-blush/30 text-xs">
            © {new Date().getFullYear()} Invitraa. All rights reserved.
          </p>
          <p
            className="text-blush/20 text-sm italic"
            style={{ fontFamily: "var(--font-cormorant)" }}
          >
            Like a beloved host —
          </p>
        </div>
      </div>
    </footer>
  );
}
