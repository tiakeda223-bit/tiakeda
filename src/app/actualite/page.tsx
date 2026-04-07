import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ArticleCard from "@/components/ArticleCard";
import SectionHeader from "@/components/SectionHeader";
import { articles, featuredArticle } from "@/lib/data";

export const metadata = {
  title: "Actualité | tiakeda.",
  description: "Les dernières actualités de l'entrepreneuriat malien.",
};

export default function ActualitePage() {
  const allArticles = [featuredArticle, ...articles];

  return (
    <>
      <Header />
      <main className="flex-1">
        {/* Page header */}
        <div className="bg-[#222222] py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-1 h-8 bg-[#b40000]" />
              <h1 className="text-3xl font-black text-white uppercase tracking-wide">Actualité</h1>
            </div>
            <p className="text-white/50 ml-4">
              L&apos;actualité de l&apos;entrepreneuriat et du business au Mali
            </p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
          {/* Featured */}
          <div className="mb-10">
            <SectionHeader title="À la une" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <ArticleCard article={allArticles[0]} />
              <div className="flex flex-col gap-4">
                {allArticles.slice(1, 4).map((a) => (
                  <ArticleCard key={a.id} article={a} variant="horizontal" />
                ))}
              </div>
            </div>
          </div>

          {/* All articles */}
          <div className="border-t border-gray-100 pt-10">
            <SectionHeader title="Toutes les actualités" />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {allArticles.slice(1).map((article) => (
                <ArticleCard key={article.id} article={article} />
              ))}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
