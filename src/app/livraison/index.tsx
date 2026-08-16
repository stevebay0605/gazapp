import { useMemo, useState } from "react";
import {
  Image,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useCartStore } from "../../store/cartStore";
import { formatPrice, products } from "./products";

const filters = [
  "Tous",
  "Gaz",
  "Charbon",
  "Bois",
  "Nourriture",
  "Carburant",
];



export default function LivraisonScreen() {
  const router = useRouter();
  const addToCart = useCartStore((state) => state.addToCart);
  const itemCount = useCartStore((state) =>
    state.items.reduce((total, item) => total + item.quantity, 0)
  );

  const [activeFilter, setActiveFilter] = useState("Tous");
  const [search, setSearch] = useState("");

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory =
        activeFilter === "Tous" ||
        product.category === activeFilter;

      const matchesSearch =
        product.name
          .toLowerCase()
          .includes(search.toLowerCase()) ||
        product.category
          .toLowerCase()
          .includes(search.toLowerCase());

      return matchesCategory && matchesSearch;
    });
  }, [activeFilter, search]);

  return (
    <View className="flex-1 bg-[#071D33]">
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingBottom: 100,
        }}
      >
        {/* HEADER */}
        <View className="flex-row items-center justify-between px-5 pt-16">
          <TouchableOpacity
            onPress={() => router.back()}
            className="h-11 w-11 items-center justify-center rounded-full bg-[#102A43]"
          >
            <Ionicons
              name="chevron-back"
              size={22}
              color="#FFFFFF"
            />
          </TouchableOpacity>

          <View className="items-center">
            <Text className="text-lg font-bold text-white">
              Livraison
            </Text>

            <Text className="mt-0.5 text-[10px] text-[#8FA0B3]">
              Produits à domicile
            </Text>
          </View>

          <TouchableOpacity
            onPress={() => router.push("/livraison/cart" as any)}
            className="h-11 w-11 items-center justify-center rounded-full bg-[#102A43]"
          >
            <Ionicons
              name="cart-outline"
              size={20}
              color="#FFFFFF"
            />

            {itemCount > 0 && (
              <View className="absolute right-1 top-1 h-4 min-w-4 items-center justify-center rounded-full bg-[#FFD21C] px-1">
                <Text className="text-[9px] font-bold text-[#071D33]">
                  {itemCount > 99 ? "99+" : itemCount}
                </Text>
              </View>
            )}
          </TouchableOpacity>
        </View>

        {/* INTRO */}
        <View className="mx-5 mt-7">
          <Text className="text-center text-[27px] font-extrabold leading-8 text-white items-center">
            Tout ce dont vous
          </Text>

          <Text className="text-center text-[27px] font-extrabold leading-8 text-[#FFD21C]">
            avez besoin.
          </Text>

          <Text className="text-center mt-2 text-sm text-[#8FA0B3]">
            Commandez et faites-vous livrer rapidement.
          </Text>
        </View>

        {/* SEARCH */}
        <View className="mx-5 mt-6 flex-row items-center rounded-2xl bg-[#102A43] px-4">
          <Ionicons
            name="search-outline"
            size={21}
            color="#8FA0B3"
          />

          <TextInput
            value={search}
            onChangeText={setSearch}
            placeholder="Gaz, charbon, bois, repas..."
            placeholderTextColor="#8295AA"
            className="ml-3 flex-1 py-4 text-[15px] text-white"
          />

          {search.length > 0 && (
            <TouchableOpacity
              onPress={() => setSearch("")}
              className="mr-2"
            >
              <Ionicons
                name="close-circle"
                size={20}
                color="#8295AA"
              />
            </TouchableOpacity>
          )}

          <TouchableOpacity className="h-10 w-10 items-center justify-center rounded-xl bg-[#FFD21C]">
            <Ionicons
              name="options-outline"
              size={19}
              color="#071D33"
            />
          </TouchableOpacity>
        </View>

        {/* FILTERS */}
        <View className="mt-6">
          <Text className="mb-3 px-5 text-sm font-bold text-white">
            Catégories
          </Text>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{
              paddingHorizontal: 20,
              gap: 10,
            }}
          >
            {filters.map((filter) => {
              const active = filter === activeFilter;

              return (
                <TouchableOpacity
                  key={filter}
                  onPress={() => setActiveFilter(filter)}
                  className={`rounded-full px-4 py-2.5 ${
                    active
                      ? "bg-[#FFD21C]"
                      : "bg-[#102A43]"
                  }`}
                >
                  <Text
                    className={`text-xs font-bold ${
                      active
                        ? "text-[#071D33]"
                        : "text-[#8FA0B3]"
                    }`}
                  >
                    {filter}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>

        {/* RESULTAT */}
        <View className="mt-7 flex-row items-center justify-between px-5">
          <Text className="text-lg font-bold text-white">
            Produits populaires
          </Text>

          <Text className="text-xs text-[#8FA0B3]">
            {filteredProducts.length} produit
            {filteredProducts.length > 1 ? "s" : ""}
          </Text>
        </View>

        {/* PRODUCT GRID */}
        <View className="mt-4 flex-row flex-wrap justify-between px-5">
          {filteredProducts.map((product) => (
            <TouchableOpacity
              key={product.id}
              activeOpacity={0.9}
              onPress={() =>
                router.push(
                  `/livraison/${product.id}`)
              }
              className="mb-4 w-[47.5%] overflow-hidden rounded-[22px] bg-white"
            >
              {/* IMAGE */}
              <View className="relative h-[125px]">
                <Image
                  source={{
                    uri: product.image,
                  }}
                  className="h-full w-full"
                  resizeMode="cover"
                />

                {/* Overlay */}
                <View className="absolute inset-0 bg-black/10" />

                {/* Rating */}
                <View className="absolute right-2 top-2 flex-row items-center rounded-full bg-white/95 px-2 py-1">
                  <Ionicons
                    name="star"
                    size={11}
                    color="#FFD21C"
                  />

                  <Text className="ml-1 text-[10px] font-bold text-[#333]">
                    {product.rating}
                  </Text>
                </View>

                {/* Favorite */}
                <TouchableOpacity
                  onPress={(event) => {
                    event.stopPropagation();
                  }}
                  className="absolute left-2 top-2 h-8 w-8 items-center justify-center rounded-full bg-white/95"
                >
                  <Ionicons
                    name="heart-outline"
                    size={16}
                    color="#071D33"
                  />
                </TouchableOpacity>
              </View>

              {/* CONTENT */}
              <View className="p-3">
                <Text
                  numberOfLines={1}
                  className="text-[13px] font-bold text-[#111923]"
                >
                  {product.name}
                </Text>

                <Text className="mt-1 text-[11px] text-[#8B95A1]">
                  {product.category}
                </Text>

                <View className="mt-3 flex-row items-center justify-between">
                  <Text className="text-[12px] font-extrabold text-[#071D33]">
                    {formatPrice(product.price)}
                  </Text>

                  <TouchableOpacity
                    onPress={(event) => {
                      event.stopPropagation();
                      addToCart({
                        id: product.id,
                        name: product.name,
                        category: product.category,
                        price: product.price,
                        image: product.image,
                      });
                    }}
                    className="h-8 w-8 items-center justify-center rounded-full bg-[#FFD21C]"
                  >
                    <Ionicons
                      name="add"
                      size={17}
                      color="#071D33"
                    />
                  </TouchableOpacity>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* EMPTY STATE */}
        {filteredProducts.length === 0 && (
          <View className="mx-5 mt-10 items-center rounded-3xl bg-[#102A43] px-6 py-10">
            <View className="h-16 w-16 items-center justify-center rounded-full bg-[#071D33]">
              <Ionicons
                name="search-outline"
                size={28}
                color="#FFD21C"
              />
            </View>

            <Text className="mt-4 text-lg font-bold text-white">
              Aucun produit trouvé
            </Text>

            <Text className="mt-2 text-center text-xs leading-5 text-[#8FA0B3]">
              Essayez une autre recherche ou sélectionnez
              une autre catégorie.
            </Text>

            <TouchableOpacity
              onPress={() => {
                setSearch("");
                setActiveFilter("Tous");
              }}
              className="mt-5 rounded-xl bg-[#FFD21C] px-5 py-3"
            >
              <Text className="font-bold text-[#071D33]">
                Réinitialiser
              </Text>
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>
    </View>
  );
}
