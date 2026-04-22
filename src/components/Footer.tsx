import Link from "next/link";
import Logo from "./Logo";

const sections = [
  {
    title: "Rubriques",
    links: [
      { href: "/entrepreneur", label: "Entrepreneur" },
      { href: "/opportunites", label: "Opportunités" },
      { href: "/agenda", label: "Agenda" },
    ],
  },
  {
    title: "À propos",
    links: [
      { href: "/about", label: "Qui sommes-nous" },
      { href: "/contact", label: "Contact" },
      { href: "/publier", label: "Publier un article" },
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
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
          {/* Brand */}
          <div className="md:col-span-1">
            <Logo variant="light" size="md" />
            <p className="mt-4 text-white/50 text-sm leading-relaxed">
              Le média de référence de l&apos;entrepreneuriat malien. Portraits, opportunités et
              agenda pour la communauté des entrepreneurs du Mali.
            </p>
            <div className="flex gap-2 mt-5">
              {["X", "LinkedIn", "Instagram"].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="text-xs text-white/40 hover:text-white transition-colors border border-white/10 px-3 py-1.5 hover:border-white/40"
                >
                  {social}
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

        {/* Newsletter strip */}
        <div className="border-t border-white/10 pt-8 mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <div className="flex-1">
              <p className="font-black uppercase text-sm tracking-wide">
                La newsletter tiakeda<span className="text-[#b40000]">.</span>
              </p>
              <p className="text-white/40 text-xs mt-1">
                Chaque lundi, l&apos;essentiel de l&apos;écosystème dans votre boite mail.
              </p>
            </div>
            <form className="flex gap-0 w-full sm:w-auto">
              <input
                type="email"
                placeholder="votre@email.com"
                className="bg-white/5 border border-white/10 text-white placeholder-white/30 px-4 py-2.5 text-sm flex-1 sm:w-56 focus:outline-none focus:border-[#b40000]"
              />
              <button
                type="submit"
                className="bg-[#b40000] text-white text-xs font-black uppercase px-5 py-2.5 hover:bg-[#8a0000] transition-colors whitespace-nowrap tracking-wide"
              >
                S&apos;inscrire
              </button>
            </form>
          </div>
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
