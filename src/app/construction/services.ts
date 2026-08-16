export type ConstructionService = {
  id: string;
  name: string;
  category: string;
  price: string;
  rating: string;
  image: string;
  description: string;
  duration: string;
  phone: string;
  includes: string[];
};

export const services: ConstructionService[] = [
  {
    id: "maconnerie",
    name: "Macon qualifie (journee)",
    category: "Maconnerie",
    price: "15 000 FCFA",
    rating: "4.6",
    image: "https://images.unsplash.com/photo-1541976590-713941681591?w=900",
    description:
      "Macon qualifie pour petits travaux, elevations, reprises et preparation de chantier.",
    duration: "A la journee",
    phone: "+242069339097",
    includes: ["Main-d'oeuvre", "Conseil chantier", "Estimation travaux"],
  },
  {
    id: "carrelage",
    name: "Pose de carrelage (m2)",
    category: "Carrelage",
    price: "5 000 FCFA",
    rating: "4.5",
    image: "https://images.unsplash.com/photo-1615529182904-14819c35db37?w=900",
    description:
      "Pose de carrelage au sol ou au mur avec preparation, alignement et finition propre.",
    duration: "Selon surface",
    phone: "+242069339097",
    includes: ["Pose", "Joints", "Finition"],
  },
  {
    id: "architecture",
    name: "Plan architectural",
    category: "Architecture",
    price: "150 000 FCFA",
    rating: "4.8",
    image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=900",
    description:
      "Conception de plan architectural pour maison, commerce ou projet de renovation.",
    duration: "3 - 7 jours",
    phone: "+242069339097",
    includes: ["Plan 2D", "Proposition facade", "Corrections incluses"],
  },
  {
    id: "vente-plans",
    name: "Plan de maison type",
    category: "Vente de plans",
    price: "50 000 FCFA",
    rating: "4.4",
    image: "https://images.unsplash.com/photo-1503387837-b154d5074bd2?w=900",
    description:
      "Plan pret a adapter pour demarrer rapidement un projet de construction familiale.",
    duration: "Disponible immediatement",
    phone: "+242069339097",
    includes: ["Plan type", "Fichier numerique", "Adaptation simple"],
  },
  {
    id: "charpente",
    name: "Charpentier (journee)",
    category: "Charpente",
    price: "12 000 FCFA",
    rating: "4.5",
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=900",
    description:
      "Charpentier pour montage, reparation et controle de structures bois ou toiture.",
    duration: "A la journee",
    phone: "+242069339097",
    includes: ["Pose", "Reparation", "Controle structure"],
  },
  {
    id: "plomberie",
    name: "Plombier (intervention)",
    category: "Plomberie",
    price: "8 000 FCFA",
    rating: "4.6",
    image: "https://images.unsplash.com/photo-1607472829122-63f2c07e9e4a?w=900",
    description:
      "Intervention plomberie pour fuite, robinetterie, evacuation ou installation simple.",
    duration: "30 - 90 min",
    phone: "+242069339097",
    includes: ["Diagnostic", "Petite reparation", "Devis pieces"],
  },
  {
    id: "peinture",
    name: "Peintre en batiment (m2)",
    category: "Peinture",
    price: "2 500 FCFA",
    rating: "4.7",
    image: "https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=900",
    description:
      "Peinture interieure ou exterieure avec preparation de surface et finition soignee.",
    duration: "Selon surface",
    phone: "+242069339097",
    includes: ["Preparation", "Application", "Finition"],
  },
  {
    id: "soudure",
    name: "Soudeur (intervention)",
    category: "Soudure",
    price: "10 000 FCFA",
    rating: "4.5",
    image: "https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=900",
    description:
      "Soudure et reparation de portails, grilles, supports et structures metalliques.",
    duration: "Sur devis",
    phone: "+242069339097",
    includes: ["Diagnostic", "Soudure", "Renforcement simple"],
  },
];
