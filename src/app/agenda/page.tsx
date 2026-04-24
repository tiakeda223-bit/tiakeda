import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { events } from "@/lib/data";

export const metadata = {
  title: "Agenda | tiakeda.",
  description: "L'agenda des événements entrepreneuriaux au Mali.",
};

export default function AgendaPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <div className="bg-[#222222] py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-1 h-8 bg-[#b40000]" />
              <h1 className="text-3xl font-black text-white uppercase tracking-wide">Agenda</h1>
            </div>
            <p className="text-white/50 ml-4">
              Ne manquez aucun événement de l&apos;écosystème entrepreneurial malien
            </p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
          <div className="space-y-0">
            {events.map((event, i) => (
              <div
                key={event.id}
                className={`flex flex-col sm:flex-row gap-0 border border-gray-100 mb-4 overflow-hidden hover:border-[#b40000] transition-colors group`}
              >
                {/* Date block */}
                <div
                  className={`sm:w-32 flex-shrink-0 flex flex-col items-center justify-center py-5 px-4 ${i % 2 === 0 ? "bg-[#222222]" : "bg-[#b40000]"}`}
                >
                  <span className="text-white/70 text-xs font-bold uppercase tracking-widest">
                    {event.date.split(" ")[0]}
                  </span>
                  <span className="text-white font-black text-2xl leading-tight">
                    {event.date.split(" ")[2] || event.date.split(" ")[1]}
                  </span>
                  <span className="text-white/70 text-xs font-bold">
                    {event.date.split(" ")[3] || event.date.split(" ")[2]}
                  </span>
                </div>

                {/* Content */}
                <div className="flex-1 p-5 bg-white">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <span className="inline-block text-xs font-black uppercase tracking-widest px-2 py-0.5 bg-[#f6f4f0] text-[#222222] border border-gray-200 mb-2">
                        {event.type}
                      </span>
                      <h3 className="font-black text-[#222222] text-lg leading-snug group-hover:text-[#b40000] transition-colors">
                        {event.title}
                      </h3>
                      <p className="text-sm text-[#b40000] font-bold mt-1">📍 {event.location}</p>
                      <p className="text-sm text-gray-600 mt-2 leading-relaxed">{event.description}</p>
                    </div>
                    <div className="flex flex-col gap-1.5 items-end shrink-0">
                      {event.link && (
                        <a
                          href={event.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs font-black uppercase tracking-widest text-[#222222] border border-[#222222] px-4 py-2 hover:bg-[#222222] hover:text-white transition-colors whitespace-nowrap"
                        >
                          Voir plus d&apos;infos →
                        </a>
                      )}
                      {event.contact && (
                        <a
                          href={`mailto:${event.contact}`}
                          className="text-xs font-bold text-gray-400 hover:text-[#b40000] transition-colors"
                        >
                          ✉ {event.contact}
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Submit event CTA */}
          <div className="mt-10 bg-[#f6f4f0] p-8 text-center">
            <h3 className="font-black text-[#222222] text-xl uppercase mb-2">
              Vous organisez un événement ?
            </h3>
            <p className="text-gray-600 mb-5">
              Partagez-le avec la communauté entrepreneuriale malienne. C&apos;est gratuit.
            </p>
            <a
              href="/contact"
              className="inline-block bg-[#b40000] text-white font-black uppercase px-8 py-3 hover:bg-[#8a0000] transition-colors tracking-wide"
            >
              Soumettre un événement →
            </a>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
