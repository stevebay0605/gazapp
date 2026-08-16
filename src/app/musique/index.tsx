import { useState } from "react";
import {
  Image,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

const filters = ["Tous", "Rumba", "Afrobeat", "Gospel", "Hip-Hop", "Zouk"];

const tracks = [
  {
    id: "rumba-1",
    name: "Mélodie du Congo",
    artist: "Orchestre Bantous",
    category: "Rumba",
    price: "500 FCFA",
    rating: "4.9",
    image:
      "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=600",
  },
  {
    id: "rumba-2",
    name: "Nostalgie",
    artist: "Les Merveilles",
    category: "Rumba",
    price: "500 FCFA",
    rating: "4.7",
    image:
      "https://images.unsplash.com/photo-1571330735066-03aaa9429d89?w=600",
  },
  {
    id: "afro-1",
    name: "Brazza Vibes",
    artist: "DJ Malonga",
    category: "Afrobeat",
    price: "700 FCFA",
    rating: "4.6",
    image:
      "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=600",
  },
  {
    id: "gospel-1",
    name: "Louange du matin",
    artist: "Chœur Sion",
    category: "Gospel",
    price: "500 FCFA",
    rating: "4.8",
    image:
      "https://images.unsplash.com/photo-1465847899084-d164df4dedc6?w=600",
  },
  {
    id: "hiphop-1",
    name: "Rue Poto-Poto",
    artist: "MC Steve",
    category: "Hip-Hop",
    price: "600 FCFA",
    rating: "4.5",
    image:
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600",
  },
  {
    id: "zouk-1",
    name: "Douce Soirée",
    artist: "Kizzy",
    category: "Zouk",
    price: "500 FCFA",
    rating: "4.6",
    image:
      "https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=600",
  },
];

export default function MusiqueScreen() {
  const router = useRouter();
  const [activeFilter, setActiveFilter] = useState("Tous");

  const filtered =
    activeFilter === "Tous"
      ? tracks
      : tracks.filter((t) => t.category === activeFilter);

  return (
    <View className="flex-1 bg-[#071D33]">
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 }}
      >
        {/* HEADER */}
        <View className="flex-row items-center justify-between px-5 pt-16">
          <TouchableOpacity
            onPress={() => router.back()}
            className="h-11 w-11 items-center justify-center rounded-full bg-[#102A43]"
          >
            <Ionicons name="chevron-back" size={22} color="#FFFFFF" />
          </TouchableOpacity>

          <Text className="text-lg font-bold text-white">Musique</Text>

          <TouchableOpacity className="h-11 w-11 items-center justify-center rounded-full bg-[#102A43]">
            <Ionicons name="headset-outline" size={19} color="#FFFFFF" />
          </TouchableOpacity>
        </View>

        {/* SEARCH */}
        <View className="mx-5 mt-6 flex-row items-center rounded-2xl bg-[#102A43] px-4">
          <Ionicons name="search-outline" size={22} color="#8FA0B3" />

          <TextInput
            placeholder="Titre, artiste, genre..."
            placeholderTextColor="#8295AA"
            className="ml-3 flex-1 py-4 text-[15px] text-white"
          />

          <TouchableOpacity className="h-10 w-10 items-center justify-center rounded-xl bg-[#FFD21C]">
            <Ionicons name="options-outline" size={19} color="#071D33" />
          </TouchableOpacity>
        </View>

        {/* FILTERS */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 20, gap: 10 }}
          className="mt-5"
        >
          {filters.map((f) => {
            const active = f === activeFilter;
            return (
              <TouchableOpacity
                key={f}
                onPress={() => setActiveFilter(f)}
                className={`rounded-full px-4 py-2.5 ${
                  active ? "bg-[#FFD21C]" : "bg-[#102A43]"
                }`}
              >
                <Text
                  className={`text-xs font-bold ${
                    active ? "text-[#071D33]" : "text-[#8FA0B3]"
                  }`}
                >
                  {f}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* TRACK GRID */}
        <View className="mt-6 flex-row flex-wrap justify-between px-5">
          {filtered.map((track) => (
            <TouchableOpacity
              key={track.id}
              className="mb-4 w-[47%] overflow-hidden rounded-[22px] bg-white"
            >
              <View style={{ height: 120, width: "100%", position: "relative" }}>
                <Image
                  source={{ uri: track.image }}
                  style={{ width: "100%", height: 120 }}
                  resizeMode="cover"
                />

                <View className="absolute inset-0 items-center justify-center bg-black/25">
                  <View className="h-9 w-9 items-center justify-center rounded-full bg-[#FFD21C]">
                    <Ionicons name="play" size={16} color="#071D33" />
                  </View>
                </View>

                <View className="absolute right-2 top-2 flex-row items-center rounded-full bg-white/90 px-2 py-1">
                  <Ionicons name="star" size={11} color="#FFD21C" />
                  <Text className="ml-1 text-[10px] font-bold text-[#333]">
                    {track.rating}
                  </Text>
                </View>
              </View>

              <View className="p-3">
                <Text
                  numberOfLines={1}
                  className="text-[13px] font-bold text-[#111923]"
                >
                  {track.name}
                </Text>

                <Text
                  numberOfLines={1}
                  className="mt-1 text-[11px] text-[#8B95A1]"
                >
                  {track.artist}
                </Text>

                <View className="mt-3 flex-row items-center justify-between">
                  <Text className="text-[12px] font-extrabold text-[#071D33]">
                    {track.price}
                  </Text>

                  <TouchableOpacity className="h-7 w-7 items-center justify-center rounded-full bg-[#FFD21C]">
                    <Ionicons name="add" size={16} color="#071D33" />
                  </TouchableOpacity>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}