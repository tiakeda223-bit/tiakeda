import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import { socialLinks } from "@/lib/data";

export const metadata = {
  title: "À propos | tiakeda.",
  description: "tiakeda. est le média de référence de l'entrepreneuriat malien. Portraits, opportunités, agenda.",
};

const values = [
  {
    title: "Authenticité",
    description:
      "Nous racontons les vraies histoires des entrepreneurs maliens, avec leurs succès, leurs doutes et leurs parcours.",
  },
  {
    title: "Utilité",
    description:
      "Chaque contenu que nous publions doit avoir un impact concret : inspirer, informer, ou connecter.",
  },
  {
    title: "Excellence",
    description:
      "Nous appliquons les standards du journalisme de qualité au service de l'écosystème entrepreneurial africain.",
  },
  {
    title: "Communauté",
    description:
      "tiakeda. existe pour et grâce à sa communauté. Les entrepreneurs sont au cœur de tout ce que nous faisons.",
  },
];

const stats = [
  { value: "10 000+", label: "Abonnés sur les réseaux" },
  { value: "50+", label: "Portraits publiés" },
  { value: "3", label: "Axes éditoriaux" },
  { value: "2024", label: "Année de création" },
];

export default function AboutPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        {/* Hero */}
        <div className="bg-[#222222] py-16 relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 right-0 w-96 h-96 bg-[#b40000] rounded-full translate-x-1/2 -translate-y-1/2" />
          </div>
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-1 h-10 bg-[#b40000]" />
              <h1 className="text-4xl font-black text-white uppercase tracking-wide">À propos</h1>
            </div>
            <p className="text-white/50 ml-5 text-sm max-w-xl leading-relaxed">
              Le média de référence de l&apos;entrepreneuriat malien
            </p>
          </div>
        </div>

        {/* Mission */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
            <div>
              <p className="text-[10px] font-black uppercase tracking-[0.3em] text-[#b40000] mb-4">— Notre mission</p>
              <h2 className="font-black text-[#222222] text-3xl md:text-4xl uppercase leading-tight mb-6">
                Donner une voix aux entrepreneurs maliens
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                tiakeda. est né d&apos;un constat simple : les entrepreneurs maliens manquent de visibilité. Leurs
                histoires, leurs réussites, leurs défis méritent d&apos;être racontés et partagés.
              </p>
              <p className="text-gray-600 leading-relaxed mb-4">
                Notre mission est de créer le média de référence de l&apos;écosystème entrepreneurial malien en
                publiant des portraits inspirants, en recensant les opportunités de financement et de formation,
                et en animant l&apos;agenda des événements clés.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Nous croyons que l&apos;entrepreneuriat est le moteur du développement du Mali, et que chaque
                histoire d&apos;entrepreneur peut en inspirer des dizaines d&apos;autres.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat) => (
                <div key={stat.label} className="bg-[#f6f4f0] p-6 border-l-4 border-[#b40000]">
                  <p className="font-black text-[#b40000] text-3xl">{stat.value}</p>
                  <p className="text-sm font-bold text-[#222222] mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3 axes */}
        <section className="bg-[#222222] py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <p className="text-[10px] font-black uppercase tracking-[0.3em] text-[#b40000] mb-4 text-center">
              — Ce que nous faisons
            </p>
            <h2 className="font-black text-white text-2xl md:text-3xl uppercase text-center mb-12">
              3 axes éditoriaux
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/10">
              {[
                {
                  num: "01",
                  title: "Entrepreneur",
                  desc: "Portraits et Success Stories d'entrepreneurs maliens qui transforment leur secteur. Des récits humains, détaillés et inspirants.",
                },
                {
                  num: "02",
                  title: "Opportunités",
                  desc: "Bourses, financements, appels à candidatures et programmes pour les entrepreneurs maliens. Mis à jour en continu.",
                },
                {
                  num: "03",
                  title: "Agenda",
                  desc: "Conférences, forums, ateliers et salons de l'écosystème entrepreneurial malien. Ne manquez plus aucun événement.",
                },
              ].map((axe) => (
                <div key={axe.num} className="bg-[#1a1a1a] p-8">
                  <p className="font-black text-[#b40000] text-4xl mb-4">{axe.num}</p>
                  <h3 className="font-black text-white text-lg uppercase tracking-wide mb-3">{axe.title}</h3>
                  <p className="text-white/50 text-sm leading-relaxed">{axe.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Valeurs */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
          <p className="text-[10px] font-black uppercase tracking-[0.3em] text-[#b40000] mb-4">— Nos valeurs</p>
          <h2 className="font-black text-[#222222] text-2xl md:text-3xl uppercase mb-10">
            Ce en quoi nous croyons
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {values.map((v) => (
              <div key={v.title} className="border border-gray-100 p-6 hover:border-[#b40000] transition-colors">
                <div className="w-8 h-1 bg-[#b40000] mb-4" />
                <h3 className="font-black text-[#222222] text-base uppercase tracking-wide mb-2">{v.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{v.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Contact + RS */}
        <section className="bg-[#b40000] py-14">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
            <h2 className="font-black text-white text-2xl md:text-3xl uppercase mb-4">
              Rejoindre la communauté
            </h2>
            <p className="text-white/60 mb-8 max-w-md mx-auto text-sm leading-relaxed">
              Suivez tiakeda. sur les réseaux sociaux pour recevoir les derniers portraits et opportunités.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              {socialLinks.map((s) => (
                <a
                  key={s.short}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-2 bg-white/10 border border-white/20 text-white font-black uppercase text-xs tracking-widest px-6 py-3.5 hover:bg-white hover:text-[#b40000] hover:border-white transition-all duration-200"
                >
                  {s.label}
                  <span className="group-hover:translate-x-0.5 transition-transform inline-block">→</span>
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
