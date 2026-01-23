import { StyleSheet } from "react-native";
import { fonts } from "@/constants/fonts";

const styles = StyleSheet.create({
   container: {
    flex: 1,
    backgroundColor: "#000000",
  },

  imagePlaceholder: {
    flex: 1,
    backgroundColor: "#1F2937",
  },

  content: {
    ...fonts.body,
    padding: 24,
  },

  title: {
    ...fonts.bold,
    // fontFamily: "Sora-Bold",
    fontSize: 28,
    color: "#FFFFFF",
    fontWeight: "700",
    marginBottom: 12,
  },

  subtitle: {
    color: "#D1D5DB",
    fontSize: 14,
    marginBottom: 24,
  },
button: {
    backgroundColor: "#C67C4E",
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: "center",
  },

  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
  //   addButton: {
  //   backgroundColor: "#C67C4E",
  //   paddingHorizontal: 32,
  //   paddingVertical: 16,
  //   borderRadius: 16,
  // },

  // addButtonText: {
  //   color: "#FFFFFF",
  //   fontWeight: "600",
  // },
})

export {styles}