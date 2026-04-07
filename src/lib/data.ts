export type Category =
  | "Actualité"
  | "Opportunités"
  | "Événements"
  | "Portraits"
  | "Agenda"
  | "Tech"
  | "Finance"
  | "Agriculture";

export interface Article {
  id: string;
  title: string;
  excerpt: string;
  category: Category;
  author: string;
  date: string;
  readTime: string;
  slug: string;
  featured?: boolean;
  bgColor: string;
  accentColor?: string;
}

export interface Event {
  id: string;
  title: string;
  date: string;
  location: string;
  type: string;
  description: string;
}

export interface Opportunity {
  id: string;
  title: string;
  organization: string;
  deadline: string;
  type: "Bourse" | "Financement" | "Appel à candidatures" | "Programme" | "Concours";
  description: string;
  amount?: string;
}

export const featuredArticle: Article = {
  id: "1",
  title: "L'essor des fintechs maliennes : comment la tech révolutionne l'accès aux services financiers",
  excerpt:
    "De Bamako à Kayes, une nouvelle génération d'entrepreneurs maliens repense l'accès aux services financiers grâce aux technologies mobiles. Rencontre avec les pionniers d'une révolution silencieuse.",
  category: "Actualité",
  author: "Aminata Coulibaly",
  date: "4 avril 2026",
  readTime: "8 min",
  slug: "essor-fintechs-maliennes",
  featured: true,
  bgColor: "#1a1a1a",
};

export const articles: Article[] = [
  {
    id: "2",
    title: "Ibrahim Traoré lève 500 000 $ pour sa plateforme agri-tech Faso Harvest",
    excerpt:
      "La startup malienne qui connecte agriculteurs et acheteurs vient de boucler son premier tour de table auprès d'investisseurs panafricains.",
    category: "Actualité",
    author: "Moussa Diarra",
    date: "3 avril 2026",
    readTime: "5 min",
    slug: "ibrahim-traore-faso-harvest",
    bgColor: "#2d4a2d",
  },
  {
    id: "3",
    title: "Le co-working à Bamako : nouveaux espaces, nouvelles dynamiques",
    excerpt:
      "La capitale malienne voit éclore une dizaine d'espaces de co-working en moins de deux ans. Un signe fort de la vitalité de l'écosystème entrepreneurial local.",
    category: "Actualité",
    author: "Fatoumata Keita",
    date: "2 avril 2026",
    readTime: "4 min",
    slug: "coworking-bamako-nouveaux-espaces",
    bgColor: "#1a2d4a",
  },
  {
    id: "4",
    title: "Exportation de mangues : comment Djénéba a bâti un empire depuis Sikasso",
    excerpt:
      "Partie de rien avec un camion frigorifique en 2019, Djénéba Sanogo exporte aujourd'hui vers l'Europe et le Golfe. Son secret ? La data et la rigueur.",
    category: "Actualité",
    author: "Salif Kanté",
    date: "1er avril 2026",
    readTime: "6 min",
    slug: "djeneba-empire-mangues-sikasso",
    bgColor: "#4a2d00",
  },
  {
    id: "5",
    title: "Secteur du BTP : les opportunités méconnues de la construction locale",
    excerpt:
      "Matériaux locaux, urbanisation croissante, projets d'infrastructure : le secteur de la construction offre des niches encore peu exploitées.",
    category: "Actualité",
    author: "Oumar Sissoko",
    date: "31 mars 2026",
    readTime: "5 min",
    slug: "btp-opportunites-construction-locale",
    bgColor: "#2d1a1a",
  },
  {
    id: "6",
    title: "Les femmes entrepreneures du Sahel : briser les barrières, créer les opportunités",
    excerpt:
      "Un rapport de l'UEMOA révèle que les femmes représentent 42% des entrepreneurs de la région. Tiakeda a rencontré celles qui font bouger les lignes.",
    category: "Actualité",
    author: "Aminata Coulibaly",
    date: "30 mars 2026",
    readTime: "7 min",
    slug: "femmes-entrepreneures-sahel",
    bgColor: "#2d002d",
  },
];

export const portraits: Article[] = [
  {
    id: "p1",
    title: "Adama Coulibaly : l'homme qui veut digitaliser le commerce de détail malien",
    excerpt:
      "CEO de DigitaShop, Adama a quitté un poste confortable à Paris pour rentrer au Mali construire la solution que les boutiquiers attendaient. Portrait d'un entrepreneur visionnaire.",
    category: "Portraits",
    author: "Fatoumata Keita",
    date: "2 avril 2026",
    readTime: "10 min",
    slug: "portrait-adama-coulibaly-digitashop",
    bgColor: "#b40000",
  },
  {
    id: "p2",
    title: "Mariam Diallo : fondatrice de BioMali, la cosmétique naturelle à l'assaut de l'Afrique",
    excerpt:
      "Avec des ingrédients locaux et un e-commerce soigné, Mariam exporte ses produits dans 12 pays africains. Elle nous parle de son parcours et de ses ambitions.",
    category: "Portraits",
    author: "Moussa Diarra",
    date: "28 mars 2026",
    readTime: "8 min",
    slug: "portrait-mariam-diallo-biomali",
    bgColor: "#222222",
  },
  {
    id: "p3",
    title: "Cheick Bah : l'ingénieur qui electrifie les villages ruraux avec le solaire",
    excerpt:
      "Fondateur de SoleilMali, Cheick Bah a équipé plus de 300 villages en énergie solaire. Rencontre avec un entrepreneur à impact qui change des vies.",
    category: "Portraits",
    author: "Salif Kanté",
    date: "25 mars 2026",
    readTime: "9 min",
    slug: "portrait-cheick-bah-soleilmali",
    bgColor: "#1a3a1a",
  },
];

export const opportunities: Opportunity[] = [
  {
    id: "o1",
    title: "Prix Jeunes Entrepreneurs Africains 2026",
    organization: "Fondation Tony Elumelu",
    deadline: "30 avril 2026",
    type: "Financement",
    description:
      "La Fondation Tony Elumelu lance son programme annuel de financement des jeunes entrepreneurs africains. 5 000 $ de seed capital et accompagnement.",
    amount: "5 000 $",
  },
  {
    id: "o2",
    title: "Appel à candidatures – Hub Sahel Innovation",
    organization: "AFD & GIZ",
    deadline: "15 mai 2026",
    type: "Programme",
    description:
      "Programme d'accélération pour startups maliennes dans les secteurs de l'agriculture, de l'énergie et de la santé. 6 mois d'accompagnement intensif.",
  },
  {
    id: "o3",
    title: "Bourse entrepreneuriat féminin – BOAD",
    organization: "BOAD",
    deadline: "10 mai 2026",
    type: "Bourse",
    description:
      "La BOAD lance une bourse destinée aux femmes entrepreneures de l'espace UEMOA. Financement jusqu'à 15 millions FCFA.",
    amount: "15 M FCFA",
  },
  {
    id: "o4",
    title: "Concours iDEA Mali – Ministère de l'Économie numérique",
    organization: "Gouvernement du Mali",
    deadline: "20 avril 2026",
    type: "Concours",
    description:
      "Concours national de l'innovation numérique pour les startups tech maliennes. Prix en cash et intégration dans le programme d'incubation national.",
    amount: "10 M FCFA",
  },
  {
    id: "o5",
    title: "Appel à projets – Fonds d'Appui aux PME (FAPE)",
    organization: "FAPE Mali",
    deadline: "31 mai 2026",
    type: "Appel à candidatures",
    description:
      "Le FAPE lance un appel à projets pour des PME maliennes dans les secteurs productifs. Financements de 2 à 50 millions FCFA disponibles.",
    amount: "2 – 50 M FCFA",
  },
];

export const events: Event[] = [
  {
    id: "e1",
    title: "Bamako Startup Week 2026",
    date: "12 – 18 avril 2026",
    location: "Bamako, Palais des Congrès",
    type: "Conférence",
    description:
      "La grande semaine de l'écosystème startup malien. Pitchs, masterclasses, networking et exposition des innovations locales.",
  },
  {
    id: "e2",
    title: "Forum de l'Investissement au Mali",
    date: "25 avril 2026",
    location: "Bamako, Hôtel Azalaï",
    type: "Forum",
    description:
      "Rencontre entre entrepreneurs maliens et investisseurs nationaux et internationaux. 500 participants attendus.",
  },
  {
    id: "e3",
    title: "Atelier : Financer sa startup avec l'impact investing",
    date: "8 mai 2026",
    location: "Bamako, Orange Digital Center",
    type: "Atelier",
    description:
      "Comment attirer des financements à impact ? Comprendre les critères ESG et adapter sa stratégie de levée de fonds.",
  },
  {
    id: "e4",
    title: "Salon Mali Agri-Business",
    date: "15 – 17 mai 2026",
    location: "Sikasso, Palais des Expositions",
    type: "Salon",
    description:
      "Le plus grand salon dédié à l'agribusiness malien. Exposition, networking et conférences sur les innovations agricoles.",
  },
];
