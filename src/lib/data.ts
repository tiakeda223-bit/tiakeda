export type Category =
  | "Actualité"
  | "Opportunités"
  | "Événements"
  | "Portrait"
  | "Agenda"
  | "Tech"
  | "Finance"
  | "Agriculture"
  | "Success Story";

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
  image?: string;
}

export interface Event {
  id: string;
  title: string;
  date: string;
  location: string;
  type: string;
  description: string;
  link?: string;
  contact?: string;
}

export interface Opportunity {
  id: string;
  title: string;
  organization: string;
  deadline: string;
  type: "Bourse" | "Financement" | "Appel à candidatures" | "Programme" | "Concours";
  description: string;
  amount?: string;
  link?: string;
  contact?: string;
}

export const featuredArticle: Article = {
  id: "featured-1",
  title: "Adama Coulibaly : l'homme qui veut digitaliser le commerce de détail malien",
  excerpt:
    "CEO de DigitaShop, Adama a quitté un poste confortable à Paris pour rentrer au Mali construire la solution que les boutiquiers attendaient. Portrait d'un entrepreneur visionnaire qui révolutionne le petit commerce de Bamako à Mopti.",
  category: "Portrait",
  author: "Fatoumata Keita",
  date: "4 avril 2026",
  readTime: "10 min",
  slug: "portrait-adama-coulibaly-digitashop",
  featured: true,
  bgColor: "#1a1a1a",
  image: "https://picsum.photos/seed/tiakeda-hero/1920/1080",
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
      "La capitale malienne voit éclore une dizaine d'espaces de co-working en moins de deux ans.",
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
      "Partie de rien avec un camion frigorifique en 2019, Djénéba Sanogo exporte aujourd'hui vers l'Europe et le Golfe.",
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
      "Matériaux locaux, urbanisation croissante : le secteur de la construction offre des niches encore peu exploitées.",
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
      "Un rapport de l'UEMOA révèle que les femmes représentent 42% des entrepreneurs de la région.",
    category: "Actualité",
    author: "Aminata Coulibaly",
    date: "30 mars 2026",
    readTime: "7 min",
    slug: "femmes-entrepreneures-sahel",
    bgColor: "#2d002d",
  },
];

export const entrepreneurs: Article[] = [
  {
    id: "p1",
    title: "Adama Coulibaly : l'homme qui veut digitaliser le commerce de détail malien",
    excerpt:
      "CEO de DigitaShop, Adama a quitté un poste confortable à Paris pour rentrer au Mali construire la solution que les boutiquiers attendaient.",
    category: "Portrait",
    author: "Fatoumata Keita",
    date: "4 avril 2026",
    readTime: "10 min",
    slug: "portrait-adama-coulibaly-digitashop",
    bgColor: "#b40000",
  },
  {
    id: "p2",
    title: "Mariam Diallo : fondatrice de BioMali, la cosmétique naturelle à l'assaut de l'Afrique",
    excerpt:
      "Avec des ingrédients locaux et un e-commerce soigné, Mariam exporte ses produits dans 12 pays africains.",
    category: "Portrait",
    author: "Moussa Diarra",
    date: "28 mars 2026",
    readTime: "8 min",
    slug: "portrait-mariam-diallo-biomali",
    bgColor: "#222222",
  },
  {
    id: "p3",
    title: "Cheick Bah : l'ingénieur qui électrifie les villages ruraux avec le solaire",
    excerpt:
      "Fondateur de SoleilMali, Cheick Bah a équipé plus de 300 villages en énergie solaire.",
    category: "Portrait",
    author: "Salif Kanté",
    date: "25 mars 2026",
    readTime: "9 min",
    slug: "portrait-cheick-bah-soleilmali",
    bgColor: "#1a3a1a",
  },
  {
    id: "p4",
    title: "Fatoumata Traoré : bâtir le Harvard malien, une école à la fois",
    excerpt:
      "Fondatrice d'EduMali, Fatoumata a créé un réseau de 45 écoles privées abordables dans les zones rurales.",
    category: "Success Story",
    author: "Aminata Coulibaly",
    date: "20 mars 2026",
    readTime: "11 min",
    slug: "success-story-fatoumata-traore-edumali",
    bgColor: "#2d1a4a",
  },
  {
    id: "p5",
    title: "Bakary Koné : le roi de la logistique qui connecte le Mali à l'Afrique de l'Ouest",
    excerpt:
      "Parti d'un seul camion en 2018, Bakary dirige aujourd'hui KoneTrans, une flotte de 120 véhicules dans 8 pays.",
    category: "Success Story",
    author: "Oumar Sissoko",
    date: "15 mars 2026",
    readTime: "8 min",
    slug: "success-story-bakary-kone-konetrans",
    bgColor: "#1a2d1a",
  },
  {
    id: "p6",
    title: "Aissata Maïga : comment elle a transformé le mil en or pour les agricultrices du Sahel",
    excerpt:
      "Fondatrice de SahelGrain, Aissata a créé une chaîne de valeur complète autour des céréales locales.",
    category: "Portrait",
    author: "Fatoumata Keita",
    date: "10 mars 2026",
    readTime: "9 min",
    slug: "portrait-aissata-maiga-sahelgrain",
    bgColor: "#4a3000",
  },
  {
    id: "p7",
    title: "Oumar Coulibaly : soigner le Mali à distance grâce à la télémédecine",
    excerpt:
      "Son application DiagnoMali met en relation patients ruraux et médecins spécialisés en quelques clics.",
    category: "Success Story",
    author: "Moussa Diarra",
    date: "5 mars 2026",
    readTime: "10 min",
    slug: "success-story-oumar-coulibaly-diagnomali",
    bgColor: "#001a3a",
  },
  {
    id: "p8",
    title: "Djénéba Sanogo : de Sikasso au monde, l'empire de la mangue malienne",
    excerpt:
      "Partie de rien avec un camion frigorifique, Djénéba exporte aujourd'hui ses mangues dans 15 pays.",
    category: "Success Story",
    author: "Salif Kanté",
    date: "28 févr. 2026",
    readTime: "12 min",
    slug: "success-story-djeneba-sanogo-mangues",
    bgColor: "#3a1a00",
  },
];

export const portraits = entrepreneurs;

export const opportunities: Opportunity[] = [
  {
    id: "o1",
    title: "Prix Jeunes Entrepreneurs Africains 2026",
    organization: "Fondation Tony Elumelu",
    deadline: "30 avril 2026",
    type: "Financement",
    description:
      "La Fondation Tony Elumelu lance son programme annuel de financement des jeunes entrepreneurs africains. 5 000 $ de seed capital et accompagnement sur 12 mois.",
    amount: "5 000 $",
    link: "https://tefconnect.com",
    contact: "apply@tonyelumelufoundation.org",
  },
  {
    id: "o2",
    title: "Appel à candidatures – Hub Sahel Innovation",
    organization: "AFD & GIZ",
    deadline: "15 mai 2026",
    type: "Programme",
    description:
      "Programme d'accélération pour startups maliennes dans les secteurs de l'agriculture, de l'énergie et de la santé. 6 mois d'accompagnement intensif.",
    link: "https://www.afd.fr",
    contact: "sahel-innovation@afd.fr",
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
    link: "https://www.boad.org",
    contact: "info@boad.org",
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
    contact: "idea@economie-numerique.ml",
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
    contact: "contact@fape.ml",
  },
  {
    id: "o6",
    title: "Programme MasterCard Foundation – Emploi jeunes",
    organization: "MasterCard Foundation",
    deadline: "5 juin 2026",
    type: "Programme",
    description:
      "Subventions et accompagnement pour les entreprises qui créent des emplois dignes pour les jeunes maliens de moins de 35 ans.",
    amount: "25 M FCFA",
    link: "https://mastercardfdn.org",
    contact: "mali@mastercardfdn.org",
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
    link: "https://bamakostartupweek.com",
    contact: "info@bamakostartupweek.com",
  },
  {
    id: "e2",
    title: "Forum de l'Investissement au Mali",
    date: "25 avril 2026",
    location: "Bamako, Hôtel Azalaï",
    type: "Forum",
    description:
      "Rencontre entre entrepreneurs maliens et investisseurs nationaux et internationaux. 500 participants attendus.",
    contact: "forum-invest@mali.ml",
  },
  {
    id: "e3",
    title: "Atelier : Financer sa startup avec l'impact investing",
    date: "8 mai 2026",
    location: "Bamako, Orange Digital Center",
    type: "Atelier",
    description:
      "Comment attirer des financements à impact ? Comprendre les critères ESG et adapter sa stratégie de levée de fonds.",
    link: "https://orangedigitalcenters.com/mali",
    contact: "odc.bamako@orange.com",
  },
  {
    id: "e4",
    title: "Salon Mali Agri-Business",
    date: "15 – 17 mai 2026",
    location: "Sikasso, Palais des Expositions",
    type: "Salon",
    description:
      "Le plus grand salon dédié à l'agribusiness malien. Exposition, networking et conférences sur les innovations agricoles.",
    contact: "agribusiness@sikasso-expo.ml",
  },
  {
    id: "e5",
    title: "Masterclass Pitch & Fundraising",
    date: "22 mai 2026",
    location: "Bamako, Hub Kati",
    type: "Masterclass",
    description:
      "Apprenez à pitcher votre startup devant des investisseurs. Coaches expérimentés et session de pitching en conditions réelles.",
    contact: "hubkati@mali.ml",
  },
  {
    id: "e6",
    title: "Women Entrepreneurs Summit Mali",
    date: "3 juin 2026",
    location: "Bamako, Radisson Blu",
    type: "Conférence",
    description:
      "Le sommet annuel des femmes entrepreneures maliennes. Panels, networking et remise des prix Women Leaders.",
    contact: "womensummit@tiakeda.ml",
  },
];

export const socialLinks = [
  { label: "X (Twitter)", href: "https://x.com/tiakeda_media", short: "X" },
  { label: "Instagram", href: "https://instagram.com/tiakeda_media", short: "Instagram" },
  { label: "LinkedIn", href: "https://linkedin.com/company/tiakeda", short: "LinkedIn" },
  { label: "Facebook", href: "https://facebook.com/tiakeda.media", short: "Facebook" },
  { label: "WhatsApp", href: "https://wa.me/22300000000", short: "WhatsApp" },
];
