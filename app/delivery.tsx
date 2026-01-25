import { View, Text, StyleSheet , Image} from "react-native";
import { styles } from "@/styles/delivery";


export default function DeliveryScreen() {
  return (
    <View style={styles.container}>

        {/* Location Bar */}
    {/* <View style={styles.locationBar}>
        <Text style={styles.locationText}>
            Jl. Kpg Sutoyo, Bilzen
        </Text>
    </View> */}

      {/* Header */}
     <View style={styles.header}>
  <View style={styles.iconCircle}>
    <Text style={styles.back}>‹</Text>
  </View>

  <Text style={styles.title}>Delivery</Text>

  <View style={{ width: 40 }} />
</View>

      {/* Map Placeholder */}
      <View style={styles.mapContainer} >

      <Image
    source={require("@/assets/images/Delivery.png")}
    style={styles.mapImage}
    />
    </View>


      {/* Delivery Info */}
      <View style={styles.infoCard}>
        <Text style={styles.time}>10 minutes left</Text>
        <Text style={styles.address}>
          Delivery to Jl. Kpg Sutoyo
        </Text>
</View>
        {/* Progress Bar */}
        <View style={styles.progressContainer}>
        {[1, 2, 3, 4].map((step, index) => (
            <View
             key={index}
             style={[
               styles.progressStep,
               index < 3 && styles.progressStepActive,
             ]}
            />
        ))}
        </View>



        {/* Delivery Status */}
        <View style={styles.statusRow}>
  <View style={styles.statusIcon}>
    <Image
      source={require("@/assets/icon/Icon (5).png")}
      style={styles.statusIconImage}
    />
  </View>

  <View style={styles.statusText}>
    <Text style={styles.statusTitle}>Delivered your order</Text>
    <Text style={styles.statusSubtitle}>
      We deliver your goods to you in the shortest possible time.
    </Text>
  </View>
</View>

        {/* Courier */}
        <View style={styles.courierRow}>
  <Image
    source={require("@/assets/images/Profile.png")}
    style={styles.avatar}
  />

  <View>
    <Text style={styles.courierName}>Brooklyn Simmons</Text>
    <Text style={styles.courierRole}>Personal Courier</Text>
  </View>
</View>

    </View>
  );
}
