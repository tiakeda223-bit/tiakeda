import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import SectionHeader from "@/components/SectionHeader";
import EntrepreneurCarousel from "@/components/EntrepreneurCarousel";
import { featuredArticle, entrepreneurs, opportunities, events } from "@/lib/data";

const opportunityTypeColors: Record<string, string> = {
  Bourse: "bg-[#f6f4f0] text-[#222222] border border-[#222222]",
  Financement: "bg-[#b40000] text-white",
  "Appel à candidatures": "bg-[#222222] text-white",
  Programme: "bg-[#222222] text-white",
  Concours: "bg-[#b40000] text-white",
};

const eventTypeColors: Record<string, string> = {
  Conférence: "bg-[#b40000]",
  Forum: "bg-[#222222]",
  Atelier: "bg-[#1a3a1a]",
  Salon: "bg-[#2d1a4a]",
  Masterclass: "bg-[#1a2d4a]",
};

export default function Home() {
  return (
    <>
      <Header />

      <main className="flex-1">
        {/* ── HERO : Entrepreneur à la une ── */}
        <HeroSection article={featuredArticle} label="L'entrepreneur à la une" />

        {/* ── TICKER ── */}
        <div className="bg-[#b40000] overflow-hidden py-2.5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center gap-6">
            <span className="text-white text-[10px] font-black uppercase tracking-[0.25em] shrink-0 border border-white/30 px-2 py-0.5">
              En bref
            </span>
            <div className="flex gap-8 overflow-x-auto scrollbar-hide">
              {entrepreneurs.slice(0, 4).map((e) => (
                <Link
                  key={e.id}
                  href={`/articles/${e.slug}`}
                  className="text-white/80 text-xs font-bold whitespace-nowrap hover:text-white transition-colors"
                >
                  {e.title}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* ── OPPORTUNITÉS ── */}
        <section className="border-b border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
            <SectionHeader title="Opportunités" href="/opportunites" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-0 border border-gray-100">
              {opportunities.map((opp, i) => (
                <div
                  key={opp.id}
                  className={`p-6 flex flex-col gap-3 border-b border-r border-gray-100 hover:bg-[#f6f4f0] transition-colors group ${
                    i % 2 === 0 ? "" : "md:border-r-0"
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
                  <div>
                    <h3 className="font-black text-[#222222] text-base leading-snug group-hover:text-[#b40000] transition-colors">
                      {opp.title}
                    </h3>
                    <p className="text-xs font-bold text-gray-400 mt-1">{opp.organization}</p>
                    <p className="text-sm text-gray-600 mt-2 leading-relaxed line-clamp-2">
                      {opp.description}
                    </p>
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t border-gray-100 mt-auto">
                    <div>
                      <p className="text-[10px] text-gray-400 uppercase font-black tracking-widest">
                        Deadline
                      </p>
                      <p className="text-sm font-black text-[#b40000]">{opp.deadline}</p>
                    </div>
                    <Link
                      href="/opportunites"
                      className="text-xs font-black uppercase tracking-wide text-[#222222] border border-[#222222] px-4 py-2 hover:bg-[#b40000] hover:text-white hover:border-[#b40000] transition-colors"
                    >
                      Postuler →
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── AGENDA ── */}
        <section className="bg-[#f6f4f0] border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
            <SectionHeader title="Agenda" href="/agenda" />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {events.map((event) => {
                const colorClass = eventTypeColors[event.type] ?? "bg-[#222222]";
                return (
                  <div
                    key={event.id}
                    className="bg-white border border-gray-100 overflow-hidden hover:border-[#b40000] transition-colors group"
                  >
                    {/* Colored top bar */}
                    <div className={`${colorClass} px-4 py-3 flex items-center justify-between`}>
                      <span className="text-white text-[10px] font-black uppercase tracking-widest">
                        {event.type}
                      </span>
                      <span className="text-white/70 text-[10px] font-bold">{event.date}</span>
                    </div>
                    <div className="p-4">
                      <h3 className="font-black text-[#222222] text-sm leading-snug group-hover:text-[#b40000] transition-colors line-clamp-2">
                        {event.title}
                      </h3>
                      <p className="text-xs text-[#b40000] font-bold mt-2">📍 {event.location}</p>
                      <p className="text-xs text-gray-500 mt-2 leading-relaxed line-clamp-2">
                        {event.description}
                      </p>
                      <Link
                        href="/agenda"
                        className="inline-block mt-4 text-xs font-black uppercase tracking-wide text-[#222222] border border-[#222222] px-3 py-1.5 hover:bg-[#222222] hover:text-white transition-colors"
                      >
                        Participer →
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="mt-6 text-center">
              <Link
                href="/agenda"
                className="inline-block bg-[#222222] text-white text-xs font-black uppercase tracking-widest px-8 py-3 hover:bg-[#b40000] transition-colors"
              >
                Voir tous les événements
              </Link>
            </div>
          </div>
        </section>

        {/* ── CAROUSEL ENTREPRENEURS ── */}
        <section className="border-b border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
            <SectionHeader title="Entrepreneurs" href="/entrepreneur" viewAllLabel="Voir tous →" />
            <EntrepreneurCarousel entrepreneurs={entrepreneurs} />
          </div>
        </section>

        {/* ── NEWSLETTER CTA ── */}
        <section className="bg-[#b40000]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="flex-1 text-center md:text-left">
                <h2 className="text-white font-black text-2xl md:text-3xl uppercase leading-tight">
                  La newsletter<br />entrepreneuriat Mali
                </h2>
                <p className="text-white/70 mt-3 text-sm leading-relaxed">
                  Chaque lundi, l&apos;essentiel de l&apos;écosystème malien — opportunités,
                  portraits, événements — dans votre boite mail.
                </p>
              </div>
              <form className="flex flex-col sm:flex-row gap-0 w-full md:w-auto md:min-w-[420px]">
                <input
                  type="email"
                  placeholder="votre@email.com"
                  className="flex-1 bg-white/10 border border-white/30 text-white placeholder-white/50 px-5 py-3.5 text-sm focus:outline-none focus:border-white"
                />
                <button
                  type="submit"
                  className="bg-white text-[#b40000] text-sm font-black uppercase px-6 py-3.5 hover:bg-[#f6f4f0] transition-colors tracking-widest whitespace-nowrap"
                >
                  S&apos;abonner
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
