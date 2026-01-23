import { View, Text, StyleSheet } from "react-native";
import { styles } from "@/styles/delivery";


export default function DeliveryScreen() {
  return (
    <View style={styles.container}>

        {/* Location Bar */}
    <View style={styles.locationBar}>
        <Text style={styles.locationText}>
            Jl. Kpg Sutoyo, Bilzen
        </Text>
    </View>

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.back}>‹</Text>
        <Text style={styles.title}>Delivery</Text>
        <View style={{ width: 24 }} />
      </View>

      {/* Map Placeholder */}
      <View style={styles.mapPlaceholder} />

      {/* Delivery Info */}
      <View style={styles.infoCard}>
        <Text style={styles.time}>10 minutes left</Text>
        <Text style={styles.address}>
          Delivery to Jl. Kpg Sutoyo
        </Text>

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
        {/* <View style={styles.statusIcon} /> */}
        <View>
            <Text style={styles.statusTitle}>Delivered your order</Text>
            <Text style={styles.statusSubtitle}>
              We deliver your goods to you in the shortest possible time.
            </Text>
        </View>
        </View>

        {/* Courier */}
        <View style={styles.courierRow}>
          <View style={styles.avatar} />
          <View>
            <Text style={styles.courierName}>Brooklyn Simmons</Text>
            <Text style={styles.courierRole}>Personal Courier</Text>
          </View>
        </View>
      </View>

    </View>
  );
}
