import { router } from "expo-router";
import { View, Text,ScrollView, Pressable, Image } from "react-native";
import { styles } from "@/styles";


export default function Onboarding() {

    return(
        <ScrollView>
            <View style={styles.container}>

            {/* Image placeholder */}
            {/* <View style={styles.imagePlaceholder} /> */}
              <Image
              source={require("@/assets/images/onboarding.png")}
              style={styles.imagePlaceholder}
            />
             {/* Content */}
      <View style={styles.content}>
        <Text style={styles.title}>Fall in Love with Coffee in Blissful Delight!</Text>
        <Text style={styles.subtitle}>
          Welcome to our cozy coffee corner, where every cup is a delightful for you
        </Text>
            
              <Pressable
          style={styles.button}
          onPress={() => router.push("/home")}
        >
          <Text style={styles.buttonText}>Get Started</Text>
        </Pressable>
                {/* <Pressable onPress={() => router.push("/home")}>
                        <View style={styles.addButton}>
                          <Text style={styles.addButtonText}>Get Started</Text>
                        </View>
                        </Pressable> */}
            </View>
            </View>
        </ScrollView>
    )
}