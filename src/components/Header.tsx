"use client";

import Link from "next/link";
import { useState } from "react";
import Logo from "./Logo";

const navLinks = [
  { href: "/actualite", label: "Actualité" },
  { href: "/opportunites", label: "Opportunités" },
  { href: "/evenements", label: "Événements" },
  { href: "/portraits", label: "Portraits" },
  { href: "/agenda", label: "Agenda" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="bg-[#222222] sticky top-0 z-50">
      {/* Top bar */}
      <div className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-14">
          <Logo variant="light" size="sm" />

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-700 text-white/80 hover:text-white transition-colors uppercase tracking-wide"
                style={{ fontWeight: 700 }}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <Link
              href="/newsletter"
              className="bg-[#b40000] text-white text-sm font-bold uppercase px-4 py-2 hover:bg-[#8a0000] transition-colors tracking-wide"
            >
              Newsletter
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden text-white p-2"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Menu"
          >
            <div className="w-5 flex flex-col gap-1">
              <span
                className={`block h-0.5 bg-white transition-transform ${menuOpen ? "rotate-45 translate-y-1.5" : ""}`}
              />
              <span
                className={`block h-0.5 bg-white transition-opacity ${menuOpen ? "opacity-0" : ""}`}
              />
              <span
                className={`block h-0.5 bg-white transition-transform ${menuOpen ? "-rotate-45 -translate-y-1.5" : ""}`}
              />
            </div>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-[#1a1a1a] border-t border-white/10">
          <nav className="flex flex-col py-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="px-6 py-3 text-white/80 hover:text-white hover:bg-white/5 font-bold uppercase text-sm tracking-wide"
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <div className="px-6 py-3">
              <Link
                href="/newsletter"
                className="inline-block bg-[#b40000] text-white text-sm font-bold uppercase px-4 py-2 hover:bg-[#8a0000] transition-colors tracking-wide"
                onClick={() => setMenuOpen(false)}
              >
                Newsletter
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
