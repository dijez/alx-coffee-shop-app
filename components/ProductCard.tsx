import { View, Text, StyleSheet, Image, TouchableOpacity } from "react-native";
import { styles } from "@/styles/coffeecard";


export default function ProductCard() {
  return (
    <View style={styles.card}>
      {/* Coffee Image */}
      <Image
        source={{
          uri: "https://images.unsplash.com/photo-1511920170033-f8396924c348",
        }}
        style={styles.image}
      />

      
    </View>
  );
}
