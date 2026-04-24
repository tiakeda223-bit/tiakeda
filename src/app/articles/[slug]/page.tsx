import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import ReadingProgress from "@/components/ReadingProgress";
import CategoryBadge from "@/components/CategoryBadge";
import ArticleCard from "@/components/ArticleCard";
import { articles, featuredArticle, entrepreneurs } from "@/lib/data";

const allArticles = [featuredArticle, ...articles, ...entrepreneurs];

export function generateStaticParams() {
  return allArticles.map((a) => ({ slug: a.slug }));
}

export default function ArticlePage({ params }: { params: { slug: string } }) {
  const article = allArticles.find((a) => a.slug === params.slug) || allArticles[0];
  const isEntrepreneur = article.category === "Entrepreneur" || article.category === "Success Story";
  const related = allArticles
    .filter((a) => a.id !== article.id && a.category === article.category)
    .slice(0, 3);

  return (
    <>
      <ReadingProgress />
      <Header />
      <main className="flex-1">
        {/* Article hero */}
        <div className="w-full py-20 md:py-28 relative" style={{ backgroundColor: article.bgColor }}>
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
          <div className="relative max-w-4xl mx-auto px-4 sm:px-6">
            {isEntrepreneur && (
              <p className="text-white/40 text-[10px] font-black uppercase tracking-[0.3em] mb-3">
                {article.category === "Success Story" ? "Success Story" : "Portrait entrepreneur"}
              </p>
            )}
            <CategoryBadge category={article.category} className="mb-4" />
            <h1 className="text-white font-black text-3xl sm:text-4xl md:text-5xl leading-tight animate-fadeInUp">
              {article.title}
            </h1>
            <p className="text-white/70 mt-4 text-lg leading-relaxed animate-fadeInUp delay-100">
              {article.excerpt}
            </p>
            <div className="flex items-center gap-3 mt-6 animate-fadeInUp delay-200">
              <div className="w-8 h-8 bg-[#b40000] flex items-center justify-center shrink-0">
                <span className="text-white font-black text-xs">
                  {article.author.charAt(0)}
                </span>
              </div>
              <div>
                <p className="text-white font-bold text-sm">{article.author}</p>
                <p className="text-white/50 text-xs">
                  {article.date} · {article.readTime} de lecture
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="h-1 bg-[#b40000]" />

        {/* Article content */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            <div className="lg:col-span-2">
              <div className="prose prose-lg max-w-none">
                <p className="text-gray-700 leading-relaxed text-lg mb-5">{article.excerpt}</p>
                <p className="text-gray-600 leading-relaxed mb-5">
                  Le Mali connaît depuis quelques années une effervescence entrepreneuriale sans
                  précédent. Les jeunes entrepreneurs s&apos;emparent des outils numériques pour
                  créer des solutions adaptées aux défis locaux, qu&apos;il s&apos;agisse de
                  l&apos;accès aux services financiers, de l&apos;agriculture, de la santé ou de
                  l&apos;éducation.
                </p>
                <p className="text-gray-600 leading-relaxed mb-5">
                  Cette dynamique est portée par une jeunesse connectée, ambitieuse et ancrée
                  dans les réalités du terrain. Des hubs d&apos;innovation aux marchés digitaux,
                  l&apos;écosystème malien se structure progressivement pour offrir les conditions
                  propices à l&apos;émergence de champions nationaux et régionaux.
                </p>
                <blockquote className="border-l-4 border-[#b40000] pl-5 my-8 bg-[#f6f4f0] py-5 pr-5">
                  <p className="text-[#222222] font-black text-xl leading-relaxed italic">
                    &ldquo;L&apos;entrepreneuriat n&apos;est pas seulement une question d&apos;argent.
                    C&apos;est une façon de penser le changement social.&rdquo;
                  </p>
                </blockquote>
                <p className="text-gray-600 leading-relaxed mb-5">
                  Les défis restent nombreux : accès au financement, infrastructure numérique
                  insuffisante, environnement réglementaire perfectible. Mais les solutions
                  émergent, portées par des entrepreneurs déterminés qui voient dans chaque
                  obstacle une opportunité de créer de la valeur.
                </p>
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1 space-y-6">
              {/* Share */}
              <div className="bg-[#f6f4f0] p-5">
                <p className="text-xs font-black uppercase tracking-widest text-[#222222] mb-3">
                  Partager cet article
                </p>
                <div className="flex flex-col gap-2">
                  {[
                    { label: "X (Twitter)", href: `https://x.com/intent/tweet?text=${encodeURIComponent(article.title)}&url=${encodeURIComponent("https://tiakeda.ml/articles/" + article.slug)}` },
                    { label: "LinkedIn", href: `https://linkedin.com/sharing/share-offsite/?url=${encodeURIComponent("https://tiakeda.ml/articles/" + article.slug)}` },
                    { label: "WhatsApp", href: `https://wa.me/?text=${encodeURIComponent(article.title + " — https://tiakeda.ml/articles/" + article.slug)}` },
                  ].map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-bold text-[#222222] border border-[#222222] px-3 py-2 hover:bg-[#222222] hover:text-white transition-colors text-center"
                    >
                      {s.label} →
                    </a>
                  ))}
                </div>
              </div>

              {/* Community */}
              <div className="bg-[#b40000] p-5">
                <h3 className="text-white font-black uppercase mb-2 text-sm">
                  Rejoindre la communauté
                </h3>
                <p className="text-white/70 text-sm mb-4 leading-relaxed">
                  Suivez tiakeda. sur les réseaux sociaux pour ne rien manquer.
                </p>
                <div className="flex flex-wrap gap-2">
                  {["X", "Instagram", "LinkedIn", "Facebook"].map((s) => (
                    <a
                      key={s}
                      href={`https://${s === "X" ? "x.com" : s.toLowerCase() + ".com"}/tiakeda_media`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[10px] font-black uppercase text-white border border-white/30 px-3 py-1.5 hover:bg-white hover:text-[#b40000] transition-all"
                    >
                      {s}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Related articles */}
          {related.length > 0 && (
            <div className="mt-14 pt-10 border-t border-gray-100">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-1 h-6 bg-[#b40000]" />
                <h2 className="text-xl font-black uppercase tracking-wide text-[#222222]">
                  {isEntrepreneur ? "Autres portraits" : "Articles similaires"}
                </h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {related.map((a) => (
                  <ArticleCard key={a.id} article={a} />
                ))}
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
