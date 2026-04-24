import Link from "next/link";
import Logo from "./Logo";
import { socialLinks } from "@/lib/data";

const sections = [
  {
    title: "Rubriques",
    links: [
      { href: "/actualite", label: "Actualité" },
      { href: "/entrepreneur", label: "Entrepreneur" },
      { href: "/opportunites", label: "Opportunités" },
      { href: "/agenda", label: "Agenda" },
      { href: "/contact", label: "Contact" },
    ],
  },
  {
    title: "À propos",
    links: [
      { href: "/about", label: "Qui sommes-nous" },
      { href: "/communaute", label: "Rejoindre la communauté" },
      { href: "/contact", label: "Contact" },
      { href: "/partenaires", label: "Partenaires" },
    ],
  },
  {
    title: "Légal",
    links: [
      { href: "/mentions-legales", label: "Mentions légales" },
      { href: "/confidentialite", label: "Confidentialité" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-[#222222] text-white mt-auto">
      {/* Community strip */}
      <div className="bg-[#1a1a1a] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="text-center md:text-left">
              <p className="font-black text-white uppercase text-sm tracking-widest">
                Rejoindre la communauté
              </p>
              <p className="text-white/40 text-xs mt-1">
                Suivez tiakeda. sur les réseaux sociaux pour ne rien manquer
              </p>
            </div>
            <div className="flex flex-wrap gap-2 md:ml-auto justify-center">
              {socialLinks.map((s) => (
                <a
                  key={s.short}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-black uppercase tracking-widest text-white/60 border border-white/20 px-4 py-2 hover:bg-[#b40000] hover:border-[#b40000] hover:text-white transition-all"
                >
                  {s.short}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
          {/* Brand */}
          <div className="md:col-span-1">
            <Logo variant="light" size="md" />
            <p className="mt-4 text-white/50 text-sm leading-relaxed">
              Le média de référence de l&apos;entrepreneuriat malien. Portraits, opportunités et
              agenda pour la communauté des entrepreneurs du Mali.
            </p>
            <div className="flex flex-wrap gap-2 mt-5">
              {socialLinks.map((s) => (
                <a
                  key={s.short}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[10px] text-white/40 hover:text-white transition-colors border border-white/10 px-2.5 py-1 hover:border-white/30"
                >
                  {s.short}
                </a>
              ))}
            </div>
          </div>

          {/* Nav sections */}
          {sections.map((section) => (
            <div key={section.title}>
              <h3 className="text-[10px] font-black uppercase tracking-[0.25em] text-[#b40000] mb-4">
                {section.title}
              </h3>
              <ul className="space-y-2.5">
                {section.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-white/50 hover:text-white transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-2">
          <p className="text-white/30 text-xs">
            © {new Date().getFullYear()} tiakeda<span className="text-[#b40000]">.</span> Tous droits réservés.
          </p>
          <p className="text-white/20 text-xs">Bamako, Mali</p>
        </div>
      </div>
    </footer>
  );
}
