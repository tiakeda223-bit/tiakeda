"use client";

import { useState, useCallback } from "react";
import type { Opportunity } from "@/lib/data";
import Modal from "./Modal";
import FadeIn from "./FadeIn";

const opportunityTypeColors: Record<string, string> = {
  Bourse: "bg-[#f6f4f0] text-[#222222] border border-[#222222]",
  Financement: "bg-[#b40000] text-white",
  "Appel à candidatures": "bg-[#222222] text-white",
  Programme: "bg-[#1a3a1a] text-white",
  Concours: "bg-[#b40000] text-white",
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

export default function HomepageOpportunities({ opportunities }: { opportunities: Opportunity[] }) {
  const [selected, setSelected] = useState<Opportunity | null>(null);
  const onClose = useCallback(() => setSelected(null), []);

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-0 border border-gray-200">
        {opportunities.map((opp, i) => (
          <FadeIn key={opp.id} delay={i * 70}>
            <button
              onClick={() => setSelected(opp)}
              className={`w-full text-left p-6 flex flex-col gap-3 border-b border-r border-gray-200 h-full card-lift bg-white group cursor-pointer ${
                i % 2 !== 0 ? "md:border-r-0" : ""
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <span className={`text-[10px] font-black uppercase tracking-widest px-2 py-0.5 shrink-0 ${opportunityTypeColors[opp.type]}`}>
                  {opp.type}
                </span>
                {opp.amount && (
                  <span className="text-sm font-black text-[#b40000] shrink-0">{opp.amount}</span>
                )}
              </div>
              <div className="flex-1">
                <h3 className="font-black text-[#222222] text-base leading-snug group-hover:text-[#b40000] transition-colors">
                  {opp.title}
                </h3>
                <p className="text-xs font-bold text-gray-400 mt-1">{opp.organization}</p>
                <p className="text-sm text-gray-600 mt-2 leading-relaxed line-clamp-2">{opp.description}</p>
              </div>
              <div className="pt-3 border-t border-gray-100 flex items-end justify-between gap-4">
                <div>
                  <p className="text-[10px] text-gray-400 uppercase font-black tracking-widest">Date limite</p>
                  <p className="text-sm font-black text-[#b40000] mt-0.5">{opp.deadline}</p>
                </div>
                <span className="text-[10px] font-black uppercase tracking-widest text-[#222222] border border-[#222222] px-3 py-1.5 group-hover:bg-[#b40000] group-hover:border-[#b40000] group-hover:text-white transition-colors whitespace-nowrap">
                  Voir plus d&apos;infos →
                </span>
              </div>
            </button>
          </FadeIn>
        ))}
      </div>

      <Modal open={!!selected} onClose={onClose}>
        {selected && (
          <>
            <div className="flex items-center justify-between p-5 border-b border-gray-100 bg-[#f6f4f0]">
              <div className="flex items-center gap-3 flex-wrap">
                <span className={`text-xs font-black uppercase tracking-widest px-2 py-0.5 ${opportunityTypeColors[selected.type]}`}>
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
                  <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-1">Date limite</p>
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
