import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import ArticleCard from "@/components/ArticleCard";
import SectionHeader from "@/components/SectionHeader";
import CategoryBadge from "@/components/CategoryBadge";
import { featuredArticle, articles, portraits, opportunities, events } from "@/lib/data";

const opportunityTypeColors: Record<string, string> = {
  Bourse: "bg-[#f6f4f0] text-[#222222] border border-[#222222]",
  Financement: "bg-[#b40000] text-white",
  "Appel à candidatures": "bg-[#222222] text-white",
  Programme: "bg-[#222222] text-white",
  Concours: "bg-[#b40000] text-white",
};

export default function Home() {
  return (
    <>
      <Header />

      <main className="flex-1">
        {/* HERO */}
        <HeroSection article={featuredArticle} />

        {/* TICKER */}
        <div className="bg-[#b40000] overflow-hidden py-2">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center gap-4">
            <span className="text-white text-xs font-black uppercase tracking-widest shrink-0">
              En bref
            </span>
            <div className="flex gap-8 overflow-x-auto scrollbar-hide">
              {articles.slice(0, 3).map((a) => (
                <Link
                  key={a.id}
                  href={`/articles/${a.slug}`}
                  className="text-white/90 text-xs font-medium whitespace-nowrap hover:text-white transition-colors"
                >
                  {a.title}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* MAIN CONTENT */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {/* LEFT: Main articles */}
            <div className="lg:col-span-2">
              {/* ACTUALITÉ */}
              <section className="mb-12">
                <SectionHeader title="Actualité" href="/actualite" />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {articles.slice(0, 4).map((article) => (
                    <ArticleCard key={article.id} article={article} />
                  ))}
                </div>
              </section>

              {/* PORTRAITS */}
              <section className="mb-12">
                <SectionHeader title="Portraits" href="/portraits" />
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                  {portraits.map((portrait) => (
                    <Link
                      key={portrait.id}
                      href={`/articles/${portrait.slug}`}
                      className="group block"
                    >
                      <div
                        className="w-full aspect-square mb-3 flex items-end p-4"
                        style={{ backgroundColor: portrait.bgColor }}
                      >
                        <div>
                          <CategoryBadge category={portrait.category} />
                        </div>
                      </div>
                      <h3 className="font-black text-[#222222] text-sm leading-snug line-clamp-2 group-hover:text-[#b40000] transition-colors">
                        {portrait.title}
                      </h3>
                      <p className="text-xs text-gray-400 mt-1">
                        {portrait.author} · {portrait.date}
                      </p>
                    </Link>
                  ))}
                </div>
              </section>

              {/* OPPORTUNITÉS */}
              <section className="mb-12">
                <SectionHeader title="Opportunités" href="/opportunites" />
                <div className="space-y-0 border border-gray-100">
                  {opportunities.map((opp, i) => (
                    <div
                      key={opp.id}
                      className={`p-5 flex flex-col sm:flex-row gap-4 ${i % 2 === 0 ? "bg-[#f6f4f0]" : "bg-white"}`}
                    >
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <span
                            className={`text-xs font-black uppercase tracking-widest px-2 py-0.5 ${opportunityTypeColors[opp.type]}`}
                          >
                            {opp.type}
                          </span>
                          {opp.amount && (
                            <span className="text-xs font-bold text-[#b40000]">
                              {opp.amount}
                            </span>
                          )}
                        </div>
                        <h3 className="font-black text-[#222222] text-base leading-snug">
                          {opp.title}
                        </h3>
                        <p className="text-sm text-gray-500 mt-1">{opp.organization}</p>
                        <p className="text-sm text-gray-600 mt-2 line-clamp-2">{opp.description}</p>
                      </div>
                      <div className="flex sm:flex-col items-center sm:items-end justify-between gap-2 shrink-0">
                        <div className="text-right">
                          <p className="text-xs text-gray-400 font-medium uppercase">Deadline</p>
                          <p className="text-sm font-black text-[#b40000]">{opp.deadline}</p>
                        </div>
                        <Link
                          href="/opportunites"
                          className="text-xs font-black uppercase tracking-wide text-[#222222] border border-[#222222] px-3 py-1.5 hover:bg-[#222222] hover:text-white transition-colors"
                        >
                          Postuler →
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            </div>

            {/* RIGHT SIDEBAR */}
            <div className="lg:col-span-1 space-y-10">
              {/* AGENDA / EVENTS */}
              <section>
                <SectionHeader title="Agenda" href="/agenda" />
                <div className="space-y-0">
                  {events.map((event) => (
                    <div
                      key={event.id}
                      className="border-b border-gray-100 py-4 last:border-0"
                    >
                      <div className="flex gap-3">
                        <div className="w-1 bg-[#b40000] shrink-0 self-stretch" />
                        <div>
                          <span className="text-xs font-black uppercase tracking-widest text-[#b40000]">
                            {event.type}
                          </span>
                          <h3 className="font-black text-[#222222] text-sm leading-snug mt-0.5 line-clamp-2">
                            {event.title}
                          </h3>
                          <p className="text-xs text-gray-500 mt-1">
                            📅 {event.date}
                          </p>
                          <p className="text-xs text-gray-500">
                            📍 {event.location}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <Link
                  href="/agenda"
                  className="block mt-4 text-center bg-[#222222] text-white text-xs font-black uppercase tracking-wide py-3 hover:bg-[#b40000] transition-colors"
                >
                  Voir tous les événements
                </Link>
              </section>

              {/* NEWSLETTER BOX */}
              <section className="bg-[#b40000] p-6">
                <h3 className="text-white font-black text-lg uppercase leading-tight mb-2">
                  La newsletter entrepreneuriat
                </h3>
                <p className="text-white/80 text-sm mb-4">
                  Chaque lundi, l&apos;essentiel de l&apos;écosystème malien dans votre boite mail.
                </p>
                <form className="flex flex-col gap-2">
                  <input
                    type="email"
                    placeholder="votre@email.com"
                    className="bg-white/10 border border-white/30 text-white placeholder-white/50 px-4 py-2.5 text-sm focus:outline-none focus:border-white"
                  />
                  <button
                    type="submit"
                    className="bg-white text-[#b40000] text-sm font-black uppercase py-2.5 hover:bg-[#f6f4f0] transition-colors tracking-wide"
                  >
                    S&apos;abonner gratuitement
                  </button>
                </form>
              </section>

              {/* LATEST in sidebar */}
              <section>
                <SectionHeader title="À lire aussi" />
                {articles.slice(4).map((article) => (
                  <ArticleCard key={article.id} article={article} variant="compact" />
                ))}
              </section>
            </div>
          </div>
        </div>

        {/* BOTTOM STRIP */}
        <div className="bg-[#f6f4f0] border-t border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-black text-[#222222] uppercase tracking-wide">
                Explorez tiakeda<span className="text-[#b40000]">.</span>
              </h2>
              <p className="text-gray-500 mt-2">Toutes nos rubriques pour rester connecté à l&apos;écosystème malien</p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
              {[
                { href: "/actualite", label: "Actualité", desc: "Les dernières news" },
                { href: "/opportunites", label: "Opportunités", desc: "Bourses & financements" },
                { href: "/evenements", label: "Événements", desc: "Salons & forums" },
                { href: "/portraits", label: "Portraits", desc: "Entrepreneurs inspirants" },
                { href: "/agenda", label: "Agenda", desc: "Ne rien manquer" },
              ].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group bg-white border border-gray-200 p-4 hover:border-[#b40000] hover:bg-[#b40000] transition-colors text-center"
                >
                  <p className="font-black text-[#222222] uppercase text-sm group-hover:text-white transition-colors">
                    {item.label}
                  </p>
                  <p className="text-xs text-gray-400 mt-1 group-hover:text-white/80 transition-colors">
                    {item.desc}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
