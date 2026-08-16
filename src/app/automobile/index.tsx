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

const filters = ["Tous", "Vente", "Location", "Chauffeur"];

const listings = [
  {
    id: "vente-1",
    name: "Toyota Corolla 2018",
    category: "Vente",
    price: "6 500 000 FCFA",
    rating: "4.7",
    image:
      "https://images.unsplash.com/photo-1590362891991-f776e747a588?w=600",
  },
  {
    id: "vente-2",
    name: "Hyundai Tucson 2020",
    category: "Vente",
    price: "12 000 000 FCFA",
    rating: "4.8",
    image:
      "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=600",
  },
  {
    id: "location-1",
    name: "Location berline (jour)",
    category: "Location",
    price: "25 000 FCFA/jour",
    rating: "4.6",
    image:
      "https://images.unsplash.com/photo-1502877338535-766e1452684a?w=600",
  },
  {
    id: "location-2",
    name: "Location SUV (jour)",
    category: "Location",
    price: "40 000 FCFA/jour",
    rating: "4.7",
    image:
      "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=600",
  },
  {
    id: "chauffeur-1",
    name: "Chauffeur particulier",
    category: "Chauffeur",
    price: "50 000 FCFA/mois",
    rating: "4.5",
    image:
      "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=600",
  },
  {
    id: "chauffeur-2",
    name: "Chauffeur occasionnel",
    category: "Chauffeur",
    price: "10 000 FCFA/jour",
    rating: "4.4",
    image:
      "https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?w=600",
  },
];

export default function AutomobileScreen() {
  const router = useRouter();
  const [activeFilter, setActiveFilter] = useState("Tous");

  const filtered =
    activeFilter === "Tous"
      ? listings
      : listings.filter((l) => l.category === activeFilter);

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

          <Text className="text-lg font-bold text-white">Automobile</Text>

          <TouchableOpacity className="h-11 w-11 items-center justify-center rounded-full bg-[#102A43]">
            <Ionicons name="heart-outline" size={19} color="#FFFFFF" />
          </TouchableOpacity>
        </View>

        {/* SEARCH */}
        <View className="mx-5 mt-6 flex-row items-center rounded-2xl bg-[#102A43] px-4">
          <Ionicons name="search-outline" size={22} color="#8FA0B3" />

          <TextInput
            placeholder="Véhicule, location, chauffeur..."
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

        {/* LISTINGS */}
        <View className="mt-6 px-5">
          {filtered.map((listing) => (
            <TouchableOpacity
              key={listing.id}
              className="mb-4 flex-row overflow-hidden rounded-[22px] bg-white"
            >
              <View style={{ width: 110, height: 110 }}>
                <Image
                  source={{ uri: listing.image }}
                  style={{ width: 110, height: 110 }}
                  resizeMode="cover"
                />
              </View>

              <View className="flex-1 justify-center p-3">
                <View className="flex-row items-start justify-between">
                  <Text
                    numberOfLines={1}
                    className="flex-1 text-[14px] font-bold text-[#111923]"
                  >
                    {listing.name}
                  </Text>

                  <TouchableOpacity className="ml-2">
                    <Ionicons name="heart-outline" size={18} color="#8B95A1" />
                  </TouchableOpacity>
                </View>

                <Text className="mt-1 text-[11px] text-[#8B95A1]">
                  {listing.category}
                </Text>

                <View className="mt-2 flex-row items-center justify-between">
                  <Text className="text-[13px] font-extrabold text-[#071D33]">
                    {listing.price}
                  </Text>

                  <View className="flex-row items-center">
                    <Ionicons name="star" size={12} color="#FFD21C" />
                    <Text className="ml-1 text-xs font-bold text-[#555]">
                      {listing.rating}
                    </Text>
                  </View>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}