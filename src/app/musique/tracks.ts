export type Track = {
  id: string;
  name: string;
  artist: string;
  category: string;
  price: string;
  rating: string;
  image: string;
  description: string;
  duration: string;
  release: string;
};

export const tracks: Track[] = [
  {
    id: "rumba-1",
    name: "Melodie du Congo",
    artist: "Orchestre Bantous",
    category: "Rumba",
    price: "500 FCFA",
    rating: "4.9",
    image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=900",
    description:
      "Une rumba chaleureuse inspiree des classiques congolais, portee par des guitares fluides.",
    duration: "4:12",
    release: "2026",
  },
  {
    id: "rumba-2",
    name: "Nostalgie",
    artist: "Les Merveilles",
    category: "Rumba",
    price: "500 FCFA",
    rating: "4.7",
    image: "https://images.unsplash.com/photo-1571330735066-03aaa9429d89?w=900",
    description:
      "Titre doux et melodique pour les amateurs de rumba lente et de voix posees.",
    duration: "3:58",
    release: "2026",
  },
  {
    id: "afro-1",
    name: "Brazza Vibes",
    artist: "DJ Malonga",
    category: "Afrobeat",
    price: "700 FCFA",
    rating: "4.6",
    image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=900",
    description:
      "Afrobeat energique pense pour les playlists urbaines et les soirees.",
    duration: "3:25",
    release: "2026",
  },
  {
    id: "gospel-1",
    name: "Louange du matin",
    artist: "Choeur Sion",
    category: "Gospel",
    price: "500 FCFA",
    rating: "4.8",
    image: "https://images.unsplash.com/photo-1465847899084-d164df4dedc6?w=900",
    description:
      "Gospel lumineux avec harmonies vocales et instrumentation simple.",
    duration: "5:04",
    release: "2026",
  },
  {
    id: "hiphop-1",
    name: "Rue Poto-Poto",
    artist: "MC Steve",
    category: "Hip-Hop",
    price: "600 FCFA",
    rating: "4.5",
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=900",
    description:
      "Morceau hip-hop local, direct et rythme, inspire des rues de Brazzaville.",
    duration: "2:56",
    release: "2026",
  },
  {
    id: "zouk-1",
    name: "Douce Soiree",
    artist: "Kizzy",
    category: "Zouk",
    price: "500 FCFA",
    rating: "4.6",
    image: "https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=900",
    description:
      "Zouk romantique au tempo souple, parfait pour une ambiance detendue.",
    duration: "3:42",
    release: "2026",
  },
];
