import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import {
  Image,
  Linking,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { listings } from "./listings";

export default function AutomobileDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const [isFavorite, setIsFavorite] = useState(false);

  const listing = listings.find((item) => item.id === id);

  if (!listing) {
    return (
      <View className="flex-1 items-center justify-center bg-[#071D33] px-5">
        <Ionicons name="alert-circle-outline" size={50} color="#FFD21C" />
        <Text className="mt-4 text-xl font-bold text-white">
          Offre introuvable
        </Text>
        <TouchableOpacity
          onPress={() => router.back()}
          className="mt-6 rounded-2xl bg-[#FFD21C] px-6 py-4"
        >
          <Text className="font-bold text-[#071D33]">Retour</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const selectedListing = listing;

  function handleCall() {
    Linking.openURL(`tel:${selectedListing.phone}`);
  }

  function handleWhatsApp() {
    Linking.openURL(`https://wa.me/${selectedListing.phone.replace("+", "")}`);
  }

  return (
    <View className="flex-1 bg-[#071D33]">
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 145 }}
      >
        <View className="relative h-[330px]">
          <Image
            source={{ uri: selectedListing.image }}
            className="h-full w-full"
            resizeMode="cover"
          />
          <View className="absolute inset-0 bg-black/20" />

          <View className="absolute left-0 right-0 top-0 flex-row items-center justify-between px-5 pt-16">
            <TouchableOpacity
              onPress={() => router.back()}
              className="h-11 w-11 items-center justify-center rounded-full bg-[#071D33]/80"
            >
              <Ionicons name="chevron-back" size={22} color="#FFFFFF" />
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => setIsFavorite((value) => !value)}
              className="h-11 w-11 items-center justify-center rounded-full bg-[#071D33]/80"
            >
              <Ionicons
                name={isFavorite ? "heart" : "heart-outline"}
                size={21}
                color={isFavorite ? "#FFD21C" : "#FFFFFF"}
              />
            </TouchableOpacity>
          </View>

          <View className="absolute bottom-5 left-5 rounded-full bg-[#FFD21C] px-4 py-2">
            <Text className="text-xs font-extrabold text-[#071D33]">
              {selectedListing.category}
            </Text>
          </View>
        </View>

        <View className="rounded-t-[30px] bg-[#071D33] px-5 pt-6">
          <Text className="text-[25px] font-extrabold leading-8 text-white">
            {selectedListing.name}
          </Text>

          <View className="mt-3 flex-row items-center">
            <View className="flex-row items-center rounded-full bg-[#102A43] px-3 py-2">
              <Ionicons name="star" size={15} color="#FFD21C" />
              <Text className="ml-1 text-xs font-bold text-white">
                {selectedListing.rating}
              </Text>
            </View>

            <View className="ml-3 flex-row items-center">
              <Ionicons name="location-outline" size={15} color="#8FA0B3" />
              <Text className="ml-1 text-xs text-[#8FA0B3]">
                {selectedListing.location}
              </Text>
            </View>
          </View>

          <Text className="mt-6 text-[26px] font-extrabold text-[#FFD21C]">
            {selectedListing.price}
          </Text>

          <View className="mt-6 flex-row flex-wrap gap-3">
            {selectedListing.specs.map((spec) => (
              <View
                key={spec}
                className="rounded-2xl bg-[#102A43] px-4 py-3"
              >
                <Text className="text-xs font-bold text-white">{spec}</Text>
              </View>
            ))}
          </View>

          <View className="mt-7">
            <Text className="text-lg font-bold text-white">Description</Text>
            <Text className="mt-2 text-[14px] leading-6 text-[#9DAABB]">
              {selectedListing.description}
            </Text>
          </View>
        </View>
      </ScrollView>

      <View className="absolute bottom-0 left-0 right-0 flex-row gap-3 border-t border-[#18344F] bg-[#0B243D] px-5 pb-8 pt-4">
        <TouchableOpacity
          onPress={handleCall}
          className="flex-1 flex-row items-center justify-center rounded-2xl bg-[#102A43] py-4"
        >
          <Ionicons name="call-outline" size={19} color="#FFFFFF" />
          <Text className="ml-2 text-[14px] font-bold text-white">Appeler</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={handleWhatsApp}
          className="flex-1 flex-row items-center justify-center rounded-2xl bg-[#FFD21C] py-4"
        >
          <Ionicons name="logo-whatsapp" size={19} color="#071D33" />
          <Text className="ml-2 text-[14px] font-bold text-[#071D33]">
            WhatsApp
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
