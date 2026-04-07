import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { opportunities } from "@/lib/data";

export const metadata = {
  title: "Opportunités | tiakeda.",
  description: "Bourses, financements et appels à candidatures pour les entrepreneurs maliens.",
};

const typeColors: Record<string, string> = {
  Bourse: "bg-[#f6f4f0] text-[#222222] border border-[#222222]",
  Financement: "bg-[#b40000] text-white",
  "Appel à candidatures": "bg-[#222222] text-white",
  Programme: "bg-[#1a2d4a] text-white",
  Concours: "bg-[#b40000] text-white",
};

export default function OpportunitesPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <div className="bg-[#222222] py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-1 h-8 bg-[#b40000]" />
              <h1 className="text-3xl font-black text-white uppercase tracking-wide">Opportunités</h1>
            </div>
            <p className="text-white/50 ml-4">
              Bourses, financements, appels à candidatures et programmes pour entrepreneurs maliens
            </p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
          {/* Filter bar */}
          <div className="flex flex-wrap gap-2 mb-8">
            {["Tous", "Financement", "Bourse", "Programme", "Concours", "Appel à candidatures"].map(
              (filter) => (
                <button
                  key={filter}
                  className={`text-xs font-black uppercase tracking-widest px-4 py-2 border transition-colors ${
                    filter === "Tous"
                      ? "bg-[#222222] text-white border-[#222222]"
                      : "bg-white text-[#222222] border-gray-200 hover:border-[#222222]"
                  }`}
                >
                  {filter}
                </button>
              )
            )}
          </div>

          {/* Opportunities grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {opportunities.map((opp) => (
              <div
                key={opp.id}
                className="border border-gray-100 p-6 hover:border-[#b40000] transition-colors bg-white group"
              >
                <div className="flex items-start justify-between gap-3 mb-3">
                  <span
                    className={`text-xs font-black uppercase tracking-widest px-2 py-0.5 ${typeColors[opp.type]}`}
                  >
                    {opp.type}
                  </span>
                  {opp.amount && (
                    <span className="text-sm font-black text-[#b40000] shrink-0">{opp.amount}</span>
                  )}
                </div>
                <h3 className="font-black text-[#222222] text-lg leading-snug mb-1 group-hover:text-[#b40000] transition-colors">
                  {opp.title}
                </h3>
                <p className="text-sm font-bold text-gray-400 mb-3">{opp.organization}</p>
                <p className="text-sm text-gray-600 leading-relaxed mb-4">{opp.description}</p>
                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                  <div>
                    <p className="text-xs text-gray-400 uppercase font-bold">Date limite</p>
                    <p className="text-sm font-black text-[#b40000]">{opp.deadline}</p>
                  </div>
                  <a
                    href="#"
                    className="bg-[#222222] text-white text-xs font-black uppercase px-5 py-2.5 hover:bg-[#b40000] transition-colors tracking-wide"
                  >
                    Postuler →
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
