import { Ionicons } from "@expo/vector-icons";
import { Href, useRouter } from "expo-router";
import {
  Image,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

type ServiceCategory = {
  title: string;
  subtitle: string;
  icon: React.ComponentProps<typeof Ionicons>["name"];
  route: Href;
  image: string;
};

const serviceCategories: ServiceCategory[] = [
  {
    title: "Livraison",
    subtitle: "Gaz, nourriture, charbon, bois, carburant",
    icon: "bicycle",
    route: "/livraison",
    image: "https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=700",
  },
  {
    title: "Immobilier",
    subtitle: "Appartements, studios, villas, parcelles",
    icon: "home",
    route: "/immobilier",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=700",
  },
  {
    title: "Dépannage",
    subtitle: "Auto, froid, climatisation, électricité",
    icon: "construct",
    route: "/depannage",
    image: "https://images.unsplash.com/photo-1487754180451-c456f719a1fc?w=700",
  },
  {
    title: "Construction",
    subtitle: "Maçonnerie, plomberie, peinture, plans",
    icon: "business",
    route: "/construction",
    image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=700",
  },
  {
    title: "Automobile",
    subtitle: "Vente, location, chauffeur",
    icon: "car-sport",
    route: "/automobile",
    image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=700",
  },
  {
    title: "Musique",
    subtitle: "Rumba, afrobeat, gospel, hip-hop, zouk",
    icon: "musical-notes",
    route: "/musique",
    image: "https://images.unsplash.com/photo-1516280440614-37939bbacd81?w=700",
  },
];

export default function CategoriesScreen() {
  const router = useRouter();

  return (
    <View className="flex-1 bg-[#071D33]">
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 120 }}
      >
        <View className="px-5 pt-16">
          <Text className="text-[28px] font-extrabold text-white">
            Services
          </Text>

          <Text className="mt-2 text-sm leading-5 text-[#8FA0B3]">
            Choisissez une catégorie et trouvez rapidement le service dont vous
            avez besoin.
          </Text>
        </View>

        <View className="mt-6 px-5">
          {serviceCategories.map((category) => (
            <TouchableOpacity
              key={category.title}
              activeOpacity={0.9}
              onPress={() => router.push(category.route)}
              className="mb-4 overflow-hidden rounded-[24px] bg-white"
            >
              <View className="relative h-[145px]">
                <Image
                  source={{ uri: category.image }}
                  className="h-full w-full"
                  resizeMode="cover"
                />

                <View className="absolute inset-0 bg-black/30" />

                <View className="absolute left-4 top-4 h-11 w-11 items-center justify-center rounded-full bg-[#FFD21C]">
                  <Ionicons
                    name={category.icon}
                    size={22}
                    color="#071D33"
                  />
                </View>
              </View>

              <View className="flex-row items-center justify-between p-4">
                <View className="flex-1 pr-3">
                  <Text className="text-[16px] font-extrabold text-[#111923]">
                    {category.title}
                  </Text>

                  <Text className="mt-1 text-[12px] leading-5 text-[#7B8794]">
                    {category.subtitle}
                  </Text>
                </View>

                <View className="h-10 w-10 items-center justify-center rounded-full bg-[#071D33]">
                  <Ionicons
                    name="chevron-forward"
                    size={18}
                    color="#FFD21C"
                  />
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}