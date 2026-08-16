import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import type { ComponentProps } from "react";
import { useMemo, useState } from "react";
import { ScrollView, Text, TextInput, TouchableOpacity, View } from "react-native";

import { useCartStore } from "../../store/cartStore";

const DELIVERY_FEE = 1500;

type IconName = ComponentProps<typeof Ionicons>["name"];
type PaymentMethod = "cash" | "mobile" | "card";

const paymentMethods: {
  id: PaymentMethod;
  title: string;
  subtitle: string;
  icon: IconName;
}[] = [
  {
    id: "cash",
    title: "Paiement à la livraison",
    subtitle: "Payez en espèces quand le livreur arrive",
    icon: "cash-outline",
  },
  {
    id: "mobile",
    title: "Mobile Money",
    subtitle: "MTN Money ou Airtel Money",
    icon: "phone-portrait-outline",
  },
  {
    id: "card",
    title: "Carte bancaire",
    subtitle: "Visa, Mastercard ou carte locale",
    icon: "card-outline",
  },
];

function formatPrice(price: number) {
  return `${price.toLocaleString("fr-FR")} FCFA`;
}

export default function PayementScreen() {
  const router = useRouter();
  const items = useCartStore((state) => state.items);

  const [method, setMethod] = useState<PaymentMethod>("cash");
  const [phone, setPhone] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");

  const subtotal = useMemo(
    () => items.reduce((total, item) => total + item.price * item.quantity, 0),
    [items]
  );

  const itemCount = useMemo(
    () => items.reduce((total, item) => total + item.quantity, 0),
    [items]
  );

  const deliveryFee = items.length > 0 ? DELIVERY_FEE : 0;
  const total = subtotal + deliveryFee;

  const cleanPhone = phone.replace(/\D/g, "");
  const cleanCard = cardNumber.replace(/\D/g, "");

  const isPaymentValid =
    method === "cash" ||
    (method === "mobile" && cleanPhone.length >= 8) ||
    (method === "card" &&
      cleanCard.length >= 12 &&
      expiry.trim().length >= 4 &&
      cvv.trim().length >= 3);

  const canConfirm = items.length > 0 && isPaymentValid;

  function handleConfirm() {
    if (!canConfirm) return;
    router.replace("/livraison/success");
  }

  if (items.length === 0) {
    return (
      <View className="flex-1 items-center justify-center bg-[#071D33] px-8">
        <Ionicons name="cart-outline" size={54} color="#FFD21C" />

        <Text className="mt-5 text-xl font-extrabold text-white">
          Panier vide
        </Text>

        <Text className="mt-2 text-center text-sm leading-5 text-[#8FA0B3]">
          Ajoutez des produits avant de passer au paiement.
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
          <Text className="text-lg font-bold text-white">Paiement</Text>
          <Text className="mt-0.5 text-[10px] text-[#8FA0B3]">
            {itemCount} article{itemCount > 1 ? "s" : ""}
          </Text>
        </View>

        <View className="h-11 w-11" />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 280 }}
      >
        <View className="mt-3 flex-row items-center justify-between rounded-2xl bg-[#102A43] p-3">
          <Step label="Panier" done />
          <Step label="Adresse" done />
          <Step label="Paiement" active />
        </View>

        <View className="mt-6">
          <Text className="text-[23px] font-extrabold text-white">
            Choisissez un mode de paiement
          </Text>

          <Text className="mt-2 text-sm leading-5 text-[#8FA0B3]">
            Sélectionnez la méthode qui vous convient pour finaliser la commande.
          </Text>
        </View>

        <View className="mt-6">
          {paymentMethods.map((option) => {
            const selected = option.id === method;

            return (
              <TouchableOpacity
                key={option.id}
                activeOpacity={0.9}
                onPress={() => setMethod(option.id)}
                className={`mb-3 flex-row items-center rounded-[22px] border p-4 ${
                  selected
                    ? "border-[#FFD21C] bg-[#102A43]"
                    : "border-[#18344F] bg-[#0B243D]"
                }`}
              >
                <View
                  className={`h-11 w-11 items-center justify-center rounded-xl ${
                    selected ? "bg-[#FFD21C]" : "bg-[#102A43]"
                  }`}
                >
                  <Ionicons
                    name={option.icon}
                    size={21}
                    color={selected ? "#071D33" : "#FFD21C"}
                  />
                </View>

                <View className="ml-3 flex-1">
                  <Text className="text-[14px] font-bold text-white">
                    {option.title}
                  </Text>
                  <Text className="mt-1 text-[11px] text-[#8FA0B3]">
                    {option.subtitle}
                  </Text>
                </View>

                <Ionicons
                  name={selected ? "radio-button-on" : "radio-button-off"}
                  size={21}
                  color={selected ? "#FFD21C" : "#6F8195"}
                />
              </TouchableOpacity>
            );
          })}
        </View>

        {method === "mobile" && (
          <View className="mt-3 rounded-[22px] bg-[#102A43] p-4">
            <Text className="mb-2 text-xs font-bold text-[#A7B5C5]">
              Numéro Mobile Money
            </Text>

            <TextInput
              value={phone}
              onChangeText={setPhone}
              keyboardType="phone-pad"
              placeholder="Ex: 06 933 90 97"
              placeholderTextColor="#6F8195"
              className="rounded-2xl bg-[#071D33] px-4 py-4 text-[15px] text-white"
            />
          </View>
        )}

        {method === "card" && (
          <View className="mt-3 rounded-[22px] bg-[#102A43] p-4">
            <Text className="mb-2 text-xs font-bold text-[#A7B5C5]">
              Numéro de carte
            </Text>

            <TextInput
              value={cardNumber}
              onChangeText={setCardNumber}
              keyboardType="number-pad"
              placeholder="1234 5678 9012 3456"
              placeholderTextColor="#6F8195"
              className="rounded-2xl bg-[#071D33] px-4 py-4 text-[15px] text-white"
            />

            <View className="mt-3 flex-row gap-3">
              <TextInput
                value={expiry}
                onChangeText={setExpiry}
                placeholder="MM/AA"
                placeholderTextColor="#6F8195"
                className="flex-1 rounded-2xl bg-[#071D33] px-4 py-4 text-[15px] text-white"
              />

              <TextInput
                value={cvv}
                onChangeText={setCvv}
                keyboardType="number-pad"
                placeholder="CVV"
                placeholderTextColor="#6F8195"
                secureTextEntry
                className="w-[105px] rounded-2xl bg-[#071D33] px-4 py-4 text-[15px] text-white"
              />
            </View>
          </View>
        )}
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
          disabled={!canConfirm}
          onPress={handleConfirm}
          className={`mt-5 flex-row items-center justify-center rounded-2xl py-4 ${
            canConfirm ? "bg-[#FFD21C]" : "bg-[#344A60]"
          }`}
        >
          <Text
            className={`font-extrabold ${
              canConfirm ? "text-[#071D33]" : "text-[#8FA0B3]"
            }`}
          >
            Confirmer la commande
          </Text>

          <Ionicons
            name="checkmark-circle-outline"
            size={18}
            color={canConfirm ? "#071D33" : "#8FA0B3"}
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