export type DepannageService = {
  id: string;
  name: string;
  category: string;
  price: string;
  rating: string;
  image: string;
  description: string;
  responseTime: string;
  phone: string;
  includes: string[];
};

export const services: DepannageService[] = [
  {
    id: "auto-batterie",
    name: "Depannage batterie",
    category: "Automobile",
    price: "5 000 FCFA",
    rating: "4.6",
    image: "https://images.unsplash.com/photo-1487754180451-c456f719a1fc?w=900",
    description:
      "Intervention rapide pour batterie dechargee, diagnostic simple et aide au redemarrage.",
    responseTime: "20 - 35 min",
    phone: "+242069339097",
    includes: ["Diagnostic batterie", "Aide au demarrage", "Conseil remplacement"],
  },
  {
    id: "auto-pneu",
    name: "Changement pneu",
    category: "Automobile",
    price: "4 000 FCFA",
    rating: "4.5",
    image: "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=900",
    description:
      "Assistance pour roue crevee, remplacement par roue de secours ou aide vers un atelier.",
    responseTime: "20 - 40 min",
    phone: "+242069339097",
    includes: ["Demontage", "Montage roue secours", "Verification pression"],
  },
  {
    id: "clim-entretien",
    name: "Entretien climatiseur",
    category: "Froid & clim",
    price: "10 000 FCFA",
    rating: "4.7",
    image: "https://images.unsplash.com/photo-1631545806609-42817be0d804?w=900",
    description:
      "Nettoyage et verification de climatiseur pour ameliorer le froid et reduire les pannes.",
    responseTime: "Sur rendez-vous",
    phone: "+242069339097",
    includes: ["Nettoyage filtres", "Controle froid", "Verification fuite"],
  },
  {
    id: "frigo-reparation",
    name: "Reparation frigo",
    category: "Froid & clim",
    price: "12 000 FCFA",
    rating: "4.4",
    image: "https://images.unsplash.com/photo-1584568694244-14fbdf83bd30?w=900",
    description:
      "Diagnostic et intervention sur refrigerateur qui ne refroidit plus correctement.",
    responseTime: "Sur rendez-vous",
    phone: "+242069339097",
    includes: ["Diagnostic panne", "Controle moteur", "Devis pieces"],
  },
  {
    id: "elec-installation",
    name: "Installation electrique",
    category: "Electricite",
    price: "15 000 FCFA",
    rating: "4.8",
    image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=900",
    description:
      "Installation ou remise en etat de prises, luminaires et petits circuits domestiques.",
    responseTime: "45 - 90 min",
    phone: "+242069339097",
    includes: ["Controle securite", "Pose materiel", "Test fonctionnement"],
  },
  {
    id: "elec-urgence",
    name: "Depannage electrique urgent",
    category: "Electricite",
    price: "8 000 FCFA",
    rating: "4.6",
    image: "https://images.unsplash.com/photo-1621905252472-943afaa20e20?w=900",
    description:
      "Assistance urgente en cas de coupure, court-circuit ou anomalie electrique visible.",
    responseTime: "25 - 45 min",
    phone: "+242069339097",
    includes: ["Diagnostic urgent", "Mise en securite", "Recommandations"],
  },
];
