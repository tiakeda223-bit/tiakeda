import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ArticleCard from "@/components/ArticleCard";
import { portraits } from "@/lib/data";

export const metadata = {
  title: "Portraits | tiakeda.",
  description: "Portraits d'entrepreneurs maliens qui font bouger les lignes.",
};

export default function PortraitsPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <div className="bg-[#b40000] py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-1 h-8 bg-white" />
              <h1 className="text-3xl font-black text-white uppercase tracking-wide">Portraits</h1>
            </div>
            <p className="text-white/70 ml-4">
              Ceux et celles qui façonnent l&apos;entrepreneuriat malien de demain
            </p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
          {/* Featured portrait */}
          <div className="mb-12">
            <div className="bg-[#f6f4f0] grid grid-cols-1 md:grid-cols-2">
              <div
                className="aspect-video md:aspect-auto min-h-72"
                style={{ backgroundColor: portraits[0].bgColor }}
              />
              <div className="p-8 flex flex-col justify-center">
                <span className="text-xs font-black uppercase tracking-widest text-[#b40000] mb-3">
                  Portrait du mois
                </span>
                <h2 className="font-black text-[#222222] text-2xl leading-tight mb-3">
                  {portraits[0].title}
                </h2>
                <p className="text-gray-600 leading-relaxed mb-6">{portraits[0].excerpt}</p>
                <div className="flex items-center gap-2 mb-6">
                  <span className="text-sm font-bold text-gray-400">{portraits[0].author}</span>
                  <span className="text-gray-300">·</span>
                  <span className="text-sm text-gray-400">{portraits[0].date}</span>
                  <span className="text-gray-300">·</span>
                  <span className="text-sm text-gray-400">{portraits[0].readTime}</span>
                </div>
                <a
                  href={`/articles/${portraits[0].slug}`}
                  className="inline-block bg-[#b40000] text-white text-sm font-black uppercase px-6 py-3 hover:bg-[#8a0000] transition-colors tracking-wide w-fit"
                >
                  Lire le portrait →
                </a>
              </div>
            </div>
          </div>

          {/* All portraits */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {portraits.map((portrait) => (
              <ArticleCard key={portrait.id} article={portrait} />
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
