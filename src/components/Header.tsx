"use client";

import Link from "next/link";
import { useState } from "react";
import Logo from "./Logo";
import { socialLinks } from "@/lib/data";

const navLinks = [
  { href: "/actualite", label: "Actualité" },
  { href: "/entrepreneur", label: "Entrepreneur" },
  { href: "/opportunites", label: "Opportunités" },
  { href: "/agenda", label: "Agenda" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="bg-[#222222] sticky top-0 z-50">
      {/* Top micro-bar */}
      <div className="bg-[#1a1a1a] border-b border-white/5 hidden md:block">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-8">
          <div className="flex items-center gap-4">
            {socialLinks.map((s) => (
              <a
                key={s.short}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/40 text-[10px] font-bold uppercase tracking-widest hover:text-white transition-colors"
              >
                {s.short}
              </a>
            ))}
          </div>
          <div className="flex items-center gap-4">
            <Link
              href="/contact"
              className="text-white/40 text-[10px] font-bold uppercase tracking-widest hover:text-white transition-colors"
            >
              Contact
            </Link>
            <Link
              href="/about"
              className="text-white/40 text-[10px] font-bold uppercase tracking-widest hover:text-white transition-colors"
            >
              À propos
            </Link>
          </div>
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
                className="text-sm font-black text-white/70 hover:text-white transition-colors uppercase tracking-wider px-4 py-2 hover:bg-white/5 relative group"
              >
                {link.label}
                <span className="absolute bottom-0 left-4 right-4 h-[2px] bg-[#b40000] scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
              </Link>
            ))}
          </nav>

          <Link
            href="/communaute"
            className="hidden md:inline-flex items-center gap-2 bg-[#b40000] text-white text-xs font-black uppercase px-5 py-2.5 hover:bg-[#8a0000] transition-colors tracking-widest"
          >
            Rejoindre la communauté
          </Link>

          {/* Mobile hamburger */}
          <button
            className="md:hidden text-white p-2"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Menu"
          >
            <div className="w-5 flex flex-col gap-1.5">
              <span className={`block h-0.5 bg-white transition-all duration-200 ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
              <span className={`block h-0.5 bg-white transition-all duration-200 ${menuOpen ? "opacity-0" : ""}`} />
              <span className={`block h-0.5 bg-white transition-all duration-200 ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
            </div>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`md:hidden bg-[#1a1a1a] border-t border-white/10 overflow-hidden transition-all duration-300 ${
          menuOpen ? "max-h-96" : "max-h-0"
        }`}
      >
        <nav className="flex flex-col py-2">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="px-6 py-4 text-white/80 hover:text-white hover:bg-white/5 font-black uppercase text-sm tracking-wider border-b border-white/5 last:border-0 transition-colors"
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <div className="px-6 py-4 flex flex-wrap gap-3">
            {socialLinks.map((s) => (
              <a
                key={s.short}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/50 text-xs font-bold uppercase border border-white/20 px-3 py-1.5 hover:border-white/60 hover:text-white transition-colors"
              >
                {s.short}
              </a>
            ))}
          </div>
          <div className="px-6 pb-4">
            <Link
              href="/communaute"
              className="inline-block bg-[#b40000] text-white text-xs font-black uppercase px-5 py-2.5 hover:bg-[#8a0000] transition-colors tracking-widest"
              onClick={() => setMenuOpen(false)}
            >
              Rejoindre la communauté
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
