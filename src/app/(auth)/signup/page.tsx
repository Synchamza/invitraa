import SignupForm from "./SignupForm";
import Link from "next/link";
import Image from "next/image";

export const metadata = {
  title: "Create account — Invitraa",
};

export default function SignupPage() {
  return (
    <div className="min-h-screen flex">

      {/* ── Left panel ── */}
      <div className="hidden lg:flex lg:w-1/2 relative bg-ink flex-col justify-between p-12 overflow-hidden">
        <div
          aria-hidden
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "radial-gradient(ellipse 80% 70% at 70% 50%, #700C34 0%, transparent 70%)",
          }}
        />
        <div aria-hidden className="absolute bottom-0 left-0 opacity-10">
          <svg width="300" height="300" viewBox="0 0 300 300" fill="none">
            <circle cx="0" cy="300" r="200" stroke="#EDBEBA" strokeWidth="0.5" />
            <circle cx="0" cy="300" r="150" stroke="#EDBEBA" strokeWidth="0.5" />
            <circle cx="0" cy="300" r="100" stroke="#EDBEBA" strokeWidth="0.5" />
          </svg>
        </div>

        <div className="relative">
          <Link href="/">
            <Image
              src="/logo-trans.png"
              alt="Invitraa"
              width={160}
              height={48}
              className="h-12 w-auto brightness-0 invert"
            />
          </Link>
        </div>

        <div className="relative">
          <p
            className="text-blush/30 text-4xl leading-snug"
            style={{ fontFamily: "var(--font-cormorant)" }}
          >
            Every great event begins
          </p>
          <p
            className="text-blush text-5xl italic leading-snug mt-1"
            style={{ fontFamily: "var(--font-cormorant)" }}
          >
            with an invitation.
          </p>

          <div className="mt-10 space-y-4">
            {[
              "120+ animated themes",
              "Live RSVP tracking",
              "AI invitation writer",
              "Unlimited guest management",
            ].map((feat) => (
              <div key={feat} className="flex items-center gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-rose-rule flex-shrink-0" />
                <span className="font-body text-blush/60 text-sm">{feat}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="relative">
          <p
            className="text-blush/40 text-lg italic"
            style={{ fontFamily: "var(--font-cormorant)" }}
          >
            Invitations · Reimagined
          </p>
        </div>
      </div>

      {/* ── Right panel — form ── */}
      <div className="w-full lg:w-1/2 flex items-center justify-center px-6 py-12 bg-paper">
        <div className="w-full max-w-md">

          {/* Mobile logo */}
          <div className="lg:hidden mb-8 text-center">
            <Link href="/">
              <Image src="/logo-trans.png" alt="Invitraa" width={140} height={42} className="h-11 w-auto mx-auto" />
            </Link>
          </div>

          <div className="mb-8">
            <h1
              className="text-ink text-4xl font-light mb-1"
              style={{ fontFamily: "var(--font-cormorant)" }}
            >
              Create your account
            </h1>
            <p className="font-body text-smoke text-sm">
              Free to start. No credit card required.
            </p>
          </div>

          <SignupForm />

          <p className="font-body text-center text-smoke text-sm mt-6">
            Already have an account?{" "}
            <Link href="/login" className="text-wine font-medium hover:underline">
              Sign in
            </Link>
          </p>

          <p className="font-body text-center text-smoke/40 text-xs mt-4 leading-relaxed">
            By creating an account you agree to our{" "}
            <Link href="/terms" className="underline hover:text-smoke">Terms of Service</Link>
            {" "}and{" "}
            <Link href="/privacy" className="underline hover:text-smoke">Privacy Policy</Link>.
          </p>
        </div>
      </div>
    </div>
  );
}
