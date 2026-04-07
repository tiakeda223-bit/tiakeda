import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { events } from "@/lib/data";

export const metadata = {
  title: "Événements | tiakeda.",
  description: "Les événements de l'entrepreneuriat malien : forums, salons, ateliers et conférences.",
};

const eventTypeColors: Record<string, string> = {
  Conférence: "bg-[#b40000] text-white",
  Forum: "bg-[#222222] text-white",
  Atelier: "bg-[#f6f4f0] text-[#222222] border border-[#222222]",
  Salon: "bg-[#b40000] text-white",
};

export default function EvenementsPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <div className="bg-[#222222] py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-1 h-8 bg-[#b40000]" />
              <h1 className="text-3xl font-black text-white uppercase tracking-wide">Événements</h1>
            </div>
            <p className="text-white/50 ml-4">
              Forums, salons, ateliers et conférences de l&apos;écosystème entrepreneurial malien
            </p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {events.map((event) => (
              <div
                key={event.id}
                className="border border-gray-100 overflow-hidden hover:border-[#b40000] transition-colors group"
              >
                {/* Color header */}
                <div className="bg-[#222222] p-5 flex items-end justify-between">
                  <span
                    className={`text-xs font-black uppercase tracking-widest px-2 py-0.5 ${eventTypeColors[event.type] || "bg-[#b40000] text-white"}`}
                  >
                    {event.type}
                  </span>
                  <div className="text-right">
                    <p className="text-white/40 text-xs uppercase font-bold">Date</p>
                    <p className="text-white font-black text-sm">{event.date}</p>
                  </div>
                </div>

                <div className="p-5 bg-white">
                  <h3 className="font-black text-[#222222] text-lg leading-snug mb-2 group-hover:text-[#b40000] transition-colors">
                    {event.title}
                  </h3>
                  <p className="text-sm font-bold text-[#b40000] mb-3">📍 {event.location}</p>
                  <p className="text-sm text-gray-600 leading-relaxed mb-5">{event.description}</p>
                  <a
                    href="#"
                    className="inline-block bg-[#b40000] text-white text-xs font-black uppercase px-5 py-2.5 hover:bg-[#8a0000] transition-colors tracking-wide"
                  >
                    S&apos;inscrire →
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
