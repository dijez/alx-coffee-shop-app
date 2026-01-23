import { View, Text, ScrollView, StyleSheet } from "react-native";
import { styles } from "@/styles/order";
import { useState } from "react";
import { router } from "expo-router";


export default function OrderScreen() {

    const [quantity, setQuantity] = useState(1);
    const [paymentMethod, setPaymentMethod] = useState("Cash");

  return (
    <ScrollView style={styles.container}>

      {/* Header */}
      <View style={styles.header}>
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
      </View>

      {/* Ordered Item */}
<View style={[styles.card, styles.itemRow]}>
  <View>
    <Text style={styles.itemTitle}>Caffe Mocha</Text>
    <Text style={styles.itemSubtitle}>Deep Foam</Text>
  </View>

  <View style={styles.quantityRow}>
    <Text
      style={styles.quantityButton}
      onPress={() => setQuantity(q => Math.max(1, q - 1))}
    >
      −
    </Text>

    <Text style={styles.quantityText}>{quantity}</Text>

    <Text
      style={styles.quantityButton}
      onPress={() => setQuantity(q => q + 1)}
    >
      +
    </Text>
  </View>
</View>


      {/* Discount */}
      <View style={styles.discount}>
        <Text>1 Discount is Applies</Text>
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
      {paymentMethod} • $5.53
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
