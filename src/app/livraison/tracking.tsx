import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import type { ComponentProps } from "react";
import { Linking, ScrollView, Text, TouchableOpacity, View } from "react-native";

type IconName = ComponentProps<typeof Ionicons>["name"];

const steps: {
  title: string;
  description: string;
  time: string;
  icon: IconName;
  status: "done" | "active" | "pending";
}[] = [
  {
    title: "Commande confirmée",
    description: "Votre commande a bien été enregistrée.",
    time: "Maintenant",
    icon: "checkmark-circle-outline",
    status: "done",
  },
  {
    title: "Préparation",
    description: "Le vendeur prépare vos articles.",
    time: "5 - 10 min",
    icon: "cube-outline",
    status: "active",
  },
  {
    title: "Livreur assigné",
    description: "Un livreur prendra votre commande.",
    time: "10 - 15 min",
    icon: "person-outline",
    status: "pending",
  },
  {
    title: "En livraison",
    description: "Votre commande arrive à votre adresse.",
    time: "25 - 40 min",
    icon: "bicycle-outline",
    status: "pending",
  },
];

export default function TrackingScreen() {
  const router = useRouter();

  function handleCallDriver() {
    Linking.openURL("tel:+242069339097");
  }

  return (
    <View className="flex-1 bg-[#071D33]">
      <View className="flex-row items-center justify-between px-5 pb-4 pt-16">
        <TouchableOpacity
          onPress={() => router.replace("/")}
          className="h-11 w-11 items-center justify-center rounded-full bg-[#102A43]"
        >
          <Ionicons name="close" size={22} color="#FFFFFF" />
        </TouchableOpacity>

        <View className="items-center">
          <Text className="text-lg font-bold text-white">Suivi</Text>
          <Text className="mt-0.5 text-[10px] text-[#8FA0B3]">
            Commande GZ-245918
          </Text>
        </View>

        <View className="h-11 w-11" />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 150 }}
      >
        <View className="mt-5 rounded-[28px] bg-[#102A43] p-5">
          <View className="flex-row items-center">
            <View className="h-14 w-14 items-center justify-center rounded-2xl bg-[#FFD21C]">
              <Ionicons name="bicycle-outline" size={28} color="#071D33" />
            </View>

            <View className="ml-4 flex-1">
              <Text className="text-[18px] font-extrabold text-white">
                Préparation en cours
              </Text>

              <Text className="mt-1 text-[12px] leading-5 text-[#8FA0B3]">
                Livraison estimée entre 25 et 40 minutes.
              </Text>
            </View>
          </View>
        </View>

        <View className="mt-7">
          <Text className="mb-4 text-lg font-bold text-white">
            Avancement
          </Text>

          {steps.map((step, index) => (
            <View key={step.title} className="flex-row">
              <View className="items-center">
                <View
                  className={`h-10 w-10 items-center justify-center rounded-full ${
                    step.status === "pending" ? "bg-[#102A43]" : "bg-[#FFD21C]"
                  }`}
                >
                  <Ionicons
                    name={step.icon}
                    size={20}
                    color={step.status === "pending" ? "#8FA0B3" : "#071D33"}
                  />
                </View>

                {index < steps.length - 1 && (
                  <View
                    className={`h-16 w-[2px] ${
                      step.status === "done" ? "bg-[#FFD21C]" : "bg-[#18344F]"
                    }`}
                  />
                )}
              </View>

              <View className="ml-4 flex-1 pb-6">
                <View className="flex-row items-center justify-between">
                  <Text
                    className={`text-[15px] font-bold ${
                      step.status === "pending" ? "text-[#8FA0B3]" : "text-white"
                    }`}
                  >
                    {step.title}
                  </Text>

                  <Text className="text-[11px] font-bold text-[#FFD21C]">
                    {step.time}
                  </Text>
                </View>

                <Text className="mt-1 text-[12px] leading-5 text-[#8FA0B3]">
                  {step.description}
                </Text>
              </View>
            </View>
          ))}
        </View>

        <View className="mt-2 rounded-[24px] bg-[#102A43] p-4">
          <View className="flex-row items-center">
            <View className="h-12 w-12 items-center justify-center rounded-full bg-[#071D33]">
              <Ionicons name="person" size={22} color="#FFD21C" />
            </View>

            <View className="ml-3 flex-1">
              <Text className="text-sm font-bold text-white">
                Livreur bientôt assigné
              </Text>

              <Text className="mt-1 text-[11px] text-[#8FA0B3]">
                Vous recevrez ses informations dès le départ.
              </Text>
            </View>

            <TouchableOpacity
              onPress={handleCallDriver}
              className="h-10 w-10 items-center justify-center rounded-full bg-[#FFD21C]"
            >
              <Ionicons name="call-outline" size={18} color="#071D33" />
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>

      <View className="absolute bottom-0 left-0 right-0 border-t border-[#18344F] bg-[#0B243D] px-5 pb-8 pt-4">
        <TouchableOpacity
          onPress={() => router.replace("/")}
          className="flex-row items-center justify-center rounded-2xl bg-[#FFD21C] py-4"
        >
          <Text className="font-extrabold text-[#071D33]">
            Retour à l’accueil
          </Text>

          <Ionicons
            name="home-outline"
            size={18}
            color="#071D33"
            style={{ marginLeft: 8 }}
          />
        </TouchableOpacity>
      </View>
    </View>
  );
}