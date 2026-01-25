import { View, Text, ScrollView, StyleSheet, Image } from "react-native";
import { styles } from "@/styles/order";
import { useState } from "react";
import { router } from "expo-router";
import { Pressable } from "react-native";


export default function OrderScreen() {

    const [quantity, setQuantity] = useState(1);
    const [paymentMethod, setPaymentMethod] = useState("Cash");

  return (
    <ScrollView style={styles.container}>

      {/* Header */}
      <View style={styles.header}>
         <Pressable style={styles.iconCircle} onPress={() => router.back()}>
              <Text style={styles.iconText}>‹</Text>
            </Pressable>
        <Text style={styles.headerTitle}>Order</Text>
      </View>

      {/* Deliver / Pickup Toggle */}
      <View style={styles.toggle}>
        <View style={styles.toggleActive}>
          <Text style={styles.toggleActiveText}>Deliver</Text>
        </View>
        <View style={styles.toggleInactive}>
          <Text style={styles.toggleInactiveText}>Pick Up</Text>
        </View>
      </View>

      {/* Delivery Address */}
<View style={styles.card}>
  <Text style={styles.sectionTitle}>Delivery Address</Text>

  <Text style={styles.addressTitle}>Jl. Kpg Sutoyo</Text>
  <Text style={styles.addressText}>
    Kpg Sutoyo No. 620, Bilzen, Tanjungbalai
  </Text>

  {/* Actions */}
  <View style={styles.addressActions}>
    <Pressable style={styles.addressAction}>
      <Text style={styles.addressActionText}>✎ Edit Address</Text>
    </Pressable>

    <Pressable style={styles.addressAction}>
      <Text style={styles.addressActionText}>📝 Add Notes</Text>
    </Pressable>
  </View>
</View>


     {/* Ordered Item */}
<View style={[styles.card, styles.itemRow]}>
  <View style={styles.itemLeft}>
    {/* Product Image */}
    <Image
      source={require("@/assets/images/product-1.png")}
      style={styles.itemImage}
    />

    {/* Product Info */}
    <View>
      <Text style={styles.itemTitle}>Caffe Mocha</Text>
      <Text style={styles.itemSubtitle}>Deep Foam</Text>
    </View>
  </View>

  {/* Quantity */}
  <View style={styles.quantityRow}>
    <Pressable
      onPress={() => setQuantity(q => Math.max(1, q - 1))}
      style={styles.quantityButton}
    >
      <Text style={styles.quantityButtonText}>−</Text>
    </Pressable>

    <Text style={styles.quantityText}>{quantity}</Text>

    <Pressable
      onPress={() => setQuantity(q => q + 1)}
      style={styles.quantityButton}
    >
      <Text style={styles.quantityButtonText}>+</Text>
    </Pressable>
  </View>
</View>


      {/* Discount */}
      <View style={styles.discount}>
         <Image source={require("@/assets/icon/Icon (3).png")} />
        <Text>1 Discount is Applies</Text>
         <Image source={require("@/assets/icon/Icon (4).png")} />
      </View>

      {/* Payment Summary */}
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Payment Summary</Text>

        <View style={styles.row}>
          <Text>Price</Text>
          <Text>$4.53</Text>
        </View>

        <View style={styles.row}>
          <Text>Delivery Fee</Text>
          <Text>$1.0</Text>
        </View>
      </View>


        {/* Payment Method */}
<View style={styles.paymentMethod}>
  <View>
    <Text style={styles.paymentLabel}>Cash / Wallet</Text>
    <Text style={styles.paymentValue}>
       $5.53
    </Text>
  </View>

  <Text style={styles.chevron}>›</Text>
</View>

      {/* Order Button */}
      <View style={styles.orderButton}>
        <Text style={styles.orderButtonText}
        onPress={() => router.push("/delivery")}>Order</Text>
      </View>

    </ScrollView>
  );
}
