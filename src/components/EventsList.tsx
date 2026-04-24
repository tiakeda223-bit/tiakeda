"use client";

import { useState, useCallback } from "react";
import type { Event } from "@/lib/data";
import Modal from "./Modal";
import FadeIn from "./FadeIn";

const eventTypeColors: Record<string, string> = {
  Conférence: "#b40000",
  Forum: "#222222",
  Atelier: "#1a3a1a",
  Salon: "#2d1a4a",
  Masterclass: "#1a2d4a",
};

function ContactInfo({ contact }: { contact: string }) {
  if (contact.includes("@")) {
    return (
      <a href={`mailto:${contact}`} className="text-sm text-[#b40000] hover:underline font-bold">
        ✉ {contact}
      </a>
    );
  }
  return (
    <a href={`tel:${contact.replace(/\s/g, "")}`} className="text-sm text-[#b40000] hover:underline font-bold">
      📞 {contact}
    </a>
  );
}

interface Props {
  events: Event[];
}

export default function EventsList({ events }: Props) {
  const [selected, setSelected] = useState<Event | null>(null);
  const onClose = useCallback(() => setSelected(null), []);

  return (
    <>
      <div className="space-y-4">
        {events.map((event, i) => {
          const bg = eventTypeColors[event.type] ?? "#222222";
          return (
            <FadeIn key={event.id} delay={i * 60}>
              <button
                onClick={() => setSelected(event)}
                className="w-full text-left flex flex-col sm:flex-row gap-0 border border-gray-100 overflow-hidden hover:border-[#b40000] transition-colors group cursor-pointer"
              >
                {/* Date block */}
                <div
                  className="sm:w-32 flex-shrink-0 flex flex-col items-center justify-center py-5 px-4"
                  style={{ backgroundColor: i % 2 === 0 ? "#222222" : "#b40000" }}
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
                <div className="flex-1 p-5 bg-white flex items-start justify-between gap-4">
                  <div className="flex-1 text-left">
                    <span
                      className="inline-block text-xs font-black uppercase tracking-widest px-2 py-0.5 bg-[#f6f4f0] text-[#222222] border border-gray-200 mb-2"
                    >
                      {event.type}
                    </span>
                    <h3 className="font-black text-[#222222] text-lg leading-snug group-hover:text-[#b40000] transition-colors">
                      {event.title}
                    </h3>
                    <p className="text-sm font-bold mt-1" style={{ color: bg }}>
                      📍 {event.location}
                    </p>
                    <p className="text-sm text-gray-600 mt-2 leading-relaxed line-clamp-2">{event.description}</p>
                  </div>
                  <span className="shrink-0 text-xs font-black uppercase tracking-widest text-[#222222] border border-[#222222] px-3 py-2 group-hover:bg-[#b40000] group-hover:border-[#b40000] group-hover:text-white transition-colors hidden sm:block">
                    Voir plus →
                  </span>
                </div>
              </button>
            </FadeIn>
          );
        })}
      </div>

      {/* Modal */}
      <Modal open={!!selected} onClose={onClose}>
        {selected && (() => {
          const bg = eventTypeColors[selected.type] ?? "#222222";
          return (
            <>
              <div
                className="flex items-center justify-between p-5 border-b border-gray-100"
                style={{ backgroundColor: bg }}
              >
                <div>
                  <span className="text-white text-xs font-black uppercase tracking-widest">{selected.type}</span>
                  <p className="text-white/70 text-sm font-bold mt-0.5">{selected.date}</p>
                </div>
                <button
                  onClick={onClose}
                  className="text-white/70 hover:text-white transition-colors text-3xl leading-none shrink-0 ml-3"
                  aria-label="Fermer"
                >
                  ×
                </button>
              </div>
              <div className="p-6">
                <h2 className="font-black text-[#222222] text-xl leading-snug mb-2">{selected.title}</h2>
                <p className="text-sm font-bold mb-5" style={{ color: bg }}>
                  📍 {selected.location}
                </p>
                <p className="text-sm text-gray-600 leading-relaxed mb-6">{selected.description}</p>
                <div className="border-t border-gray-100 pt-5 flex flex-col gap-3">
                  {selected.link && (
                    <a
                      href={selected.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block bg-[#222222] text-white text-xs font-black uppercase tracking-widest px-6 py-3 hover:bg-[#b40000] transition-colors w-fit"
                    >
                      Voir plus d&apos;infos →
                    </a>
                  )}
                  {selected.contact && <ContactInfo contact={selected.contact} />}
                </div>
              </div>
            </>
          );
        })()}
      </Modal>
    </>
  );
}
