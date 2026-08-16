import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import {
  Image,
  Linking,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { services } from "./services";

export default function DepannageDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams();

  const service = services.find((item) => item.id === id);

  if (!service) {
    return (
      <View className="flex-1 items-center justify-center bg-[#071D33] px-5">
        <Ionicons name="alert-circle-outline" size={50} color="#FFD21C" />
        <Text className="mt-4 text-xl font-bold text-white">
          Service introuvable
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

  const selectedService = service;

  function handleCall() {
    Linking.openURL(`tel:${selectedService.phone}`);
  }

  function handleWhatsApp() {
    Linking.openURL(`https://wa.me/${selectedService.phone.replace("+", "")}`);
  }

  return (
    <View className="flex-1 bg-[#071D33]">
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 145 }}
      >
        <View className="relative h-[320px]">
          <Image
            source={{ uri: selectedService.image }}
            className="h-full w-full"
            resizeMode="cover"
          />
          <View className="absolute inset-0 bg-black/25" />

          <View className="absolute left-0 right-0 top-0 flex-row items-center justify-between px-5 pt-16">
            <TouchableOpacity
              onPress={() => router.back()}
              className="h-11 w-11 items-center justify-center rounded-full bg-[#071D33]/80"
            >
              <Ionicons name="chevron-back" size={22} color="#FFFFFF" />
            </TouchableOpacity>

            <View className="h-11 w-11 items-center justify-center rounded-full bg-[#071D33]/80">
              <Ionicons name="construct-outline" size={21} color="#FFD21C" />
            </View>
          </View>

          <View className="absolute bottom-5 left-5 rounded-full bg-[#FFD21C] px-4 py-2">
            <Text className="text-xs font-extrabold text-[#071D33]">
              {selectedService.category}
            </Text>
          </View>
        </View>

        <View className="rounded-t-[30px] bg-[#071D33] px-5 pt-6">
          <Text className="text-[25px] font-extrabold leading-8 text-white">
            {selectedService.name}
          </Text>

          <View className="mt-3 flex-row items-center">
            <View className="flex-row items-center rounded-full bg-[#102A43] px-3 py-2">
              <Ionicons name="star" size={15} color="#FFD21C" />
              <Text className="ml-1 text-xs font-bold text-white">
                {selectedService.rating}
              </Text>
            </View>

            <View className="ml-3 flex-row items-center">
              <Ionicons name="time-outline" size={15} color="#8FA0B3" />
              <Text className="ml-1 text-xs text-[#8FA0B3]">
                {selectedService.responseTime}
              </Text>
            </View>
          </View>

          <Text className="mt-6 text-[26px] font-extrabold text-[#FFD21C]">
            {selectedService.price}
          </Text>

          <View className="mt-7">
            <Text className="text-lg font-bold text-white">Description</Text>
            <Text className="mt-2 text-[14px] leading-6 text-[#9DAABB]">
              {selectedService.description}
            </Text>
          </View>

          <View className="mt-7 rounded-2xl bg-[#102A43] p-4">
            <Text className="mb-3 text-sm font-bold text-white">
              Ce service inclut
            </Text>

            {selectedService.includes.map((item) => (
              <View key={item} className="mb-3 flex-row items-center">
                <Ionicons
                  name="checkmark-circle"
                  size={18}
                  color="#FFD21C"
                />
                <Text className="ml-2 text-[13px] text-[#D6DEE8]">{item}</Text>
              </View>
            ))}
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
            Demander
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
