import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useMemo } from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";

import { useCartStore } from "../../store/cartStore";

const DELIVERY_FEE = 1500;

function formatPrice(price: number) {
  return `${price.toLocaleString("fr-FR")} FCFA`;
}

export default function SuccessScreen() {
  const router = useRouter();
  const items = useCartStore((state) => state.items);
  const clearCart = useCartStore((state) => state.clearCart);

  const orderNumber = useMemo(() => {
    const value = Math.floor(100000 + Math.random() * 900000);
    return `GZ-${value}`;
  }, []);

  const subtotal = items.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const itemCount = items.reduce((total, item) => total + item.quantity, 0);
  const deliveryFee = items.length > 0 ? DELIVERY_FEE : 0;
  const total = subtotal + deliveryFee;

  function handleBackHome() {
    clearCart();
    router.replace("/");
  }

  function handleTracking() {
    router.replace("/livraison/tracking");
  }

  return (
    <View className="flex-1 bg-[#071D33]">
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          flexGrow: 1,
          justifyContent: "center",
          paddingHorizontal: 20,
          paddingVertical: 56,
        }}
      >
        <View className="items-center">
          <View className="h-28 w-28 items-center justify-center rounded-full bg-[#FFD21C]">
            <Ionicons name="checkmark" size={58} color="#071D33" />
          </View>

          <Text className="mt-7 text-center text-[27px] font-extrabold leading-9 text-white">
            Commande confirmée
          </Text>

          <Text className="mt-3 text-center text-sm leading-6 text-[#8FA0B3]">
            Votre commande a été enregistrée. Un livreur sera assigné dans
            quelques instants.
          </Text>
        </View>

        <View className="mt-8 rounded-[26px] bg-[#102A43] p-5">
          <View className="flex-row items-center justify-between">
            <Text className="text-sm text-[#8FA0B3]">Numéro commande</Text>
            <Text className="text-sm font-extrabold text-[#FFD21C]">
              {orderNumber}
            </Text>
          </View>

          <View className="my-4 h-[1px] bg-[#24415B]" />

          <SummaryRow
            icon="bag-handle-outline"
            label="Articles"
            value={`${itemCount} article${itemCount > 1 ? "s" : ""}`}
          />

          <SummaryRow
            icon="time-outline"
            label="Temps estimé"
            value="25 - 40 min"
          />

          <SummaryRow
            icon="cash-outline"
            label="Total payé"
            value={formatPrice(total)}
          />
        </View>

        <View className="mt-8 rounded-[24px] border border-[#18344F] bg-[#0B243D] p-4">
          <View className="flex-row">
            <View className="h-10 w-10 items-center justify-center rounded-xl bg-[#FFD21C]">
              <Ionicons name="bicycle-outline" size={21} color="#071D33" />
            </View>

            <View className="ml-3 flex-1">
              <Text className="text-sm font-bold text-white">
                Préparation en cours
              </Text>

              <Text className="mt-1 text-[12px] leading-5 text-[#8FA0B3]">
                Vous pouvez suivre l’avancement de la livraison depuis l’écran
                de suivi.
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>

      <View className="border-t border-[#18344F] bg-[#0B243D] px-5 pb-8 pt-4">
        <TouchableOpacity
          onPress={handleTracking}
          className="flex-row items-center justify-center rounded-2xl bg-[#FFD21C] py-4"
        >
          <Text className="font-extrabold text-[#071D33]">
            Suivre la commande
          </Text>

          <Ionicons
            name="navigate-outline"
            size={18}
            color="#071D33"
            style={{ marginLeft: 8 }}
          />
        </TouchableOpacity>

        <TouchableOpacity
          onPress={handleBackHome}
          className="mt-3 flex-row items-center justify-center rounded-2xl bg-[#102A43] py-4"
        >
          <Text className="font-extrabold text-white">Retour à l’accueil</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

function SummaryRow({
  icon,
  label,
  value,
}: {
  icon: React.ComponentProps<typeof Ionicons>["name"];
  label: string;
  value: string;
}) {
  return (
    <View className="mb-4 flex-row items-center justify-between last:mb-0">
      <View className="flex-row items-center">
        <Ionicons name={icon} size={18} color="#FFD21C" />
        <Text className="ml-2 text-sm text-[#8FA0B3]">{label}</Text>
      </View>

      <Text className="text-sm font-bold text-white">{value}</Text>
    </View>
  );
}