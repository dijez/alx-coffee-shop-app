import { View, Text, StyleSheet, Image, TouchableOpacity } from "react-native";
import { styles } from "@/styles/coffeecard";


export default function CoffeeCard() {
  return (
    <View style={styles.card}>
      {/* Coffee Image */}
      <Image
              source={require("@/assets/images/product-1.png")}
              // style={styles.imagePlaceholder}
        style={styles.image}
            />

      {/* Info */}
      <View style={styles.info}>
        <Text style={styles.title}>Cappuccino</Text>
        <Text style={styles.subtitle}>With chocolate</Text>

        {/* Bottom row */}
        <View style={styles.bottomRow}>
          <Text style={styles.price}>$4.53</Text>

          <TouchableOpacity style={styles.addButton}>
            <Text style={styles.addButtonText}>+</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}
