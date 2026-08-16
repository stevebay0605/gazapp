import { useRouter } from "expo-router";
import {
  Image,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";

const categories = [
  {
    title: "Livraison",
    icon: "bicycle",
    route: "/livraison",
    image: "https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=500",
  },
  {
    title: "Immobilier",
    icon: "home",
    route: "/immobilier",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=500",
  },
  {
    title: "Dépannage",
    icon: "construct",
    route: "/depannage",
    image: "https://images.unsplash.com/photo-1487754180451-c456f719a1fc?w=500",
  },
  {
    title: "Construction",
    icon: "business",
    route: "/construction",
    image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=500",
  },
  {
    title: "Automobile",
    icon: "car-sport",
    route: "/automobile",
    image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=500",
  },
  {
    title: "Musique",
    icon: "musical-notes",
    route: "/musique",
    image: "https://images.unsplash.com/photo-1516280440614-37939bbacd81?w=500",
  },
];

const popularServices = [
  {
    title: "Bouteille de gaz",
    category: "Livraison",
    price: "6 000 FCFA",
    rating: "4.8",
    image: "https://images.unsplash.com/photo-1615485925600-97237c4fc1ec?w=600",
  },
  {
    title: "Repas à domicile",
    category: "Nourriture",
    price: "2 500 FCFA",
    rating: "4.6",
    image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=600",
  },
  {
    title: "Appartement moderne",
    category: "Immobilier",
    price: "80 000 FCFA",
    rating: "4.7",
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=600",
  },
];

export default function HomeScreen() {
  const router = useRouter();

  return (
    <View className="flex-1 bg-[#071D33]">
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 120 }}
      >
        {/* HEADER */}
        <View className="px-5 pt-16">
          <View className="flex-row items-center justify-between">
            <TouchableOpacity>
              <Ionicons name="menu-outline" size={28} color="#FFFFFF" />
            </TouchableOpacity>

            <View className="flex-row items-center gap-3">
              <TouchableOpacity className="relative h-11 w-11 items-center justify-center rounded-full bg-[#102A43]">
                <Ionicons
                  name="notifications-outline"
                  size={22}
                  color="#FFFFFF"
                />
                <View className="absolute right-2 top-2 h-2.5 w-2.5 rounded-full bg-[#FFD21C]" />
              </TouchableOpacity>

              <View
                className="items-center justify-center overflow-hidden rounded-full border-2 border-[#FFD21C]"
                style={{ width: 44, height: 44 }}
              >
                <Image
                  source={{ uri: "https://i.pravatar.cc/150?img=12" }}
                  style={{ width: 44, height: 44 }}
                />
              </View>
            </View>
          </View>

          <View className="mt-8">
            <Text className="text-[31px] font-bold text-white">Bonjour</Text>
            <Text className="mt-1 text-base text-[#A7B5C5]">
              Que recherchez-vous aujourd'hui ?
            </Text>
          </View>
        </View>

        {/* SEARCH */}
        <View className="mx-5 mt-6 flex-row items-center rounded-2xl bg-[#102A43] px-4">
          <Ionicons name="search-outline" size={22} color="#8FA0B3" />
          <TextInput
            placeholder="Rechercher un service..."
            placeholderTextColor="#8295AA"
            className="ml-3 flex-1 py-4 text-[15px] text-white"
          />
          <TouchableOpacity className="h-10 w-10 items-center justify-center rounded-xl bg-[#FFD21C]">
            <Ionicons name="options-outline" size={19} color="#071D33" />
          </TouchableOpacity>
        </View>

        {/* CATEGORIES */}
        <View className="mt-8">
          <View className="mb-4 flex-row items-center justify-between px-5">
            <Text className="text-xl font-bold text-white">
              Catégories principales
            </Text>
            <TouchableOpacity>
              <Text className="font-semibold text-[#FFD21C]">Voir tout</Text>
            </TouchableOpacity>
          </View>

          <View className="flex-row flex-wrap justify-between px-5">
            {categories.map((category) => (
              <TouchableOpacity
                key={category.title}
                onPress={() => {
                  if (category.route) router.push(category.route as any);
                }}
                className="mb-3 w-[31.5%] overflow-hidden rounded-2xl bg-white"
              >
                <View style={{ height: 82, width: "100%" }}>
                  <Image
                    source={{ uri: category.image }}
                    style={{ width: "100%", height: 82 }}
                    resizeMode="cover"
                  />
                  <View className="absolute inset-0 bg-black/20" />
                  <View className="absolute left-3 top-3 h-9 w-9 items-center justify-center rounded-full bg-[#FFD21C]">
                    <Ionicons
                      name={category.icon as any}
                      size={20}
                      color="#071D33"
                    />
                  </View>
                </View>

                <View className="px-2 py-2.5">
                  <Text className="text-center text-[12px] font-bold text-[#17202A]">
                    {category.title}
                  </Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* BANNER */}
        <View
          className="mx-5 mt-7 overflow-hidden rounded-[26px]"
          style={{
            flex: 1,
            position: "relative",
          }}
        >
          <LinearGradient
            colors={["#FFD21C", "#F2B900"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={{
              height: 185,
              position: "relative",
              overflow: "hidden",
              borderRadius: 26,
              flexDirection: "row",
            }}
          >
            <View
              style={{
                width: "65%",
                height: "100%",
                justifyContent: "center",
                paddingLeft: 20,
                paddingRight: 8,
                zIndex: 2,
              }}
            >
              <View className="mb-3 self-start rounded-full bg-[#071D33] px-3 py-1">
                <Text className="text-[10px] font-bold text-[#FFD21C]">
                  LIVRAISON RAPIDE
                </Text>
              </View>

              <Text className="text-[22px] font-extrabold leading-7 text-[#071D33]">
                Tout ce dont vous avez besoin.
              </Text>

              <Text className="mt-2 text-[11px] leading-4 text-[#273747]">
                Commandez en quelques clics et recevez vos produits à domicile.
              </Text>

              <TouchableOpacity
                onPress={() => router.push("/livraison" as any)}
                className="mt-3 flex-row items-center self-start rounded-xl bg-[#071D33] px-4 py-3"
              >
                <Text className=" text-[13px] font-bold text-white">
                  Commander
                </Text>
                <Ionicons
                  name="arrow-forward"
                  size={17}
                  color="#FFD21C"
                  style={{ marginLeft: 8 }}
                />
              </TouchableOpacity>
            </View>

            <View
              style={{
                width: "35%",
                height: 185,
                overflow: "hidden",
              }}
            >
              <Image
                source={{
                  uri: "https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=700",
                }}
                style={{
                  position: "absolute",
                  right: 0,
                  bottom: 0,
                  width: 125,
                  height: 185,
                }}
                resizeMode="cover"
              />
            </View>

            <LinearGradient
              colors={[
                "rgba(255,210,28,1)",
                "rgba(255,210,28,0.75)",
                "rgba(255,210,28,0)",
              ]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={{
                position: "absolute",
                left: 0,
                top: 0,
                bottom: 0,
                width: 170,
                zIndex: 1,
              }}
              pointerEvents="none"
            />
          </LinearGradient>
        </View>

        {/* POPULAR SERVICES */}
        <View className="mt-8">
          <View className="mb-4 flex-row items-center justify-between px-5">
            <Text className="text-xl font-bold text-white">
              Services populaires
            </Text>
            <TouchableOpacity>
              <Text className="font-semibold text-[#FFD21C]">Voir tout</Text>
            </TouchableOpacity>
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingHorizontal: 20, gap: 14 }}
          >
            {popularServices.map((service) => (
              <TouchableOpacity
                key={service.title}
                className="w-[190px] overflow-hidden rounded-[22px] bg-white"
              >
                <View style={{ height: 135, width: "100%", position: "relative" }}>
                  <Image
                    source={{ uri: service.image }}
                    style={{ width: "100%", height: 135 }}
                    resizeMode="cover"
                  />
                  <TouchableOpacity className="absolute right-3 top-3 h-8 w-8 items-center justify-center rounded-full bg-white/90">
                    <Ionicons name="heart-outline" size={17} color="#071D33" />
                  </TouchableOpacity>
                </View>

                <View className="p-3">
                  <Text className="text-[15px] font-bold text-[#111923]">
                    {service.title}
                  </Text>
                  <Text className="mt-1 text-xs text-[#8B95A1]">
                    {service.category}
                  </Text>

                  <View className="mt-3 flex-row items-center justify-between">
                    <Text className="text-[13px] font-extrabold text-[#071D33]">
                      {service.price}
                    </Text>
                    <View className="flex-row items-center">
                      <Ionicons name="star" size={13} color="#FFD21C" />
                      <Text className="ml-1 text-xs font-bold text-[#555]">
                        {service.rating}
                      </Text>
                    </View>
                  </View>
                </View>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* WHY US */}
        <View className="mx-5 mt-9">
          <Text className="mb-4 text-xl font-bold text-white">
            Pourquoi nous choisir ?
          </Text>
          <View className="flex-row justify-between">
            <Feature
              icon="flash-outline"
              title="Rapide"
              text="Commandez en quelques clics"
            />
            <Feature
              icon="shield-checkmark-outline"
              title="Sécurisé"
              text="Paiements protégés"
            />
            <Feature
              icon="location-outline"
              title="Proche"
              text="Services à proximité"
            />
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

function Feature({
  icon,
  title,
  text,
}: {
  icon: any;
  title: string;
  text: string;
}) {
  return (
    <View className="w-[31%] rounded-2xl bg-[#102A43] p-3">
      <View className="h-9 w-9 items-center justify-center rounded-xl bg-[#FFD21C]">
        <Ionicons name={icon} size={18} color="#071D33" />
      </View>
      <Text className="mt-3 text-[13px] font-bold text-white">{title}</Text>
      <Text className="mt-1 text-[10px] leading-4 text-[#8FA0B3]">{text}</Text>
    </View>
  );
}