import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import SectionHeader from "@/components/SectionHeader";
import EntrepreneurCarousel from "@/components/EntrepreneurCarousel";
import ArticleCard from "@/components/ArticleCard";
import Ticker from "@/components/Ticker";
import FadeIn from "@/components/FadeIn";
import BackToTop from "@/components/BackToTop";
import { featuredArticle, entrepreneurs, opportunities, events, articles, socialLinks } from "@/lib/data";

const opportunityTypeColors: Record<string, string> = {
  Bourse: "bg-[#f6f4f0] text-[#222222] border border-[#222222]",
  Financement: "bg-[#b40000] text-white",
  "Appel à candidatures": "bg-[#222222] text-white",
  Programme: "bg-[#1a3a1a] text-white",
  Concours: "bg-[#b40000] text-white",
};

const eventTypeColors: Record<string, string> = {
  Conférence: "#b40000",
  Forum: "#222222",
  Atelier: "#1a3a1a",
  Salon: "#2d1a4a",
  Masterclass: "#1a2d4a",
};

export default function Home() {
  return (
    <>
      <Header />

      <main className="flex-1">
        {/* ── HERO : Entrepreneur à la une ── */}
        <HeroSection article={featuredArticle} label="L'entrepreneur à la une" />

        {/* ── TICKER ── */}
        <Ticker items={entrepreneurs.map((e) => ({ title: e.title, slug: e.slug }))} />

        {/* ── BANDEAU RS ── */}
        <div className="bg-[#222222] border-b border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-center gap-4 justify-between">
            <p className="text-white text-sm font-black uppercase tracking-wide text-center sm:text-left">
              Suivis par plus de{" "}
              <span className="text-[#b40000]">10 000 abonnés</span>{" "}
              sur les réseaux sociaux
            </p>
            <div className="flex gap-2 flex-wrap justify-center">
              {socialLinks.map((s) => (
                <a
                  key={s.short}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[10px] font-black uppercase tracking-widest text-white/60 border border-white/20 px-3 py-1.5 hover:bg-[#b40000] hover:border-[#b40000] hover:text-white transition-all"
                >
                  {s.short}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* ── ACTUALITÉ ── */}
        <section className="border-b border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
            <FadeIn>
              <SectionHeader title="Actualité" href="/actualite" />
            </FadeIn>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {articles.slice(0, 4).map((article, i) => (
                <FadeIn key={article.id} delay={i * 80}>
                  <ArticleCard article={article} />
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* ── OPPORTUNITÉS ── */}
        <section className="bg-[#f6f4f0] border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
            <FadeIn>
              <SectionHeader title="Opportunités" href="/opportunites" />
            </FadeIn>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-0 border border-gray-200">
              {opportunities.map((opp, i) => (
                <FadeIn key={opp.id} delay={i * 70}>
                  <div
                    className={`p-6 flex flex-col gap-3 border-b border-r border-gray-200 h-full card-lift bg-white group ${
                      i % 2 !== 0 ? "md:border-r-0" : ""
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <span
                        className={`text-[10px] font-black uppercase tracking-widest px-2 py-0.5 shrink-0 ${opportunityTypeColors[opp.type]}`}
                      >
                        {opp.type}
                      </span>
                      {opp.amount && (
                        <span className="text-sm font-black text-[#b40000] shrink-0">
                          {opp.amount}
                        </span>
                      )}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-black text-[#222222] text-base leading-snug group-hover:text-[#b40000] transition-colors">
                        {opp.title}
                      </h3>
                      <p className="text-xs font-bold text-gray-400 mt-1">{opp.organization}</p>
                      <p className="text-sm text-gray-600 mt-2 leading-relaxed line-clamp-2">
                        {opp.description}
                      </p>
                    </div>
                    <div className="pt-3 border-t border-gray-100 flex items-end justify-between gap-4">
                      <div>
                        <p className="text-[10px] text-gray-400 uppercase font-black tracking-widest">
                          Date limite
                        </p>
                        <p className="text-sm font-black text-[#b40000] mt-0.5">{opp.deadline}</p>
                      </div>
                      {/* Voir plus d'infos */}
                      <div className="flex flex-col gap-1.5 items-end shrink-0">
                        {opp.link && (
                          <a
                            href={opp.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[10px] font-black uppercase tracking-widest text-[#222222] border border-[#222222] px-3 py-1.5 hover:bg-[#222222] hover:text-white transition-colors whitespace-nowrap"
                          >
                            Voir plus d&apos;infos →
                          </a>
                        )}
                        {opp.contact && (
                          <a
                            href={`mailto:${opp.contact}`}
                            className="text-[10px] font-bold text-gray-400 hover:text-[#b40000] transition-colors"
                          >
                            ✉ {opp.contact}
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
            <div className="mt-6 text-center">
              <Link
                href="/opportunites"
                className="inline-block bg-[#222222] text-white text-xs font-black uppercase tracking-widest px-8 py-3 hover:bg-[#b40000] transition-colors"
              >
                Toutes les opportunités →
              </Link>
            </div>
          </div>
        </section>

        {/* ── AGENDA ── */}
        <section className="border-b border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
            <FadeIn>
              <SectionHeader title="Agenda" href="/agenda" />
            </FadeIn>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {events.map((event, i) => {
                const bg = eventTypeColors[event.type] ?? "#222222";
                return (
                  <FadeIn key={event.id} delay={i * 70}>
                    <div className="bg-white border border-gray-100 overflow-hidden group card-lift h-full flex flex-col">
                      <div
                        className="px-4 py-3 flex items-center justify-between"
                        style={{ backgroundColor: bg }}
                      >
                        <span className="text-white text-[10px] font-black uppercase tracking-widest">
                          {event.type}
                        </span>
                        <span className="text-white/70 text-[10px] font-bold">{event.date}</span>
                      </div>
                      <div className="p-4 flex-1 flex flex-col">
                        <h3 className="font-black text-[#222222] text-sm leading-snug group-hover:text-[#b40000] transition-colors line-clamp-2">
                          {event.title}
                        </h3>
                        <p className="text-xs font-bold mt-2" style={{ color: bg }}>
                          📍 {event.location}
                        </p>
                        <p className="text-xs text-gray-500 mt-2 leading-relaxed line-clamp-3 flex-1">
                          {event.description}
                        </p>
                        {/* Voir plus d'infos */}
                        <div className="mt-4 pt-3 border-t border-gray-100 flex flex-col gap-1.5">
                          {event.link && (
                            <a
                              href={event.link}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-[10px] font-black uppercase tracking-widest text-[#222222] border border-[#222222] px-3 py-1.5 hover:bg-[#222222] hover:text-white transition-colors text-center"
                            >
                              Voir plus d&apos;infos →
                            </a>
                          )}
                          {event.contact && (
                            <a
                              href={`mailto:${event.contact}`}
                              className="text-[10px] font-bold text-gray-400 hover:text-[#b40000] transition-colors text-center"
                            >
                              ✉ {event.contact}
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </FadeIn>
                );
              })}
            </div>
            <div className="mt-8 text-center">
              <Link
                href="/agenda"
                className="inline-block bg-[#222222] text-white text-xs font-black uppercase tracking-widest px-8 py-3 hover:bg-[#b40000] transition-colors"
              >
                Voir tous les événements →
              </Link>
            </div>
          </div>
        </section>

        {/* ── CAROUSEL ENTREPRENEURS ── */}
        <section className="bg-[#f6f4f0] border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
            <FadeIn>
              <SectionHeader title="Entrepreneurs" href="/entrepreneur" viewAllLabel="Voir tous →" />
            </FadeIn>
            <EntrepreneurCarousel entrepreneurs={entrepreneurs} />
          </div>
        </section>

        {/* ── REJOINDRE LA COMMUNAUTÉ ── */}
        <section className="bg-[#b40000]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
            <div className="text-center mb-10">
              <p className="text-white/50 text-[10px] font-black uppercase tracking-[0.3em] mb-3">
                — Communauté tiakeda.
              </p>
              <h2 className="text-white font-black text-3xl md:text-4xl uppercase leading-tight">
                Rejoindre la communauté
              </h2>
              <p className="text-white/60 mt-4 text-sm leading-relaxed max-w-lg mx-auto">
                Suivez tiakeda. sur les réseaux sociaux pour recevoir les derniers portraits
                d&apos;entrepreneurs, opportunités et événements de l&apos;écosystème malien.
              </p>
            </div>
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
