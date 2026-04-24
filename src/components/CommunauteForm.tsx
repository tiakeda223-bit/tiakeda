"use client";

import { useState } from "react";

export default function CommunauteForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="bg-[#f6f4f0] border-l-4 border-[#b40000] p-8 text-center">
        <p className="text-3xl mb-4">✓</p>
        <h3 className="font-black text-[#222222] text-xl uppercase mb-2">Bienvenue dans la communauté !</h3>
        <p className="text-gray-600 text-sm leading-relaxed">
          Votre inscription a bien été prise en compte. Vous recevrez bientôt nos actualités.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-[10px] font-black uppercase tracking-widest text-[#222222] mb-2">
            Prénom & Nom *
          </label>
          <input
            type="text"
            required
            className="w-full border border-gray-200 px-4 py-3 text-sm text-[#222222] placeholder-gray-400 focus:outline-none focus:border-[#b40000] transition-colors"
            placeholder="Votre nom complet"
          />
        </div>
        <div>
          <label className="block text-[10px] font-black uppercase tracking-widest text-[#222222] mb-2">
            Email *
          </label>
          <input
            type="email"
            required
            className="w-full border border-gray-200 px-4 py-3 text-sm text-[#222222] placeholder-gray-400 focus:outline-none focus:border-[#b40000] transition-colors"
            placeholder="votre@email.com"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-[10px] font-black uppercase tracking-widest text-[#222222] mb-2">
            Ville
          </label>
          <input
            type="text"
            className="w-full border border-gray-200 px-4 py-3 text-sm text-[#222222] placeholder-gray-400 focus:outline-none focus:border-[#b40000] transition-colors"
            placeholder="Ex. Bamako, Sikasso…"
          />
        </div>
        <div>
          <label className="block text-[10px] font-black uppercase tracking-widest text-[#222222] mb-2">
            Secteur d&apos;activité
          </label>
          <select
            className="w-full border border-gray-200 px-4 py-3 text-sm text-[#222222] focus:outline-none focus:border-[#b40000] transition-colors bg-white"
          >
            <option value="">Sélectionner un secteur</option>
            <option value="tech">Tech & numérique</option>
            <option value="agriculture">Agriculture & agri-business</option>
            <option value="commerce">Commerce & distribution</option>
            <option value="btp">BTP & construction</option>
            <option value="sante">Santé</option>
            <option value="education">Éducation & formation</option>
            <option value="finance">Finance & fintech</option>
            <option value="autre">Autre</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-[10px] font-black uppercase tracking-widest text-[#222222] mb-2">
          Vous êtes *
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {["Entrepreneur(e)", "Étudiant(e)", "Investisseur", "Salarié(e)", "Journaliste", "Autre"].map((opt) => (
            <label key={opt} className="flex items-center gap-2 cursor-pointer group">
              <input
                type="radio"
                name="profil"
                value={opt}
                className="accent-[#b40000] w-4 h-4"
              />
              <span className="text-sm text-[#222222] group-hover:text-[#b40000] transition-colors">{opt}</span>
            </label>
          ))}
        </div>
      </div>

      <button
        type="submit"
        className="w-full bg-[#b40000] text-white font-black uppercase text-sm tracking-widest py-4 hover:bg-[#8a0000] transition-colors"
      >
        Rejoindre la communauté →
      </button>

      <p className="text-xs text-gray-400 text-center leading-relaxed">
        En rejoignant la communauté, vous acceptez de recevoir les actualités de tiakeda.
        Aucun spam. Désabonnement libre.
      </p>
    </form>
  );
}
