import { useLocalSearchParams, useRouter } from "expo-router";
import {
  Image,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import { useCartStore } from "../../store/cartStore";
import{products} from "./products"

function formatPrice(price: number) {
  return `${price.toLocaleString("fr-FR")} FCFA`;
}

export default function ProductDetailsScreen() {
  const router = useRouter();

  const { id } = useLocalSearchParams();

  const addToCart = useCartStore(
    (state) => state.addToCart
  );

  const [quantity, setQuantity] = useState(1);
  const [isFavorite, setIsFavorite] = useState(false);

  const product = products.find(
    (item) => item.id === id
  );

  // Produit introuvable
  if (!product) {
    return (
      <View className="flex-1 items-center justify-center bg-[#071D33] px-5">
        <Ionicons
          name="alert-circle-outline"
          size={50}
          color="#FFD21C"
        />

        <Text className="mt-4 text-xl font-bold text-white">
          Produit introuvable
        </Text>

        <TouchableOpacity
          onPress={() => router.back()}
          className="mt-6 rounded-2xl bg-[#FFD21C] px-6 py-4"
        >
          <Text className="font-bold text-[#071D33]">
            Retour
          </Text>
        </TouchableOpacity>
      </View>
    );
  }

  const total = product.price * quantity;

  const handleAddToCart = () => {
    addToCart(
      {
        id: product.id,
        name: product.name,
        category: product.category,
        price: product.price,
        image: product.image,
      },
      quantity
    );

    router.push("/livraison/cart");
  };

  return (
    <View className="flex-1 bg-[#071D33]">
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingBottom: 160,
        }}
      >
        {/* ================= IMAGE ================= */}

        <View className="relative h-[350px]">
          <Image
            source={{ uri: product.image }}
            className="h-full w-full"
            resizeMode="cover"
          />

          {/* Overlay */}
          <View className="absolute inset-0 bg-black/20" />

          {/* HEADER IMAGE */}

          <View className="absolute left-0 right-0 top-0 flex-row items-center justify-between px-5 pt-16">
            <TouchableOpacity
              onPress={() => router.back()}
              className="h-11 w-11 items-center justify-center rounded-full bg-[#071D33]/80"
            >
              <Ionicons
                name="chevron-back"
                size={22}
                color="#FFFFFF"
              />
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() =>
                setIsFavorite(!isFavorite)
              }
              className="h-11 w-11 items-center justify-center rounded-full bg-[#071D33]/80"
            >
              <Ionicons
                name={
                  isFavorite
                    ? "heart"
                    : "heart-outline"
                }
                size={21}
                color={
                  isFavorite
                    ? "#FFD21C"
                    : "#FFFFFF"
                }
              />
            </TouchableOpacity>
          </View>

          {/* CATEGORY */}

          <View className="absolute bottom-5 left-5 rounded-full bg-[#FFD21C] px-4 py-2">
            <Text className="text-xs font-extrabold text-[#071D33]">
              {product.category}
            </Text>
          </View>
        </View>

        {/* ================= CONTENT ================= */}

        <View className="rounded-t-[30px] bg-[#071D33] px-5 pt-6">
          {/* TITLE */}

          <Text className="text-[25px] font-extrabold leading-8 text-white">
            {product.name}
          </Text>

          {/* RATING */}

          <View className="mt-3 flex-row items-center">
            <View className="flex-row items-center rounded-full bg-[#102A43] px-3 py-2">
              <Ionicons
                name="star"
                size={15}
                color="#FFD21C"
              />

              <Text className="ml-1 text-xs font-bold text-white">
                {product.rating}
              </Text>
            </View>

            <Text className="ml-3 text-xs text-[#8FA0B3]">
              {product.reviews} avis
            </Text>

            <View className="mx-3 h-1 w-1 rounded-full bg-[#506176]" />

            <View className="flex-row items-center">
              <Ionicons
                name="checkmark-circle"
                size={15}
                color="#FFD21C"
              />

              <Text className="ml-1 text-xs text-[#8FA0B3]">
                Vérifié
              </Text>
            </View>
          </View>

          {/* PRICE */}

          <View className="mt-6">
            <Text className="text-[26px] font-extrabold text-[#FFD21C]">
              {formatPrice(product.price)}
            </Text>

            <Text className="mt-1 text-xs text-[#8FA0B3]">
              Prix unitaire
            </Text>
          </View>

          {/* DESCRIPTION */}

          <View className="mt-7">
            <Text className="text-lg font-bold text-white">
              Description
            </Text>

            <Text className="mt-2 text-[14px] leading-6 text-[#9DAABB]">
              {product.description}
            </Text>
          </View>

          {/* DELIVERY */}

          <View className="mt-6 rounded-2xl bg-[#102A43] p-4">
            <View className="flex-row items-center">
              <View className="h-10 w-10 items-center justify-center rounded-xl bg-[#FFD21C]">
                <Ionicons
                  name="bicycle-outline"
                  size={21}
                  color="#071D33"
                />
              </View>

              <View className="ml-3 flex-1">
                <Text className="text-sm font-bold text-white">
                  Livraison à domicile
                </Text>

                <Text className="mt-1 text-[11px] text-[#8FA0B3]">
                  Livraison rapide dans votre zone
                </Text>
              </View>

              <Ionicons
                name="chevron-forward"
                size={18}
                color="#8FA0B3"
              />
            </View>
          </View>

          {/* QUANTITY */}

          <View className="mt-7 flex-row items-center justify-between">
            <View>
              <Text className="text-lg font-bold text-white">
                Quantité
              </Text>

              <Text className="mt-1 text-xs text-[#8FA0B3]">
                Choisissez le nombre d'articles
              </Text>
            </View>

            <View className="flex-row items-center rounded-2xl bg-[#102A43] p-1">
              {/* MINUS */}

              <TouchableOpacity
                onPress={() =>
                  setQuantity((current) =>
                    Math.max(1, current - 1)
                  )
                }
                className="h-10 w-10 items-center justify-center rounded-xl"
              >
                <Ionicons
                  name="remove"
                  size={18}
                  color="#FFFFFF"
                />
              </TouchableOpacity>

              {/* NUMBER */}

              <View className="w-10 items-center">
                <Text className="text-base font-extrabold text-white">
                  {quantity}
                </Text>
              </View>

              {/* PLUS */}

              <TouchableOpacity
                onPress={() =>
                  setQuantity((current) =>
                    current + 1
                  )
                }
                className="h-10 w-10 items-center justify-center rounded-xl bg-[#FFD21C]"
              >
                <Ionicons
                  name="add"
                  size={18}
                  color="#071D33"
                />
              </TouchableOpacity>
            </View>
          </View>

          {/* TOTAL */}

          <View className="mt-7 flex-row items-center justify-between rounded-2xl border border-[#18344F] bg-[#0B243D] p-4">
            <Text className="text-sm text-[#8FA0B3]">
              Total
            </Text>

            <Text className="text-xl font-extrabold text-white">
              {formatPrice(total)}
            </Text>
          </View>
        </View>
      </ScrollView>

      {/* ================= BOTTOM ACTION ================= */}

      <View className="absolute bottom-0 left-0 right-0 border-t border-[#18344F] bg-[#0B243D] px-5 pb-8 pt-4">
        <TouchableOpacity
          onPress={handleAddToCart}
          className="flex-row items-center justify-center rounded-2xl bg-[#FFD21C] py-4"
        >
          <Ionicons
            name="cart-outline"
            size={20}
            color="#071D33"
          />

          <Text className="ml-2 text-[15px] font-extrabold text-[#071D33]">
            Ajouter au panier
          </Text>

          <Text className="ml-2 text-[15px] font-extrabold text-[#071D33]">
            • {formatPrice(total)}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}