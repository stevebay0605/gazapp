export type AutomobileListing = {
  id: string;
  name: string;
  category: string;
  price: string;
  rating: string;
  image: string;
  description: string;
  location: string;
  phone: string;
  specs: string[];
};

export const listings: AutomobileListing[] = [
  {
    id: "vente-1",
    name: "Toyota Corolla 2018",
    category: "Vente",
    price: "6 500 000 FCFA",
    rating: "4.7",
    image: "https://images.unsplash.com/photo-1590362891991-f776e747a588?w=900",
    description:
      "Toyota Corolla en bon etat, faible consommation, climatisation fonctionnelle et entretien regulier.",
    location: "Bacongo",
    phone: "+242069339097",
    specs: ["Automatique", "Essence", "82 000 km"],
  },
  {
    id: "vente-2",
    name: "Hyundai Tucson 2020",
    category: "Vente",
    price: "12 000 000 FCFA",
    rating: "4.8",
    image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=900",
    description:
      "SUV spacieux et confortable, ideal pour la ville comme pour les longs trajets.",
    location: "Centre-ville",
    phone: "+242069339097",
    specs: ["Automatique", "Diesel", "54 000 km"],
  },
  {
    id: "location-1",
    name: "Location berline (jour)",
    category: "Location",
    price: "25 000 FCFA/jour",
    rating: "4.6",
    image: "https://images.unsplash.com/photo-1502877338535-766e1452684a?w=900",
    description:
      "Berline confortable disponible a la journee pour vos deplacements professionnels ou personnels.",
    location: "Poto-Poto",
    phone: "+242069339097",
    specs: ["Avec assurance", "Climatisation", "Kilometrage limite"],
  },
  {
    id: "location-2",
    name: "Location SUV (jour)",
    category: "Location",
    price: "40 000 FCFA/jour",
    rating: "4.7",
    image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=900",
    description:
      "SUV robuste pour trajets urbains, sorties familiales et routes plus exigeantes.",
    location: "Moungali",
    phone: "+242069339097",
    specs: ["7 places", "Climatisation", "Chauffeur optionnel"],
  },
  {
    id: "chauffeur-1",
    name: "Chauffeur particulier",
    category: "Chauffeur",
    price: "50 000 FCFA/mois",
    rating: "4.5",
    image: "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=900",
    description:
      "Chauffeur disponible au mois pour vos trajets reguliers, avec ponctualite et discretion.",
    location: "Brazzaville",
    phone: "+242069339097",
    specs: ["Temps plein", "Experience 5 ans", "Permis B"],
  },
  {
    id: "chauffeur-2",
    name: "Chauffeur occasionnel",
    category: "Chauffeur",
    price: "10 000 FCFA/jour",
    rating: "4.4",
    image: "https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?w=900",
    description:
      "Service de chauffeur ponctuel pour courses, evenements et deplacements planifies.",
    location: "Talangai",
    phone: "+242069339097",
    specs: ["A la journee", "Flexible", "Sur reservation"],
  },
];
