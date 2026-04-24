import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Mentions légales | tiakeda.",
};

export default function MentionsLegalesPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <div className="bg-[#222222] py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-1 h-8 bg-[#b40000]" />
              <h1 className="text-3xl font-black text-white uppercase tracking-wide">Mentions légales</h1>
            </div>
          </div>
        </div>

        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-14 space-y-10">
          {[
            {
              title: "Éditeur du site",
              content: [
                "tiakeda. est un média en ligne spécialisé dans l'entrepreneuriat malien.",
                "Siège social : Bamako, Mali",
                "Email : redaction@tiakeda.ml",
              ],
            },
            {
              title: "Directeur de la publication",
              content: ["Le directeur de la publication est le représentant légal de tiakeda."],
            },
            {
              title: "Hébergement",
              content: [
                "Le site tiakeda. est hébergé par Vercel Inc.",
                "340 Pine Street, Suite 900, San Francisco, CA 94104, États-Unis.",
              ],
            },
            {
              title: "Propriété intellectuelle",
              content: [
                "L'ensemble du contenu publié sur tiakeda. (textes, images, portraits) est la propriété exclusive de tiakeda. sauf mention contraire.",
                "Toute reproduction, même partielle, est soumise à autorisation préalable.",
              ],
            },
            {
              title: "Limitation de responsabilité",
              content: [
                "tiakeda. s'efforce de fournir des informations exactes et à jour. Toutefois, le site ne peut garantir l'exhaustivité ou l'exactitude des informations publiées.",
                "Les liens vers des sites externes sont fournis à titre informatif. tiakeda. n'est pas responsable du contenu de ces sites.",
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
