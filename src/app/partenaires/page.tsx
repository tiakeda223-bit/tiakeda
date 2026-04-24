import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";

export const metadata = {
  title: "Partenaires | tiakeda.",
  description: "Partenaires et soutiens de tiakeda., le média de l'entrepreneuriat malien.",
};

const partnerTypes = [
  {
    title: "Partenaires médias",
    desc: "Médias et publications avec lesquels nous co-publions ou échangeons des contenus.",
    icon: "📡",
  },
  {
    title: "Partenaires institutionnels",
    desc: "Organisations et institutions qui soutiennent notre mission éditoriale.",
    icon: "🏛",
  },
  {
    title: "Partenaires privés",
    desc: "Entreprises et startups qui croient en l'écosystème entrepreneurial malien.",
    icon: "🤝",
  },
];

export default function PartenairesPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <div className="bg-[#222222] py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-1 h-8 bg-[#b40000]" />
              <h1 className="text-3xl font-black text-white uppercase tracking-wide">Partenaires</h1>
            </div>
            <p className="text-white/50 ml-4 text-sm">
              Ils soutiennent la mission de tiakeda.
            </p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
          {/* Types de partenariats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
            {partnerTypes.map((p) => (
              <div key={p.title} className="border border-gray-100 p-7 hover:border-[#b40000] transition-colors">
                <span className="text-3xl block mb-4">{p.icon}</span>
                <h3 className="font-black text-[#222222] uppercase tracking-wide mb-2">{p.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="bg-[#222222] p-10 text-center">
            <p className="text-[10px] font-black uppercase tracking-[0.3em] text-[#b40000] mb-4">
              — Devenir partenaire
            </p>
            <h2 className="font-black text-white text-2xl uppercase mb-4">
              Vous souhaitez nous soutenir ?
            </h2>
            <p className="text-white/50 text-sm leading-relaxed max-w-lg mx-auto mb-8">
              tiakeda. est ouvert aux partenariats qui servent la communauté des entrepreneurs maliens.
              Contactez notre équipe pour en discuter.
            </p>
            <a
              href="/contact"
              className="inline-block bg-[#b40000] text-white font-black uppercase text-xs tracking-widest px-8 py-4 hover:bg-[#8a0000] transition-colors"
            >
              Nous contacter →
            </a>
          </div>
        </div>
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
