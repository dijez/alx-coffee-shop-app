import { ScrollView, Text, View, StyleSheet, Pressable,Image, TouchableOpacity } from "react-native";
import CoffeeCard from "@/components/CoffeeCard";
import { Link, router } from "expo-router";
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
  <Image
    source={require("@/assets/images/Banner-1.png")}
    style={styles.promoImage}
  />

  <View style={styles.promoOverlay}>
    <View style={styles.promoBadge}>
      <Text style={styles.promoBadgeText}>Promo</Text>
    </View>

  </View>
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

          {/* <Link href="/product" asChild>
          <Pressable style={styles.cardWrapper} >
          <CoffeeCard />
          </Pressable>
          </Link>

          <Link href="/product" asChild>
          <Pressable style={styles.cardWrapper}>
          <CoffeeCard />
          </Pressable>
          </Link>

          <Link href="/product" asChild>
          <Pressable style={styles.cardWrapper}>
          <CoffeeCard />
          </Pressable>
          </Link>

          <Link href="/product" asChild>
          <Pressable style={styles.cardWrapper}>
          <CoffeeCard />
          </Pressable>
          </Link> */}

            <Link href="/product" asChild>
            <Pressable style={styles.card}>

      {/* <View style={styles.card}> */}
      {/* Coffee Image */}
      <Image
              source={require("@/assets/images/product-1.png")}
              // style={styles.imagePlaceholder}
              style={styles.image}
              />

      {/* Info */}
      <View style={styles.info}>
        <Text style={styles.title}>Caffe Moncha</Text>
        <Text style={styles.subtitle}>Deep Foam</Text>

        {/* Bottom row */}
        <View style={styles.bottomRow}>
          <Text style={styles.price}>$4.53</Text>

          <TouchableOpacity style={styles.addButton}>
            <Text style={styles.addButtonText}>+</Text>
          </TouchableOpacity>
        </View>
      </View>
    {/* </View> */}
              </Pressable>
              </Link>



            <Link href="/product" asChild>
            <Pressable style={styles.card}>

      {/* <View style={styles.card}> */}
      {/* Coffee Image */}
      <Image
              source={require("@/assets/images/product-2.png")}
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
    {/* </View> */}
              </Pressable>
              </Link>


            <Link href="/product" asChild>
            <Pressable style={styles.card}>

      {/* <View style={styles.card}> */}
      {/* Coffee Image */}
      <Image
              source={require("@/assets/images/product-3.png")}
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
    {/* </View> */}
              </Pressable>
              </Link>



            <Link href="/product" asChild>
            <Pressable style={styles.card}>

      {/* <View style={styles.card}> */}
      {/* Coffee Image */}
      <Image
              source={require("@/assets/images/product-4.png")}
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
    {/* </View> */}
              </Pressable>
              </Link>

        </View>

        <View style ={ styles.iconWrapper}>
          <Image
              source={require("@/assets/icon/Home.png")}
              // style={styles.imagePlaceholder}
        // style={styles.image}
            />
          <Image
              source={require("@/assets/icon/Icon.png")}
              
            />
          <Image
              source={require("@/assets/icon/Icon (1).png")}
              
            />
          <Image
              source={require("@/assets/icon/Icon (2).png")}
              
            />
        </View>
      </View>

    </ScrollView>
  );
}
