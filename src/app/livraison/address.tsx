import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useMemo, useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  type KeyboardTypeOptions,
} from "react-native";

import { useCartStore } from "../../store/cartStore";

const DELIVERY_FEE = 1500;

type AddressForm = {
  fullName: string;
  phone: string;
  district: string;
  street: string;
  note: string;
};

function formatPrice(price: number) {
  return `${price.toLocaleString("fr-FR")} FCFA`;
}

export default function AddressScreen() {
  const router = useRouter();
  const items = useCartStore((state) => state.items);

  const [form, setForm] = useState<AddressForm>({
    fullName: "",
    phone: "",
    district: "",
    street: "",
    note: "",
  });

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

  const isFormValid =
    form.fullName.trim().length >= 2 &&
    form.phone.trim().length >= 6 &&
    form.district.trim().length >= 2 &&
    form.street.trim().length >= 3 &&
    items.length > 0;

  function updateField(key: keyof AddressForm, value: string) {
    setForm((current) => ({
      ...current,
      [key]: value,
    }));
  }

  function handleContinue() {
    if (!isFormValid) return;
    router.push("/livraison/checkout");
  }

  return (
    <KeyboardAvoidingView
      behavior={Platform.select({ ios: "padding", android: undefined })}
      className="flex-1 bg-[#071D33]"
    >
      <View className="flex-row items-center justify-between px-5 pb-4 pt-16">
        <TouchableOpacity
          onPress={() => router.back()}
          className="h-11 w-11 items-center justify-center rounded-full bg-[#102A43]"
        >
          <Ionicons name="chevron-back" size={22} color="#FFFFFF" />
        </TouchableOpacity>

        <View className="items-center">
          <Text className="text-lg font-bold text-white">Adresse</Text>
          <Text className="mt-0.5 text-[10px] text-[#8FA0B3]">
            {itemCount} article{itemCount > 1 ? "s" : ""}
          </Text>
        </View>

        <View className="h-11 w-11" />
      </View>

      {items.length === 0 ? (
        <EmptyAddressCart onPress={() => router.push("/livraison")} />
      ) : (
        <>
          <ScrollView
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 270 }}
          >
            <View className="mt-3 flex-row items-center justify-between rounded-2xl bg-[#102A43] p-3">
              <Step label="Panier" active={false} done />
              <Step label="Adresse" active />
              <Step label="Paiement" active={false} />
            </View>

            <View className="mt-6">
              <Text className="text-[23px] font-extrabold text-white">
                Où devons-nous livrer ?
              </Text>

              <Text className="mt-2 text-sm leading-5 text-[#8FA0B3]">
                Ajoutez vos informations pour permettre au livreur de vous
                retrouver facilement.
              </Text>
            </View>

            <View className="mt-6">
              <Field
                label="Nom complet"
                icon="person-outline"
                value={form.fullName}
                onChangeText={(value) => updateField("fullName", value)}
                placeholder="Ex: Steve Bayonne "
              />

              <Field
                label="Téléphone"
                icon="call-outline"
                value={form.phone}
                onChangeText={(value) => updateField("phone", value)}
                placeholder="Ex: 06 933 90 97"
                keyboardType="phone-pad"
              />

              <Field
                label="Quartier"
                icon="location-outline"
                value={form.district}
                onChangeText={(value) => updateField("district", value)}
                placeholder="Ex: Bacongo, Poto-Poto, Moungali"
              />

              <Field
                label="Rue / Repère"
                icon="navigate-outline"
                value={form.street}
                onChangeText={(value) => updateField("street", value)}
                placeholder="Rue, avenue, arrêt, bâtiment..."
              />

              <Field
                label="Instruction livreur"
                icon="chatbubble-ellipses-outline"
                value={form.note}
                onChangeText={(value) => updateField("note", value)}
                placeholder="Ex: appeler en arrivant"
                multiline
              />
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
              disabled={!isFormValid}
              onPress={handleContinue}
              className={`mt-5 flex-row items-center justify-center rounded-2xl py-4 ${
                isFormValid ? "bg-[#FFD21C]" : "bg-[#344A60]"
              }`}
            >
              <Text
                className={`font-extrabold ${
                  isFormValid ? "text-[#071D33]" : "text-[#8FA0B3]"
                }`}
              >
                Continuer vers le paiement
              </Text>

              <Ionicons
                name="arrow-forward"
                size={18}
                color={isFormValid ? "#071D33" : "#8FA0B3"}
                style={{ marginLeft: 8 }}
              />
            </TouchableOpacity>
          </View>
        </>
      )}
    </KeyboardAvoidingView>
  );
}

function Field({
  label,
  icon,
  value,
  onChangeText,
  placeholder,
  keyboardType = "default",
  multiline = false,
}: {
  label: string;
  icon: React.ComponentProps<typeof Ionicons>["name"];
  value: string;
  onChangeText: (value: string) => void;
  placeholder: string;
  keyboardType?: KeyboardTypeOptions;
  multiline?: boolean;
}) {
  return (
    <View className="mb-4">
      <Text className="mb-2 text-xs font-bold text-[#A7B5C5]">{label}</Text>

      <View
        className={`flex-row rounded-2xl bg-[#102A43] px-4 ${
          multiline ? "min-h-[105px] items-start py-4" : "items-center"
        }`}
      >
        <Ionicons
          name={icon}
          size={20}
          color="#FFD21C"
          style={{ marginTop: multiline ? 2 : 0 }}
        />

        <TextInput
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor="#6F8195"
          keyboardType={keyboardType}
          multiline={multiline}
          textAlignVertical={multiline ? "top" : "center"}
          className={`ml-3 flex-1 text-[15px] text-white ${
            multiline ? "min-h-[72px]" : "py-4"
          }`}
        />
      </View>
    </View>
  );
}

function Step({
  label,
  active,
  done = false,
}: {
  label: string;
  active: boolean;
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
          name={done ? "checkmark" : active ? "location-outline" : "card-outline"}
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

function EmptyAddressCart({ onPress }: { onPress: () => void }) {
  return (
    <View className="flex-1 items-center justify-center px-8">
      <View className="h-24 w-24 items-center justify-center rounded-full bg-[#102A43]">
        <Ionicons name="cart-outline" size={42} color="#FFD21C" />
      </View>

      <Text className="mt-6 text-xl font-extrabold text-white">
        Panier vide
      </Text>

      <Text className="mt-2 text-center text-sm leading-5 text-[#8FA0B3]">
        Ajoutez un produit avant de renseigner une adresse de livraison.
      </Text>

      <TouchableOpacity
        onPress={onPress}
        className="mt-6 rounded-2xl bg-[#FFD21C] px-7 py-4"
      >
        <Text className="font-extrabold text-[#071D33]">
          Retour aux produits
        </Text>
      </TouchableOpacity>
    </View>
  );
}