import { useLocalSearchParams, useRouter } from "expo-router";
import {
  Dimensions,
  Image,
  Linking,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import { listings, formatPrice } from "./listings";

const SCREEN_WIDTH = Dimensions.get("window").width;

export default function ImmobilierDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const [isFavorite, setIsFavorite] = useState(false);
  const [activeImage, setActiveImage] = useState(0);

  const listing = listings.find((item) => item.id === id);

  if (!listing) {
    return (
      <View className="flex-1 items-center justify-center bg-[#071D33] px-5">
        <Ionicons name="alert-circle-outline" size={50} color="#FFD21C" />
        <Text className="mt-4 text-xl font-bold text-white">
          Annonce introuvable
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

  const handleCall = () => Linking.openURL(`tel:${listing.phone}`);

  const handleWhatsApp = () => {
    const phone = listing.phone.replace("+", "");
    Linking.openURL(`https://wa.me/${phone}`);
  };

  const handleOpenMap = () => {
    const url = `https://www.google.com/maps/search/?api=1&query=${listing.latitude},${listing.longitude}`;
    Linking.openURL(url);
  };

  return (
    <View className="flex-1 bg-[#071D33]">
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 140 }}
      >
        {/* GALLERY */}
        <View style={{ width: SCREEN_WIDTH, height: 300, position: "relative" }}>
          <ScrollView
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            onMomentumScrollEnd={(e) => {
              const index = Math.round(
                e.nativeEvent.contentOffset.x / SCREEN_WIDTH
              );
              setActiveImage(index);
            }}
          >
            {listing.images.map((img, index) => (
              <Image
                key={index}
                source={{ uri: img }}
                style={{ width: SCREEN_WIDTH, height: 300 }}
                resizeMode="cover"
              />
            ))}
          </ScrollView>

          <View className="absolute inset-0 bg-black/10" pointerEvents="none" />

          {listing.images.length > 1 && (
            <View className="absolute bottom-4 w-full flex-row justify-center">
              {listing.images.map((_, index) => (
                <View
                  key={index}
                  className="mx-1 h-2 rounded-full"
                  style={{
                    width: index === activeImage ? 18 : 8,
                    backgroundColor:
                      index === activeImage ? "#FFD21C" : "rgba(255,255,255,0.5)",
                  }}
                />
              ))}
            </View>
          )}

          <View className="absolute left-0 right-0 top-0 flex-row items-center justify-between px-5 pt-16">
            <TouchableOpacity
              onPress={() => router.back()}
              className="h-11 w-11 items-center justify-center rounded-full bg-[#071D33]/80"
            >
              <Ionicons name="chevron-back" size={22} color="#FFFFFF" />
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => setIsFavorite(!isFavorite)}
              className="h-11 w-11 items-center justify-center rounded-full bg-[#071D33]/80"
            >
              <Ionicons
                name={isFavorite ? "heart" : "heart-outline"}
                size={21}
                color={isFavorite ? "#FFD21C" : "#FFFFFF"}
              />
            </TouchableOpacity>
          </View>

          <View className="absolute left-5 z-10" style={{ bottom: 24 }}>
            <View className="self-start rounded-full bg-[#FFD21C] px-4 py-2">
              <Text className="text-xs font-extrabold text-[#071D33]">
                {listing.category}
              </Text>
            </View>
          </View>
        </View>

        {/* CONTENT */}
        <View className="rounded-t-[30px] bg-[#071D33] px-5 pt-6">
          <Text className="text-[24px] font-extrabold leading-8 text-white">
            {listing.name}
          </Text>

          <View className="mt-2 flex-row items-center">
            <Ionicons name="location-outline" size={14} color="#8FA0B3" />
            <Text className="ml-1.5 text-[13px] text-[#8FA0B3]">
              {listing.location}
            </Text>
          </View>

          <View className="mt-4 flex-row items-center">
            <View className="flex-row items-center rounded-full bg-[#102A43] px-3 py-2">
              <Ionicons name="star" size={15} color="#FFD21C" />
              <Text className="ml-1 text-xs font-bold text-white">
                {listing.rating}
              </Text>
            </View>

            <Text className="ml-3 text-xs text-[#8FA0B3]">
              {listing.reviews} avis
            </Text>
          </View>

          <View className="mt-6">
            <Text className="text-[26px] font-extrabold text-[#FFD21C]">
              {formatPrice(listing.price, listing.priceUnit)}
            </Text>
          </View>

          {/* SPECS */}
          <View className="mt-6 flex-row flex-wrap gap-3">
            {listing.bedrooms !== undefined && (
              <View className="w-[30%] items-center rounded-2xl bg-[#102A43] py-3">
                <Ionicons name="bed-outline" size={20} color="#FFD21C" />
                <Text className="mt-1 text-[13px] font-bold text-white">
                  {listing.bedrooms}
                </Text>
                <Text className="text-[10px] text-[#8FA0B3]">chambre(s)</Text>
              </View>
            )}

            {listing.surface !== undefined && (
              <View className="w-[30%] items-center rounded-2xl bg-[#102A43] py-3">
                <Ionicons name="resize-outline" size={20} color="#FFD21C" />
                <Text className="mt-1 text-[13px] font-bold text-white">
                  {listing.surface} m²
                </Text>
                <Text className="text-[10px] text-[#8FA0B3]">surface</Text>
              </View>
            )}

            {listing.furnished !== undefined && (
              <View className="w-[30%] items-center rounded-2xl bg-[#102A43] py-3">
                <Ionicons
                  name={listing.furnished ? "checkmark-circle-outline" : "close-circle-outline"}
                  size={20}
                  color="#FFD21C"
                />
                <Text className="mt-1 text-[13px] font-bold text-white">
                  {listing.furnished ? "Meublé" : "Non meublé"}
                </Text>
                <Text className="text-[10px] text-[#8FA0B3]">état</Text>
              </View>
            )}
          </View>

          {/* DESCRIPTION */}
          <View className="mt-7">
            <Text className="text-lg font-bold text-white">Description</Text>
            <Text className="mt-2 text-[14px] leading-6 text-[#9DAABB]">
              {listing.description}
            </Text>
          </View>

          {/* MAP */}
          <TouchableOpacity
            onPress={handleOpenMap}
            className="mt-7 overflow-hidden rounded-2xl bg-[#102A43]"
          >
            <View className="h-[110px] items-center justify-center bg-[#0B243D]">
              <Ionicons name="location" size={28} color="#FFD21C" />
            </View>
            <View className="flex-row items-center justify-between px-4 py-3">
              <View>
                <Text className="text-[13px] font-bold text-white">
                  {listing.location}
                </Text>
                <Text className="text-[11px] text-[#8FA0B3]">
                  Voir sur la carte
                </Text>
              </View>
              <Ionicons name="open-outline" size={18} color="#8FA0B3" />
            </View>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* CONTACT */}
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