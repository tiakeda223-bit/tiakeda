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

export default function HomepageAgenda({ events }: { events: Event[] }) {
  const [selected, setSelected] = useState<Event | null>(null);
  const onClose = useCallback(() => setSelected(null), []);

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {events.map((event, i) => {
          const bg = eventTypeColors[event.type] ?? "#222222";
          return (
            <FadeIn key={event.id} delay={i * 70}>
              <button
                onClick={() => setSelected(event)}
                className="w-full text-left bg-white border border-gray-100 overflow-hidden group card-lift h-full flex flex-col cursor-pointer hover:border-[#b40000] transition-colors"
              >
                <div className="px-4 py-3 flex items-center justify-between" style={{ backgroundColor: bg }}>
                  <span className="text-white text-[10px] font-black uppercase tracking-widest">{event.type}</span>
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
                  <div className="mt-4 pt-3 border-t border-gray-100">
                    <span className="text-[10px] font-black uppercase tracking-widest text-[#222222] border border-[#222222] px-3 py-1.5 group-hover:bg-[#b40000] group-hover:border-[#b40000] group-hover:text-white transition-colors">
                      Voir plus d&apos;infos →
                    </span>
                  </div>
                </div>
              </button>
            </FadeIn>
          );
        })}
      </div>

      <Modal open={!!selected} onClose={onClose}>
        {selected && (() => {
          const bg = eventTypeColors[selected.type] ?? "#222222";
          return (
            <>
              <div className="flex items-center justify-between p-5" style={{ backgroundColor: bg }}>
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
                <p className="text-sm font-bold mb-5" style={{ color: bg }}>📍 {selected.location}</p>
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
