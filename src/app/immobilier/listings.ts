export type Listing = {
  id: string;
  name: string;
  location: string;
  category: string;
  price: number;
  priceUnit?: string;
  rating: string;
  reviews: number;
  images: string[];
  description: string;
  bedrooms?: number;
  surface?: number;
  furnished?: boolean;
  phone: string;
  latitude: number;
  longitude: number;
};

export function formatPrice(price: number, unit?: string) {
  return `${price.toLocaleString("fr-FR")} FCFA${unit ?? ""}`;
}

export const listings: Listing[] = [
  {
    id: "appart-1",
    name: "Appartement 2 chambres",
    location: "Bacongo",
    category: "Appartements",
    price: 80000,
    priceUnit: "/mois",
    rating: "4.7",
    reviews: 42,
    images: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800",
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800",
      "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=800",
    ],
    description: "Appartement lumineux de 2 chambres avec cuisine équipée, proche des commerces et transports.",
    bedrooms: 2,
    surface: 65,
    furnished: false,
    phone: "+242061234567",
    latitude: -4.2833,
    longitude: 15.25,
  },
  {
    id: "studio-1",
    name: "Studio meublé",
    location: "Centre-ville",
    category: "Studios",
    price: 35000,
    priceUnit: "/mois",
    rating: "4.5",
    reviews: 29,
    images: [
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800",
      "https://images.unsplash.com/photo-1502672023488-70e25813eb80?w=800",
    ],
    description: "Studio meublé idéal pour étudiant ou jeune actif, à deux pas du centre-ville.",
    bedrooms: 1,
    surface: 28,
    furnished: true,
    phone: "+242062345678",
    latitude: -4.2634,
    longitude: 15.2429,
  },
  {
    id: "villa-1",
    name: "Villa moderne",
    location: "Kintélé",
    category: "Villas",
    price: 250000,
    priceUnit: "/mois",
    rating: "4.9",
    reviews: 18,
    images: [
      "https://images.unsplash.com/photo-1613977257363-707ba9348227?w=800",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800",
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800",
    ],
    description: "Villa moderne avec jardin et parking privé, quartier calme et sécurisé.",
    bedrooms: 4,
    surface: 220,
    furnished: false,
    phone: "+242063456789",
    latitude: -4.1667,
    longitude: 15.2667,
  },
  {
    id: "parcelle-1",
    name: "Parcelle 600 m²",
    location: "Djiri",
    category: "Parcelles",
    price: 15000000,
    rating: "4.3",
    reviews: 11,
    images: [
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800",
    ],
    description: "Parcelle viabilisée de 600 m², titre foncier disponible, idéale pour projet de construction.",
    surface: 600,
    phone: "+242064567890",
    latitude: -4.2,
    longitude: 15.2833,
  },
  {
    id: "auberge-1",
    name: "Chambre auberge",
    location: "Poto-Poto",
    category: "Auberges",
    price: 10000,
    priceUnit: "/nuit",
    rating: "4.4",
    reviews: 56,
    images: [
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800",
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800",
    ],
    description: "Chambre simple et propre pour un séjour court, accueil chaleureux et emplacement central.",
    bedrooms: 1,
    surface: 15,
    furnished: true,
    phone: "+242065678901",
    latitude: -4.26,
    longitude: 15.27,
  },
];