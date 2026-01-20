import { ScrollView, Text, View, StyleSheet, Pressable } from "react-native";
import CoffeeCard from "@/components/CoffeeCard";
import { Link } from "expo-router";


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
  },
  content: {
    paddingBottom: 30,
  },

  /* DARK AREA */
  darkSection: {
    backgroundColor: "#313131",
    paddingHorizontal: 20,
    paddingTop: 56,
    paddingBottom: 24,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  locationLabel: {
    color: "#9CA3AF",
    fontSize: 12,
  },
  locationText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "600",
    marginTop: 2,
  },

  searchRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 20,
  },
  searchBox: {
    flex: 1,
    backgroundColor: "#E3E3E3",
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  searchText: {
    color: "#6B7280",
    fontSize: 14,
  },
  searchIcon: {
    marginLeft: 12,
    backgroundColor: "#C67C4E",
    padding: 12,
    borderRadius: 12,
  },

  promoCard: {
    backgroundColor: "#C67C4E",
    borderRadius: 20,
    padding: 20,
    marginTop: 24,
  },
  promoLabel: {
    color: "#fff",
    fontSize: 12,
    marginBottom: 6,
  },
  promoTitle: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
  },

  /* LIGHT AREA */
  lightSection: {
    backgroundColor: "#fff",
    paddingHorizontal: 20,
    marginTop: 24,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
  },

  categoryScroll: {
    marginTop: 24,
  },
  activeCategory: {
    backgroundColor: "#C67C4E",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 12,
    marginRight: 12,
  },
  activeCategoryText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "500",
  },
  categoryItem: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginRight: 12,
  },
  categoryText: {
    color: "#6B7280",
    fontSize: 14,
  },

  cardsRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginTop: 24,
  },
});



export default function Index() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      
      {/* DARK AREA */}
      <View style={styles.darkSection}>
        {/* Location */}
        <View>
          <Text style={styles.locationLabel}>Location</Text>
          <Text style={styles.locationText}>Bilzen, Tanjungbalai</Text>
        </View>

        {/* Search */}
        <View style={styles.searchRow}>
          <View style={styles.searchBox}>
            <Text style={styles.searchText}>Search coffee</Text>
          </View>

          <View style={styles.searchIcon}>
            <Text style={{ color: "#fff" }}>☕</Text>
          </View>
        </View>

        {/* Promo */}
        <View style={styles.promoCard}>
          <Text style={styles.promoLabel}>Promo</Text>
          <Text style={styles.promoTitle}>Buy one get</Text>
          <Text style={styles.promoTitle}>one FREE</Text>
        </View>
      </View>

      {/* LIGHT AREA */}
      <View style={styles.lightSection}>
        {/* Categories */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.categoryScroll}
        >
          <View style={styles.activeCategory}>
            <Text style={styles.activeCategoryText}>All Coffee</Text>
          </View>

          {["Machiato", "Latte", "Americano"].map(item => (
            <View key={item} style={styles.categoryItem}>
              <Text style={styles.categoryText}>{item}</Text>
            </View>
          ))}
        </ScrollView>

        {/* Coffee Cards */}
        <View style={styles.cardsRow}>

          <Link href="/product" asChild>
          <Pressable android_ripple={{color: "#eee"}}>
          <CoffeeCard />
          </Pressable>
          </Link>

          <Link href="/product" asChild>
          <Pressable>
          <CoffeeCard />
          </Pressable>
          </Link>
          
          
          <CoffeeCard />
          <CoffeeCard />
          <CoffeeCard />
        </View>
      </View>

    </ScrollView>
  );
}
