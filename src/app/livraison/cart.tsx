import {
  Image,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useCartStore } from '../../store/cartStore';

const DELIVERY_FEE = 1500;

function formatPrice(price: number) {
  return `${price.toLocaleString("fr-FR")} FCFA`;
}

export default function CartScreen() {
  const router = useRouter();

  const items = useCartStore((state) => state.items);
  const increaseQuantity = useCartStore(
    (state) => state.increaseQuantity
  );
  const decreaseQuantity = useCartStore(
    (state) => state.decreaseQuantity
  );
  const removeFromCart = useCartStore(
    (state) => state.removeFromCart
  );

  const subtotal = items.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const deliveryFee = items.length > 0 ? DELIVERY_FEE : 0;

  const total = subtotal + deliveryFee;

  return (
    <View className="flex-1 bg-[#071D33]">
      {/* ================= HEADER ================= */}
      <View className="flex-row items-center justify-between px-5 pb-4 pt-16">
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
            Mon panier
          </Text>

          <Text className="mt-0.5 text-[10px] text-[#8FA0B3]">
            {items.length} article{items.length > 1 ? "s" : ""}
          </Text>
        </View>

        <View className="h-11 w-11" />
      </View>

      {/* ================= PANIER VIDE ================= */}
      {items.length === 0 ? (
        <EmptyCart onPress={() => router.push("/livraison")} />
      ) : (
        <>
          {/* ================= LISTE ================= */}
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{
              paddingHorizontal: 20,
              paddingBottom: 300,
            }}
          >
            <View className="mt-5">
              {items.map((item) => (
                <View
                  key={item.id}
                  className="mb-4 rounded-[22px] bg-[#102A43] p-3"
                >
                  {/* PRODUIT */}
                  <View className="flex-row">
                    {/* IMAGE */}
                    <Image
                      source={{ uri: item.image }}
                      className="h-[95px] w-[95px] rounded-2xl"
                      resizeMode="cover"
                    />

                    {/* INFORMATIONS */}
                    <View className="ml-3 flex-1">
                      <View className="flex-row">
                        <View className="flex-1 pr-2">
                          <Text
                            numberOfLines={2}
                            className="text-[14px] font-bold text-white"
                          >
                            {item.name}
                          </Text>

                          <Text className="mt-1 text-[11px] text-[#8FA0B3]">
                            {item.category}
                          </Text>
                        </View>

                        {/* SUPPRIMER */}
                        <TouchableOpacity
                          onPress={() => removeFromCart(item.id)}
                          className="h-8 w-8 items-center justify-center rounded-full bg-[#071D33]"
                        >
                          <Ionicons
                            name="trash-outline"
                            size={15}
                            color="#FF6B6B"
                          />
                        </TouchableOpacity>
                      </View>

                      {/* PRIX + QUANTITÉ */}
                      <View className="mt-4 flex-row items-center justify-between">
                        <Text className="text-[13px] font-extrabold text-[#FFD21C]">
                          {formatPrice(item.price)}
                        </Text>

                        <View className="flex-row items-center rounded-xl bg-[#071D33] p-1">
                          {/* - */}
                          <TouchableOpacity
                            onPress={() =>
                              decreaseQuantity(item.id)
                            }
                            className="h-7 w-7 items-center justify-center rounded-lg"
                          >
                            <Ionicons
                              name="remove"
                              size={15}
                              color="#FFFFFF"
                            />
                          </TouchableOpacity>

                          {/* QUANTITÉ */}
                          <Text className="w-7 text-center text-xs font-bold text-white">
                            {item.quantity}
                          </Text>

                          {/* + */}
                          <TouchableOpacity
                            onPress={() =>
                              increaseQuantity(item.id)
                            }
                            className="h-7 w-7 items-center justify-center rounded-lg bg-[#FFD21C]"
                          >
                            <Ionicons
                              name="add"
                              size={15}
                              color="#071D33"
                            />
                          </TouchableOpacity>
                        </View>
                      </View>
                    </View>
                  </View>

                  {/* TOTAL ARTICLE */}
                  <View className="mt-3 border-t border-[#18344F] pt-3">
                    <View className="flex-row items-center justify-between">
                      <Text className="text-[11px] text-[#8FA0B3]">
                        Total article
                      </Text>

                      <Text className="text-[12px] font-bold text-white">
                        {formatPrice(
                          item.price * item.quantity
                        )}
                      </Text>
                    </View>
                  </View>
                </View>
              ))}
            </View>
          </ScrollView>

          {/* ================= RESUME ================= */}
          <View className="absolute bottom-0 left-0 right-0 rounded-t-[30px] border-t border-[#18344F] bg-[#0B243D] px-5 pb-8 pt-5">
            <Text className="mb-4 text-lg font-bold text-white">
              Résumé de la commande
            </Text>

            <SummaryRow
              label="Sous-total"
              value={formatPrice(subtotal)}
            />

            <SummaryRow
              label="Livraison"
              value={formatPrice(deliveryFee)}
            />

            <View className="my-4 h-[1px] bg-[#24415B]" />

            <View className="flex-row items-center justify-between">
              <Text className="text-base font-bold text-white">
                Total
              </Text>

              <Text className="text-xl font-extrabold text-[#FFD21C]">
                {formatPrice(total)}
              </Text>
            </View>

            {/* CONTINUER */}
            <TouchableOpacity
              onPress={() =>
                router.push("/livraison/address")
              }
              className="mt-5 flex-row items-center justify-center rounded-2xl bg-[#FFD21C] py-4"
            >
              <Text className="font-extrabold text-[#071D33]">
                Continuer la commande
              </Text>

              <Ionicons
                name="arrow-forward"
                size={18}
                color="#071D33"
                style={{ marginLeft: 8 }}
              />
            </TouchableOpacity>
          </View>
        </>
      )}
    </View>
  );
}

/* ================= SUMMARY ROW ================= */

function SummaryRow({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <View className="mb-2 flex-row items-center justify-between">
      <Text className="text-sm text-[#8FA0B3]">
        {label}
      </Text>

      <Text className="text-sm font-bold text-white">
        {value}
      </Text>
    </View>
  );
}

/* ================= EMPTY CART ================= */

function EmptyCart({
  onPress,
}: {
  onPress: () => void;
}) {
  return (
    <View className="flex-1 items-center justify-center px-8">
      <View className="h-24 w-24 items-center justify-center rounded-full bg-[#102A43]">
        <Ionicons
          name="cart-outline"
          size={42}
          color="#FFD21C"
        />
      </View>

      <Text className="mt-6 text-xl font-extrabold text-white">
        Votre panier est vide
      </Text>

      <Text className="mt-2 text-center text-sm leading-5 text-[#8FA0B3]">
        Découvrez nos produits et ajoutez vos articles
        préférés à votre panier.
      </Text>

      <TouchableOpacity
        onPress={onPress}
        className="mt-6 rounded-2xl bg-[#FFD21C] px-7 py-4"
      >
        <Text className="font-extrabold text-[#071D33]">
          Découvrir les produits
        </Text>
      </TouchableOpacity>
    </View>
  );
}