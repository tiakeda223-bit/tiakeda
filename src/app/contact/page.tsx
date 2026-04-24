import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import { socialLinks } from "@/lib/data";

export const metadata = {
  title: "Contact | tiakeda.",
  description: "Contactez la rédaction de tiakeda, le média de l'entrepreneuriat malien.",
};

const contactInfos = [
  {
    label: "Rédaction",
    value: "redaction@tiakeda.ml",
    href: "mailto:redaction@tiakeda.ml",
    icon: "✉",
  },
  {
    label: "Partenariats & publicité",
    value: "partenariat@tiakeda.ml",
    href: "mailto:partenariat@tiakeda.ml",
    icon: "🤝",
  },
  {
    label: "Soumettre un article",
    value: "contrib@tiakeda.ml",
    href: "mailto:contrib@tiakeda.ml",
    icon: "✍",
  },
  {
    label: "Localisation",
    value: "Bamako, Mali",
    href: null,
    icon: "📍",
  },
];

export default function ContactPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        {/* Hero */}
        <div className="bg-[#222222] py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="flex items-center gap-4 mb-3">
              <div className="w-1 h-10 bg-[#b40000]" />
              <h1 className="text-4xl font-black text-white uppercase tracking-wide">Contact</h1>
            </div>
            <p className="text-white/50 ml-5 text-sm leading-relaxed max-w-xl">
              Une question, un partenariat, un portrait à proposer ? La rédaction tiakeda.
              est à votre écoute.
            </p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14">

            {/* Left: infos de contact */}
            <div>
              <h2 className="text-xl font-black text-[#222222] uppercase tracking-wide mb-8 flex items-center gap-3">
                <span className="w-1 h-6 bg-[#b40000] inline-block" />
                Nos coordonnées
              </h2>

              <div className="space-y-0 border border-gray-100">
                {contactInfos.map((info, i) => (
                  <div
                    key={info.label}
                    className={`p-5 flex items-start gap-4 border-b border-gray-100 last:border-0 ${
                      i % 2 === 0 ? "bg-white" : "bg-[#f6f4f0]"
                    }`}
                  >
                    <span className="text-2xl w-8 shrink-0">{info.icon}</span>
                    <div>
                      <p className="text-[10px] font-black uppercase tracking-widest text-[#b40000] mb-1">
                        {info.label}
                      </p>
                      {info.href ? (
                        <a
                          href={info.href}
                          className="text-[#222222] font-bold text-sm hover:text-[#b40000] transition-colors"
                        >
                          {info.value}
                        </a>
                      ) : (
                        <p className="text-[#222222] font-bold text-sm">{info.value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Réseaux sociaux */}
              <div className="mt-10">
                <h2 className="text-xl font-black text-[#222222] uppercase tracking-wide mb-6 flex items-center gap-3">
                  <span className="w-1 h-6 bg-[#b40000] inline-block" />
                  Réseaux sociaux
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {socialLinks.map((s) => (
                    <a
                      key={s.short}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between border border-gray-200 px-4 py-3 hover:border-[#b40000] hover:bg-[#b40000] transition-all"
                    >
                      <span className="font-black text-[#222222] text-sm uppercase tracking-wide group-hover:text-white transition-colors">
                        {s.label}
                      </span>
                      <span className="text-gray-400 group-hover:text-white transition-colors group-hover:translate-x-0.5 inline-block transition-transform">
                        →
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: formulaire de contact */}
            <div>
              <h2 className="text-xl font-black text-[#222222] uppercase tracking-wide mb-8 flex items-center gap-3">
                <span className="w-1 h-6 bg-[#b40000] inline-block" />
                Envoyer un message
              </h2>

              <form className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-black uppercase tracking-widest text-[#222222] mb-2">
                      Prénom & Nom *
                    </label>
                    <input
                      type="text"
                      required
                      className="w-full border border-gray-200 px-4 py-3 text-sm text-[#222222] placeholder-gray-400 focus:outline-none focus:border-[#b40000] transition-colors"
                      placeholder="Votre nom complet"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-black uppercase tracking-widest text-[#222222] mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      required
                      className="w-full border border-gray-200 px-4 py-3 text-sm text-[#222222] placeholder-gray-400 focus:outline-none focus:border-[#b40000] transition-colors"
                      placeholder="votre@email.com"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-black uppercase tracking-widest text-[#222222] mb-2">
                    Objet *
                  </label>
                  <select
                    required
                    className="w-full border border-gray-200 px-4 py-3 text-sm text-[#222222] focus:outline-none focus:border-[#b40000] transition-colors bg-white"
                  >
                    <option value="">Sélectionner un objet</option>
                    <option value="portrait">Proposer un portrait d&apos;entrepreneur</option>
                    <option value="opportunite">Soumettre une opportunité</option>
                    <option value="evenement">Signaler un événement</option>
                    <option value="partenariat">Partenariat / publicité</option>
                    <option value="autre">Autre</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-black uppercase tracking-widest text-[#222222] mb-2">
                    Message *
                  </label>
                  <textarea
                    required
                    rows={6}
                    className="w-full border border-gray-200 px-4 py-3 text-sm text-[#222222] placeholder-gray-400 focus:outline-none focus:border-[#b40000] transition-colors resize-none"
                    placeholder="Décrivez votre demande..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#b40000] text-white font-black uppercase text-sm tracking-widest py-4 hover:bg-[#8a0000] transition-colors"
                >
                  Envoyer le message →
                </button>
              </form>

              {/* Info complémentaire */}
              <div className="mt-8 bg-[#f6f4f0] p-5 border-l-4 border-[#b40000]">
                <p className="text-xs font-black uppercase tracking-widest text-[#222222] mb-1">
                  Délai de réponse
                </p>
                <p className="text-sm text-gray-600 leading-relaxed">
                  La rédaction répond dans un délai de 48 à 72 heures ouvrées. Pour les partenariats,
                  contactez directement partenariat@tiakeda.ml.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
