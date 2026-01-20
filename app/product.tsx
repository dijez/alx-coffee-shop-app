import { View, Text, ScrollView, Pressable } from "react-native";
import { styles } from "@/styles/product";
import ProductCard from "@/components/ProductCard";
import { router } from "expo-router";


export default function ProductScreen() {
  return (
    <ScrollView style={styles.container}>
      {/* Hero image placeholder */}
      <View style={styles.heroImage} 
      />
      <ProductCard/>

      {/* Title section */}
      <View style={styles.header}>
        <Text style={styles.title}>Caffe Mocha</Text>
        <Text style={styles.subtitle}>Ice / Hot</Text>

        <View style={styles.ratingRow}>
          <Text style={styles.rating}>★ 4.8</Text>
          <Text style={styles.ratingCount}>(230)</Text>
        </View>
      </View>

      {/* Description */}
      <View style={styles.descriptionContainer}>
        <Text style={styles.description}>
          A cappuccino is an approximately 150 ml beverage, with espresso coffee and steamed milk foam.
        </Text>
      </View>

      {/* Size selector */}
      <View style={styles.sizeRow}>
        {["S", "M", "L"].map((size, index) => {
          const active = index === 1;
          return (
            <View
              key={size}
              style={[
                styles.sizeBox,
                active && styles.sizeBoxActive,
              ]}
            >
              <Text
                style={[
                  styles.sizeText,
                  active && styles.sizeTextActive,
                ]}
              >
                {size}
              </Text>
            </View>
          );
        })}
      </View>

      {/* Price + CTA */}
      <View style={styles.bottomRow}>
        <View>
          <Text style={styles.priceLabel}>Price</Text>
          <Text style={styles.price}>$4.53</Text>
        </View>

        <Pressable onPress={() => router.push("/order")}>
        <View style={styles.addButton}>
          <Text style={styles.addButtonText}>Add to Cart</Text>
        </View>
        </Pressable>
      </View>

    </ScrollView>
  );
}
