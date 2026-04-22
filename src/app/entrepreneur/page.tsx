import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CategoryBadge from "@/components/CategoryBadge";
import { entrepreneurs } from "@/lib/data";

export const metadata = {
  title: "Entrepreneur | tiakeda.",
  description: "Portraits et success stories des entrepreneurs maliens qui font bouger les lignes.",
};

const featured = entrepreneurs[0];
const rest = entrepreneurs.slice(1);

export default function EntrepreneurPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        {/* Page header */}
        <div className="bg-[#222222] py-14">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="flex items-center gap-4 mb-3">
              <div className="w-1 h-10 bg-[#b40000]" />
              <h1 className="text-4xl font-black text-white uppercase tracking-wide">
                Entrepreneur
              </h1>
            </div>
            <p className="text-white/50 ml-5 text-sm leading-relaxed max-w-xl">
              Portraits, success stories et parcours d&apos;exception — ceux et celles qui bâtissent
              l&apos;économie malienne de demain.
            </p>
            <div className="flex gap-3 ml-5 mt-5">
              {["Tous", "Portraits", "Success Story"].map((filter) => (
                <button
                  key={filter}
                  className={`text-[10px] font-black uppercase tracking-widest px-4 py-2 border transition-colors ${
                    filter === "Tous"
                      ? "bg-[#b40000] text-white border-[#b40000]"
                      : "bg-transparent text-white/60 border-white/20 hover:border-white hover:text-white"
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
          {/* Featured portrait */}
          <Link
            href={`/articles/${featured.slug}`}
            className="group block mb-12 border border-gray-100 hover:border-[#b40000] transition-colors overflow-hidden"
          >
            <div className="grid grid-cols-1 md:grid-cols-5">
              <div
                className="md:col-span-2 min-h-64 md:min-h-80 flex items-end p-6"
                style={{ backgroundColor: featured.bgColor }}
              >
                <CategoryBadge category={featured.category} />
              </div>
              <div className="md:col-span-3 p-8 flex flex-col justify-center bg-white">
                <span className="text-[10px] font-black uppercase tracking-[0.3em] text-[#b40000] mb-3">
                  Portrait du mois
                </span>
                <h2 className="font-black text-[#222222] text-2xl md:text-3xl leading-tight mb-4 group-hover:text-[#b40000] transition-colors">
                  {featured.title}
                </h2>
                <p className="text-gray-600 leading-relaxed mb-6">{featured.excerpt}</p>
                <div className="flex items-center gap-3 mb-6">
                  <span className="text-sm font-bold text-gray-400">{featured.author}</span>
                  <span className="text-gray-200">·</span>
                  <span className="text-sm text-gray-400">{featured.date}</span>
                  <span className="text-gray-200">·</span>
                  <span className="text-sm text-gray-400">{featured.readTime} de lecture</span>
                </div>
                <span className="inline-block bg-[#b40000] text-white text-xs font-black uppercase px-6 py-3 hover:bg-[#8a0000] transition-colors tracking-widest w-fit">
                  Lire le portrait →
                </span>
              </div>
            </div>
          </Link>

          {/* All portraits grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-0 border border-gray-100">
            {rest.map((e, i) => (
              <Link
                key={e.id}
                href={`/articles/${e.slug}`}
                className={`group block border-b border-r border-gray-100 overflow-hidden hover:border-[#b40000] transition-colors ${
                  (i + 1) % 4 === 0 ? "border-r-0" : ""
                }`}
              >
                <div
                  className="w-full aspect-[4/3] flex items-end p-4 transition-transform duration-300 group-hover:scale-[1.02]"
                  style={{ backgroundColor: e.bgColor }}
                >
                  <CategoryBadge category={e.category} />
                </div>
                <div className="p-5 bg-white">
                  <h3 className="font-black text-[#222222] text-sm leading-snug line-clamp-2 group-hover:text-[#b40000] transition-colors">
                    {e.title}
                  </h3>
                  <p className="text-xs text-gray-500 mt-2 line-clamp-2 leading-relaxed">
                    {e.excerpt}
                  </p>
                  <div className="flex items-center justify-between mt-4">
                    <p className="text-xs text-gray-400 font-bold">{e.date}</p>
                    <span className="text-xs font-black text-[#b40000]">{e.readTime} →</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
