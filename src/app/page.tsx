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
import HomepageOpportunities from "@/components/HomepageOpportunities";
import HomepageAgenda from "@/components/HomepageAgenda";
import { featuredArticle, entrepreneurs, opportunities, events, articles, socialLinks } from "@/lib/data";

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
            <HomepageOpportunities opportunities={opportunities} />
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
            <HomepageAgenda events={events} />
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
            <div className="flex flex-wrap justify-center gap-3 mb-6">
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
            <div className="text-center">
              <Link
                href="/communaute"
                className="inline-block bg-white text-[#b40000] font-black uppercase text-xs tracking-widest px-8 py-3.5 hover:bg-[#222222] hover:text-white transition-colors"
              >
                Rejoindre la newsletter →
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <BackToTop />
    </>
  );
}
