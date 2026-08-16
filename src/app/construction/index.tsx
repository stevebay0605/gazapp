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

const filters = [
  "Tous",
  "Maçonnerie",
  "Carrelage",
  "Architecture",
  "Vente de plans",
  "Charpente",
  "Plomberie",
  "Peinture",
  "Soudure",
];

const services = [
  {
    id: "maconnerie",
    name: "Maçon qualifié (journée)",
    category: "Maçonnerie",
    price: "15 000 FCFA",
    rating: "4.6",
    image:
      "https://images.unsplash.com/photo-1541976590-713941681591?w=600",
  },
  {
    id: "carrelage",
    name: "Pose de carrelage (m²)",
    category: "Carrelage",
    price: "5 000 FCFA",
    rating: "4.5",
    image:
      "https://images.unsplash.com/photo-1615529182904-14819c35db37?w=600",
  },
  {
    id: "architecture",
    name: "Plan architectural",
    category: "Architecture",
    price: "150 000 FCFA",
    rating: "4.8",
    image:
      "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=600",
  },
  {
    id: "vente-plans",
    name: "Plan de maison type",
    category: "Vente de plans",
    price: "50 000 FCFA",
    rating: "4.4",
    image:
      "https://images.unsplash.com/photo-1503387837-b154d5074bd2?w=600",
  },
  {
    id: "charpente",
    name: "Charpentier (journée)",
    category: "Charpente",
    price: "12 000 FCFA",
    rating: "4.5",
    image:
      "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600",
  },
  {
    id: "plomberie",
    name: "Plombier (intervention)",
    category: "Plomberie",
    price: "8 000 FCFA",
    rating: "4.6",
    image:
      "https://images.unsplash.com/photo-1607472829122-63f2c07e9e4a?w=600",
  },
  {
    id: "peinture",
    name: "Peintre en bâtiment (m²)",
    category: "Peinture",
    price: "2 500 FCFA",
    rating: "4.7",
    image:
      "https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=600",
  },
  {
    id: "soudure",
    name: "Soudeur (intervention)",
    category: "Soudure",
    price: "10 000 FCFA",
    rating: "4.5",
    image:
      "https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=600",
  },
];

export default function ConstructionScreen() {
  const router = useRouter();
  const [activeFilter, setActiveFilter] = useState("Tous");

  const filtered =
    activeFilter === "Tous"
      ? services
      : services.filter((s) => s.category === activeFilter);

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

          <Text className="text-lg font-bold text-white">Construction</Text>

          <TouchableOpacity className="h-11 w-11 items-center justify-center rounded-full bg-[#102A43]">
            <Ionicons name="hammer-outline" size={19} color="#FFFFFF" />
          </TouchableOpacity>
        </View>

        {/* SEARCH */}
        <View className="mx-5 mt-6 flex-row items-center rounded-2xl bg-[#102A43] px-4">
          <Ionicons name="search-outline" size={22} color="#8FA0B3" />

          <TextInput
            placeholder="Maçon, plombier, peintre..."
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

        {/* SERVICE GRID */}
        <View className="mt-6 flex-row flex-wrap justify-between px-5">
          {filtered.map((service) => (
            <TouchableOpacity
              key={service.id}
              className="mb-4 w-[47%] overflow-hidden rounded-[22px] bg-white"
            >
              <View style={{ height: 120, width: "100%", position: "relative" }}>
                <Image
                  source={{ uri: service.image }}
                  style={{ width: "100%", height: 120 }}
                  resizeMode="cover"
                />

                <View className="absolute right-2 top-2 flex-row items-center rounded-full bg-white/90 px-2 py-1">
                  <Ionicons name="star" size={11} color="#FFD21C" />
                  <Text className="ml-1 text-[10px] font-bold text-[#333]">
                    {service.rating}
                  </Text>
                </View>
              </View>

              <View className="p-3">
                <Text
                  numberOfLines={1}
                  className="text-[13px] font-bold text-[#111923]"
                >
                  {service.name}
                </Text>

                <Text className="mt-1 text-[11px] text-[#8B95A1]">
                  {service.category}
                </Text>

                <View className="mt-3 flex-row items-center justify-between">
                  <Text className="text-[12px] font-extrabold text-[#071D33]">
                    {service.price}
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