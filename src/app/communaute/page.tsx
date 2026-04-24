import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import CommunauteForm from "@/components/CommunauteForm";
import { socialLinks } from "@/lib/data";

export const metadata = {
  title: "Rejoindre la communauté | tiakeda.",
  description: "Rejoignez la communauté tiakeda. et restez connecté à l'écosystème entrepreneurial malien.",
};

const benefits = [
  {
    icon: "📰",
    title: "Actualités en avant-première",
    desc: "Recevez les portraits d'entrepreneurs et les opportunités avant tout le monde.",
  },
  {
    icon: "🎯",
    title: "Opportunités ciblées",
    desc: "Bourses, financements et appels à candidatures adaptés à votre profil.",
  },
  {
    icon: "📅",
    title: "Agenda complet",
    desc: "Ne manquez plus aucun événement de l'écosystème entrepreneurial malien.",
  },
  {
    icon: "🤝",
    title: "Réseau d'entrepreneurs",
    desc: "Connectez-vous avec plus de 10 000 membres de la communauté tiakeda.",
  },
];

export default function CommunautePage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        {/* Hero */}
        <div className="bg-[#b40000] py-16 relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-black rounded-full -translate-x-1/2 translate-y-1/2" />
          </div>
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 text-center">
            <p className="text-white/50 text-[10px] font-black uppercase tracking-[0.35em] mb-4">
              — Communauté tiakeda.
            </p>
            <h1 className="font-black text-white text-4xl md:text-5xl uppercase leading-tight mb-4">
              Rejoindre la communauté
            </h1>
            <p className="text-white/70 max-w-xl mx-auto text-sm leading-relaxed">
              Plus de 10 000 entrepreneurs, investisseurs et professionnels maliens font déjà partie
              de la communauté tiakeda. Rejoignez-les.
            </p>
          </div>
        </div>

        {/* Bénéfices */}
        <section className="bg-[#f6f4f0] border-b border-gray-200 py-14">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {benefits.map((b) => (
                <div key={b.title} className="bg-white p-6 border border-gray-100 hover:border-[#b40000] transition-colors">
                  <span className="text-3xl block mb-3">{b.icon}</span>
                  <h3 className="font-black text-[#222222] text-sm uppercase tracking-wide mb-2">{b.title}</h3>
                  <p className="text-xs text-gray-600 leading-relaxed">{b.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Formulaire + RS */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14">
            {/* Formulaire */}
            <div>
              <div className="flex items-center gap-3 mb-8">
                <div className="w-1 h-8 bg-[#b40000]" />
                <h2 className="font-black text-[#222222] text-xl uppercase tracking-wide">
                  S&apos;inscrire à la newsletter
                </h2>
              </div>
              <CommunauteForm />
            </div>

            {/* Réseaux sociaux */}
            <div>
              <div className="flex items-center gap-3 mb-8">
                <div className="w-1 h-8 bg-[#b40000]" />
                <h2 className="font-black text-[#222222] text-xl uppercase tracking-wide">
                  Nous suivre sur les réseaux
                </h2>
              </div>
              <p className="text-gray-600 text-sm leading-relaxed mb-8">
                Suivez tiakeda. sur les réseaux sociaux pour ne manquer aucune publication.
                Portraits d&apos;entrepreneurs, opportunités, agenda et coulisses de la rédaction.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {socialLinks.map((s) => (
                  <a
                    key={s.short}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between border border-gray-200 px-5 py-4 hover:border-[#b40000] hover:bg-[#b40000] transition-all"
                  >
                    <span className="font-black text-[#222222] text-sm uppercase tracking-wide group-hover:text-white transition-colors">
                      {s.label}
                    </span>
                    <span className="text-gray-400 group-hover:text-white transition-colors group-hover:translate-x-0.5 inline-block">
                      →
                    </span>
                  </a>
                ))}
              </div>

              {/* Stats */}
              <div className="mt-10 bg-[#222222] p-6">
                <p className="text-[10px] font-black uppercase tracking-widest text-[#b40000] mb-4">
                  — La communauté en chiffres
                </p>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { v: "10 000+", l: "Abonnés réseaux" },
                    { v: "50+", l: "Portraits publiés" },
                    { v: "6+", l: "Événements / mois" },
                    { v: "20+", l: "Opportunités actives" },
                  ].map((s) => (
                    <div key={s.l}>
                      <p className="font-black text-white text-2xl">{s.v}</p>
                      <p className="text-white/40 text-xs mt-0.5">{s.l}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
