"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Themes", href: "#themes" },
  { label: "Features", href: "#features" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Pricing", href: "#pricing" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-paper/95 backdrop-blur-md border-b border-rose/20 shadow-sm"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5">
          <Image
            src="/logo-trans.png"
            alt="Invitraa"
            width={200}
            height={60}
            className={`h-16 w-auto transition-all duration-300 ${
              scrolled ? "" : "brightness-0 invert"
            }`}
            priority
          />
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((l) => (
            <Link
              key={l.label}
              href={l.href}
              className={`font-body text-sm font-medium transition-colors ${
                scrolled
                  ? "text-smoke hover:text-wine"
                  : "text-blush/80 hover:text-blush"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center gap-3">
          <Link
            href="/login"
            className={`font-body text-sm font-medium transition-colors ${
              scrolled ? "text-ink hover:text-wine" : "text-blush/70 hover:text-blush"
            }`}
          >
            Sign in
          </Link>
          <Link
            href="/signup"
            className={`font-body text-sm font-semibold px-5 py-2 rounded-full transition-colors ${
              scrolled
                ? "bg-wine text-blush hover:bg-wine-light"
                : "bg-blush/15 text-blush border border-blush/30 hover:bg-blush/25"
            }`}
          >
            Get started free
          </Link>
        </div>

        {/* Mobile menu toggle */}
        <button
          onClick={() => setOpen(!open)}
          className={`md:hidden p-2 transition-colors ${
            scrolled ? "text-ink" : "text-blush"
          }`}
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-paper border-t border-rose/20 px-6 py-5 flex flex-col gap-4">
          {navLinks.map((l) => (
            <Link
              key={l.label}
              href={l.href}
              onClick={() => setOpen(false)}
              className="font-body text-sm font-medium text-smoke hover:text-wine"
            >
              {l.label}
            </Link>
          ))}
          <hr className="border-rose/20" />
          <Link
            href="/signup"
            className="font-body text-sm font-semibold text-center bg-wine text-blush px-5 py-2.5 rounded-full"
            onClick={() => setOpen(false)}
          >
            Get started free
          </Link>
        </div>
      )}
    </header>
  );
}
