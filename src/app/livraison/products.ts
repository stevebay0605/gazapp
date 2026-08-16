export type Product = {
  id: string;
  name: string;
  category: string;
  price: number;
  rating: string;
  reviews: number;
  image: string;
  description: string;
};

export function formatPrice(price: number) {
  return `${price.toLocaleString("fr-FR")} FCFA`;
}

export const products: Product[] = [
  {
    id: "gaz-6",
    name: "Bouteille de gaz 6kg",
    category: "Gaz",
    price: 6000,
    rating: "4.8",
    reviews: 124,
    image: "https://images.unsplash.com/photo-1615485925600-97237c4fc1ec?w=800",
    description: "Bouteille de gaz 6kg idéale pour la cuisine à domicile. Livraison rapide et sécurisée directement chez vous.",
  },
  {
    id: "gaz-12",
    name: "Bouteille de gaz 12kg",
    category: "Gaz",
    price: 11500,
    rating: "4.7",
    reviews: 98,
    image: "https://images.unsplash.com/photo-1615485925600-97237c4fc1ec?w=800",
    description: "Bouteille de gaz 12kg adaptée aux besoins quotidiens des familles et petits commerces.",
  },
  {
    id: "charbon",
    name: "Sac de charbon 25kg",
    category: "Charbon",
    price: 8000,
    rating: "4.5",
    reviews: 76,
    image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=800",
    description: "Sac de charbon de qualité pour la cuisson et les besoins domestiques.",
  },
  {
    id: "bois",
    name: "Fagot de bois",
    category: "Bois",
    price: 3500,
    rating: "4.4",
    reviews: 53,
    image: "https://images.unsplash.com/photo-1601579112607-a9142312cbb6?w=800",
    description: "Fagot de bois prêt à utiliser, livré directement à votre domicile.",
  },
  {
    id: "repas",
    name: "Repas à domicile",
    category: "Nourriture",
    price: 2500,
    rating: "4.6",
    reviews: 87,
    image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=800",
    description: "Un repas savoureux préparé avec soin et livré rapidement à votre domicile.",
  },
  {
    id: "carburant",
    name: "Bidon de carburant 20L",
    category: "Carburant",
    price: 15000,
    rating: "4.3",
    reviews: 41,
    image: "https://images.unsplash.com/photo-1545262810-77515befe149?w=800",
    description: "Bidon de carburant de 20 litres pour vos besoins de dépannage et de mobilité.",
  },
];