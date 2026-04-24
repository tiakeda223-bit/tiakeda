import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Confidentialité | tiakeda.",
};

export default function ConfidentialitePage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <div className="bg-[#222222] py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-1 h-8 bg-[#b40000]" />
              <h1 className="text-3xl font-black text-white uppercase tracking-wide">Politique de confidentialité</h1>
            </div>
          </div>
        </div>

        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-14 space-y-10">
          {[
            {
              title: "Collecte des données",
              content: [
                "tiakeda. collecte uniquement les données que vous nous transmettez volontairement via le formulaire de contact ou d'inscription à la newsletter : nom, adresse email, ville et secteur d'activité.",
                "Nous ne collectons aucune donnée sensible.",
              ],
            },
            {
              title: "Utilisation des données",
              content: [
                "Les données collectées sont utilisées uniquement pour vous envoyer nos publications (portraits, opportunités, agenda) et pour répondre à vos messages.",
                "Vos données ne sont jamais vendues, cédées ou partagées avec des tiers à des fins commerciales.",
              ],
            },
            {
              title: "Cookies",
              content: [
                "tiakeda. utilise des cookies techniques nécessaires au bon fonctionnement du site. Aucun cookie publicitaire ou de traçage n'est utilisé.",
              ],
            },
            {
              title: "Vos droits",
              content: [
                "Conformément à la réglementation applicable, vous disposez d'un droit d'accès, de rectification et de suppression de vos données personnelles.",
                "Pour exercer ces droits, contactez-nous à : redaction@tiakeda.ml",
              ],
            },
            {
              title: "Désabonnement",
              content: [
                "Vous pouvez vous désabonner de notre newsletter à tout moment en cliquant sur le lien de désabonnement présent dans chaque email.",
              ],
            },
          ].map((section) => (
            <div key={section.title}>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-1 h-6 bg-[#b40000]" />
                <h2 className="font-black text-[#222222] text-lg uppercase tracking-wide">{section.title}</h2>
              </div>
              <div className="pl-4 space-y-2">
                {section.content.map((line, i) => (
                  <p key={i} className="text-sm text-gray-600 leading-relaxed">{line}</p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}
