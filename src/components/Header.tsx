"use client";

import Link from "next/link";
import { useState } from "react";
import Logo from "./Logo";

const navLinks = [
  { href: "/entrepreneur", label: "Entrepreneur" },
  { href: "/opportunites", label: "Opportunités" },
  { href: "/agenda", label: "Agenda" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="bg-[#222222] sticky top-0 z-50">
      {/* Top micro-bar */}
      <div className="bg-[#b40000] hidden md:block">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-end h-8 gap-6">
          <Link href="/about" className="text-white/70 text-[10px] font-bold uppercase tracking-widest hover:text-white transition-colors">
            À propos
          </Link>
          <Link href="/contact" className="text-white/70 text-[10px] font-bold uppercase tracking-widest hover:text-white transition-colors">
            Contact
          </Link>
        </div>
      </div>

      {/* Main nav bar */}
      <div className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">
          <Logo variant="light" size="sm" />

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-black text-white/70 hover:text-white transition-colors uppercase tracking-wider px-4 py-2 hover:bg-white/5"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <Link
              href="/newsletter"
              className="bg-[#b40000] text-white text-xs font-black uppercase px-5 py-2.5 hover:bg-[#8a0000] transition-colors tracking-widest"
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
            <div className="w-5 flex flex-col gap-1.5">
              <span
                className={`block h-0.5 bg-white transition-transform duration-200 ${menuOpen ? "rotate-45 translate-y-2" : ""}`}
              />
              <span
                className={`block h-0.5 bg-white transition-opacity duration-200 ${menuOpen ? "opacity-0" : ""}`}
              />
              <span
                className={`block h-0.5 bg-white transition-transform duration-200 ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`}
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
                className="px-6 py-4 text-white/80 hover:text-white hover:bg-white/5 font-black uppercase text-sm tracking-wider border-b border-white/5 last:border-0"
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <div className="px-6 py-4">
              <Link
                href="/newsletter"
                className="inline-block bg-[#b40000] text-white text-xs font-black uppercase px-5 py-2.5 hover:bg-[#8a0000] transition-colors tracking-widest"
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
