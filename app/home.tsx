import { ScrollView, Text, View, StyleSheet, Pressable } from "react-native";
import CoffeeCard from "@/components/CoffeeCard";
import { Link } from "expo-router";
import { styles } from "@/styles/home";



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
          {/* <Text style={styles.promoTitle}>Buy one get</Text> */}
          {/* <Text style={styles.promoTitle}>one FREE</Text> */}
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
