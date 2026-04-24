import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import OpportunitiesGrid from "@/components/OpportunitiesGrid";
import { opportunities } from "@/lib/data";

export const metadata = {
  title: "Opportunités | tiakeda.",
  description: "Bourses, financements et appels à candidatures pour les entrepreneurs maliens.",
};

export default function OpportunitesPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <div className="bg-[#222222] py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-1 h-8 bg-[#b40000]" />
              <h1 className="text-3xl font-black text-white uppercase tracking-wide">Opportunités</h1>
            </div>
            <p className="text-white/50 ml-4">
              Bourses, financements, appels à candidatures et programmes pour entrepreneurs maliens
            </p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
          <OpportunitiesGrid opportunities={opportunities} />
        </div>
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
