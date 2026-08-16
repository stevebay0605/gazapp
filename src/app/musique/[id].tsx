import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import {
  Alert,
  Image,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { tracks } from "./tracks";

export default function MusicDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const [isPlaying, setIsPlaying] = useState(false);

  const track = tracks.find((item) => item.id === id);

  if (!track) {
    return (
      <View className="flex-1 items-center justify-center bg-[#071D33] px-5">
        <Ionicons name="alert-circle-outline" size={50} color="#FFD21C" />
        <Text className="mt-4 text-xl font-bold text-white">
          Titre introuvable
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

  function handleBuy() {
   Alert.alert("Achat", "Le paiement musique sera connecte prochainement.");
  }

  return (
    <View className="flex-1 bg-[#071D33]">
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 150 }}
      >
        <View className="relative h-[360px]">
          <Image
            source={{ uri: track.image }}
            className="h-full w-full"
            resizeMode="cover"
          />
          <View className="absolute inset-0 bg-black/35" />

          <View className="absolute left-0 right-0 top-0 flex-row items-center justify-between px-5 pt-16">
            <TouchableOpacity
              onPress={() => router.back()}
              className="h-11 w-11 items-center justify-center rounded-full bg-[#071D33]/80"
            >
              <Ionicons name="chevron-back" size={22} color="#FFFFFF" />
            </TouchableOpacity>

            <View className="h-11 w-11 items-center justify-center rounded-full bg-[#071D33]/80">
              <Ionicons name="musical-notes-outline" size={21} color="#FFD21C" />
            </View>
          </View>

          <TouchableOpacity
            onPress={() => setIsPlaying((value) => !value)}
            className="h-20 w-20 items-center justify-center rounded-full bg-[#FFD21C]"
            style={{
              position: "absolute",
              left: "50%",
              top: "50%",
              marginLeft: -40,
              marginTop: -40,
            }}
          >
            <Ionicons
              name={isPlaying ? "pause" : "play"}
              size={34}
              color="#071D33"
            />
          </TouchableOpacity>

          <View className="absolute bottom-5 left-5 rounded-full bg-[#FFD21C] px-4 py-2">
            <Text className="text-xs font-extrabold text-[#071D33]">
              {track.category}
            </Text>
          </View>
        </View>

        <View className="rounded-t-[30px] bg-[#071D33] px-5 pt-6">
          <Text className="text-[25px] font-extrabold leading-8 text-white">
            {track.name}
          </Text>
          <Text className="mt-2 text-base font-bold text-[#FFD21C]">
            {track.artist}
          </Text>

          <View className="mt-4 flex-row items-center">
            <View className="flex-row items-center rounded-full bg-[#102A43] px-3 py-2">
              <Ionicons name="star" size={15} color="#FFD21C" />
              <Text className="ml-1 text-xs font-bold text-white">
                {track.rating}
              </Text>
            </View>

            <View className="ml-3 flex-row items-center">
              <Ionicons name="time-outline" size={15} color="#8FA0B3" />
              <Text className="ml-1 text-xs text-[#8FA0B3]">
                {track.duration}
              </Text>
            </View>

            <View className="ml-3 flex-row items-center">
              <Ionicons name="calendar-outline" size={15} color="#8FA0B3" />
              <Text className="ml-1 text-xs text-[#8FA0B3]">
                {track.release}
              </Text>
            </View>
          </View>

          <Text className="mt-6 text-[26px] font-extrabold text-[#FFD21C]">
            {track.price}
          </Text>

          <View className="mt-7">
            <Text className="text-lg font-bold text-white">Description</Text>
            <Text className="mt-2 text-[14px] leading-6 text-[#9DAABB]">
              {track.description}
            </Text>
          </View>
        </View>
      </ScrollView>

      <View className="absolute bottom-0 left-0 right-0 border-t border-[#18344F] bg-[#0B243D] px-5 pb-8 pt-4">
        <TouchableOpacity
          onPress={handleBuy}
          className="flex-row items-center justify-center rounded-2xl bg-[#FFD21C] py-4"
        >
          <Ionicons name="download-outline" size={19} color="#071D33" />
          <Text className="ml-2 text-[14px] font-extrabold text-[#071D33]">
            Acheter le titre
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
