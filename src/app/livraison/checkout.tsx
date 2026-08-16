import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Image, ScrollView, Text, TouchableOpacity, View } from "react-native";

import { useCartStore } from "../../store/cartStore";

const DELIVERY_FEE = 1500;

function formatPrice(price: number) {
  return `${price.toLocaleString("fr-FR")} FCFA`;
}

export default function CheckoutScreen() {
  const router = useRouter();
  const items = useCartStore((state) => state.items);

  const subtotal = items.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const itemCount = items.reduce((total, item) => total + item.quantity, 0);
  const deliveryFee = items.length > 0 ? DELIVERY_FEE : 0;
  const total = subtotal + deliveryFee;

  if (items.length === 0) {
    return (
      <View className="flex-1 items-center justify-center bg-[#071D33] px-8">
        <View className="h-24 w-24 items-center justify-center rounded-full bg-[#102A43]">
          <Ionicons name="cart-outline" size={42} color="#FFD21C" />
        </View>

        <Text className="mt-6 text-xl font-extrabold text-white">
          Panier vide
        </Text>

        <Text className="mt-2 text-center text-sm leading-5 text-[#8FA0B3]">
          Ajoutez des produits avant de valider votre commande.
        </Text>

        <TouchableOpacity
          onPress={() => router.push("/livraison")}
          className="mt-6 rounded-2xl bg-[#FFD21C] px-7 py-4"
        >
          <Text className="font-extrabold text-[#071D33]">
            Voir les produits
          </Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-[#071D33]">
      <View className="flex-row items-center justify-between px-5 pb-4 pt-16">
        <TouchableOpacity
          onPress={() => router.back()}
          className="h-11 w-11 items-center justify-center rounded-full bg-[#102A43]"
        >
          <Ionicons name="chevron-back" size={22} color="#FFFFFF" />
        </TouchableOpacity>

        <View className="items-center">
          <Text className="text-lg font-bold text-white">Validation</Text>
          <Text className="mt-0.5 text-[10px] text-[#8FA0B3]">
            {itemCount} article{itemCount > 1 ? "s" : ""}
          </Text>
        </View>

        <View className="h-11 w-11" />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 280 }}
      >
        <View className="mt-3 flex-row items-center justify-between rounded-2xl bg-[#102A43] p-3">
          <Step label="Panier" done />
          <Step label="Adresse" done />
          <Step label="Paiement" active />
        </View>

        <View className="mt-6">
          <Text className="text-[23px] font-extrabold text-white">
            Vérifiez votre commande
          </Text>

          <Text className="mt-2 text-sm leading-5 text-[#8FA0B3]">
            Contrôlez les articles, l’adresse et les frais avant de passer au
            paiement.
          </Text>
        </View>

        <View className="mt-6 rounded-[24px] bg-[#102A43] p-4">
          <View className="flex-row items-center justify-between">
            <View className="flex-row items-center">
              <View className="h-10 w-10 items-center justify-center rounded-xl bg-[#FFD21C]">
                <Ionicons name="location-outline" size={20} color="#071D33" />
              </View>

              <View className="ml-3">
                <Text className="text-sm font-bold text-white">
                  Adresse de livraison
                </Text>
                <Text className="mt-1 text-[11px] text-[#8FA0B3]">
                  Adresse renseignée à l’étape précédente
                </Text>
              </View>
            </View>

            <TouchableOpacity onPress={() => router.push("/livraison/address")}>
              <Text className="text-xs font-bold text-[#FFD21C]">Modifier</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View className="mt-6">
          <Text className="mb-4 text-lg font-bold text-white">
            Articles commandés
          </Text>

          {items.map((item) => (
            <View
              key={item.id}
              className="mb-3 flex-row rounded-[22px] bg-[#102A43] p-3"
            >
              <Image
                source={{ uri: item.image }}
                className="h-[72px] w-[72px] rounded-2xl"
                resizeMode="cover"
              />

              <View className="ml-3 flex-1 justify-center">
                <Text
                  numberOfLines={1}
                  className="text-[14px] font-bold text-white"
                >
                  {item.name}
                </Text>

                <Text className="mt-1 text-[11px] text-[#8FA0B3]">
                  {item.category}
                </Text>

                <View className="mt-2 flex-row items-center justify-between">
                  <Text className="text-[12px] font-bold text-[#FFD21C]">
                    {formatPrice(item.price)}
                  </Text>

                  <Text className="text-[12px] font-bold text-white">
                    x{item.quantity}
                  </Text>
                </View>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>

      <View className="absolute bottom-0 left-0 right-0 rounded-t-[30px] border-t border-[#18344F] bg-[#0B243D] px-5 pb-8 pt-5">
        <SummaryRow label="Sous-total" value={formatPrice(subtotal)} />
        <SummaryRow label="Livraison" value={formatPrice(deliveryFee)} />

        <View className="my-4 h-[1px] bg-[#24415B]" />

        <View className="flex-row items-center justify-between">
          <Text className="text-base font-bold text-white">Total</Text>
          <Text className="text-xl font-extrabold text-[#FFD21C]">
            {formatPrice(total)}
          </Text>
        </View>

        <TouchableOpacity
          onPress={() => router.push("/livraison/payement")}
          className="mt-5 flex-row items-center justify-center rounded-2xl bg-[#FFD21C] py-4"
        >
          <Text className="font-extrabold text-[#071D33]">
            Passer au paiement
          </Text>

          <Ionicons
            name="card-outline"
            size={18}
            color="#071D33"
            style={{ marginLeft: 8 }}
          />
        </TouchableOpacity>
      </View>
    </View>
  );
}

function Step({
  label,
  active = false,
  done = false,
}: {
  label: string;
  active?: boolean;
  done?: boolean;
}) {
  return (
    <View className="flex-1 items-center">
      <View
        className={`h-9 w-9 items-center justify-center rounded-full ${
          active || done ? "bg-[#FFD21C]" : "bg-[#071D33]"
        }`}
      >
        <Ionicons
          name={done ? "checkmark" : active ? "card-outline" : "ellipse-outline"}
          size={16}
          color={active || done ? "#071D33" : "#8FA0B3"}
        />
      </View>

      <Text
        className={`mt-2 text-[10px] font-bold ${
          active ? "text-[#FFD21C]" : "text-[#8FA0B3]"
        }`}
      >
        {label}
      </Text>
    </View>
  );
}

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <View className="mb-2 flex-row items-center justify-between">
      <Text className="text-sm text-[#8FA0B3]">{label}</Text>
      <Text className="text-sm font-bold text-white">{value}</Text>
    </View>
  );
}