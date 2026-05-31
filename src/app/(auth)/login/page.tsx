import LoginForm from "./LoginForm";
import Link from "next/link";
import Image from "next/image";

export const metadata = {
  title: "Sign in — Invitraa",
};

export default function LoginPage() {
  return (
    <div className="min-h-screen flex">

      {/* ── Left panel — brand visual ── */}
      <div className="hidden lg:flex lg:w-1/2 relative bg-ink flex-col justify-between p-12 overflow-hidden">
        {/* Background glow */}
        <div
          aria-hidden
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "radial-gradient(ellipse 80% 70% at 30% 50%, #700C34 0%, transparent 70%)",
          }}
        />

        {/* Corner ornament */}
        <div aria-hidden className="absolute top-0 right-0 opacity-10">
          <svg width="300" height="300" viewBox="0 0 300 300" fill="none">
            <circle cx="300" cy="0" r="200" stroke="#EDBEBA" strokeWidth="0.5" />
            <circle cx="300" cy="0" r="150" stroke="#EDBEBA" strokeWidth="0.5" />
            <circle cx="300" cy="0" r="100" stroke="#EDBEBA" strokeWidth="0.5" />
          </svg>
        </div>

        {/* Logo */}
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

        {/* Centre quote */}
        <div className="relative text-center">
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="h-px w-12 bg-rose-rule/40" />
            <span className="text-rose/50 text-xl" style={{ fontFamily: "var(--font-pinyon)" }}>✦</span>
            <div className="h-px w-12 bg-rose-rule/40" />
          </div>
          <p
            className="text-blush/30 text-4xl leading-snug"
            style={{ fontFamily: "var(--font-cormorant)" }}
          >
            Like a beloved host —
          </p>
          <p
            className="text-blush text-5xl italic leading-snug mt-1"
            style={{ fontFamily: "var(--font-cormorant)" }}
          >
            welcome back.
          </p>
        </div>

        {/* Bottom tagline */}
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

          {/* Header */}
          <div className="mb-8">
            <h1
              className="text-ink text-4xl font-light mb-1"
              style={{ fontFamily: "var(--font-cormorant)" }}
            >
              Sign in
            </h1>
            <p className="font-body text-smoke text-sm">
              Welcome back. Enter your details to continue.
            </p>
          </div>

          <LoginForm />

          <p className="font-body text-center text-smoke text-sm mt-6">
            Don&apos;t have an account?{" "}
            <Link href="/signup" className="text-wine font-medium hover:underline">
              Create one free
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
