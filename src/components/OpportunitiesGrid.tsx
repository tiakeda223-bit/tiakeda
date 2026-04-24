"use client";

import { useState, useCallback } from "react";
import type { Opportunity } from "@/lib/data";
import Modal from "./Modal";
import FadeIn from "./FadeIn";

const typeColors: Record<string, string> = {
  Bourse: "bg-[#f6f4f0] text-[#222222] border border-[#222222]",
  Financement: "bg-[#b40000] text-white",
  "Appel à candidatures": "bg-[#222222] text-white",
  Programme: "bg-[#1a2d4a] text-white",
  Concours: "bg-[#b40000] text-white",
};

const FILTERS = ["Tous", "Financement", "Bourse", "Programme", "Concours", "Appel à candidatures"] as const;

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
  opportunities: Opportunity[];
}

export default function OpportunitiesGrid({ opportunities }: Props) {
  const [active, setActive] = useState("Tous");
  const [selected, setSelected] = useState<Opportunity | null>(null);
  const onClose = useCallback(() => setSelected(null), []);

  const filtered = active === "Tous" ? opportunities : opportunities.filter((o) => o.type === active);

  return (
    <>
      {/* Filter bar */}
      <div className="flex flex-wrap gap-2 mb-8">
        {FILTERS.map((f) => (
          <button
            key={f}
            onClick={() => setActive(f)}
            className={`text-xs font-black uppercase tracking-widest px-4 py-2 border transition-colors ${
              f === active
                ? "bg-[#b40000] text-white border-[#b40000]"
                : "bg-white text-[#222222] border-gray-200 hover:border-[#222222]"
            }`}
          >
            {f}
            <span className={`ml-1.5 text-[10px] ${f === active ? "text-white/70" : "text-gray-400"}`}>
              {f === "Tous" ? opportunities.length : opportunities.filter((o) => o.type === f).length}
            </span>
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filtered.map((opp, i) => (
          <FadeIn key={opp.id} delay={i * 60}>
            <button
              onClick={() => setSelected(opp)}
              className="w-full text-left border border-gray-100 p-6 hover:border-[#b40000] transition-colors bg-white group cursor-pointer card-lift h-full flex flex-col"
            >
              <div className="flex items-start justify-between gap-3 mb-3">
                <span className={`text-xs font-black uppercase tracking-widest px-2 py-0.5 shrink-0 ${typeColors[opp.type]}`}>
                  {opp.type}
                </span>
                {opp.amount && (
                  <span className="text-sm font-black text-[#b40000] shrink-0">{opp.amount}</span>
                )}
              </div>
              <h3 className="font-black text-[#222222] text-lg leading-snug mb-1 group-hover:text-[#b40000] transition-colors flex-1">
                {opp.title}
              </h3>
              <p className="text-sm font-bold text-gray-400 mb-3">{opp.organization}</p>
              <p className="text-sm text-gray-600 leading-relaxed mb-4 line-clamp-2">{opp.description}</p>
              <div className="flex items-center justify-between pt-4 border-t border-gray-100 mt-auto">
                <div>
                  <p className="text-xs text-gray-400 uppercase font-bold">Date limite</p>
                  <p className="text-sm font-black text-[#b40000]">{opp.deadline}</p>
                </div>
                <span className="text-xs font-black uppercase tracking-widest text-[#222222] border border-[#222222] px-4 py-2 group-hover:bg-[#b40000] group-hover:border-[#b40000] group-hover:text-white transition-colors">
                  Voir plus →
                </span>
              </div>
            </button>
          </FadeIn>
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="text-center text-gray-400 py-16 font-bold text-sm">
          Aucune opportunité dans cette catégorie.
        </p>
      )}

      {/* Modal */}
      <Modal open={!!selected} onClose={onClose}>
        {selected && (
          <>
            <div className="flex items-center justify-between p-5 border-b border-gray-100 bg-[#f6f4f0]">
              <div className="flex items-center gap-3 flex-wrap">
                <span className={`text-xs font-black uppercase tracking-widest px-2 py-0.5 ${typeColors[selected.type]}`}>
                  {selected.type}
                </span>
                {selected.amount && (
                  <span className="text-base font-black text-[#b40000]">{selected.amount}</span>
                )}
              </div>
              <button
                onClick={onClose}
                className="text-gray-400 hover:text-[#222222] transition-colors text-3xl leading-none shrink-0 ml-3"
                aria-label="Fermer"
              >
                ×
              </button>
            </div>
            <div className="p-6">
              <h2 className="font-black text-[#222222] text-xl leading-snug mb-1">{selected.title}</h2>
              <p className="text-sm font-bold text-gray-400 mb-5">{selected.organization}</p>
              <p className="text-sm text-gray-600 leading-relaxed mb-6">{selected.description}</p>
              <div className="border-t border-gray-100 pt-5 space-y-4">
                <div>
                  <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-1">
                    Date limite de candidature
                  </p>
                  <p className="text-lg font-black text-[#b40000]">{selected.deadline}</p>
                </div>
                <div className="flex flex-col gap-3">
                  {selected.link && (
                    <a
                      href={selected.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block bg-[#222222] text-white text-xs font-black uppercase tracking-widest px-6 py-3 hover:bg-[#b40000] transition-colors w-fit"
                    >
                      Voir le site officiel →
                    </a>
                  )}
                  {selected.contact && <ContactInfo contact={selected.contact} />}
                </div>
              </div>
            </div>
          </>
        )}
      </Modal>
    </>
  );
}
