import { StyleSheet } from "react-native";
import { fonts } from "@/constants/fonts";

const styles = StyleSheet.create({
   container: {
    flex: 1,
    backgroundColor: "#000000",
  },

  imagePlaceholder: {
    flex: 1,
    // backgroundColor: "#1F2937",
    width: 375,
    height: 536,
    alignContent: "center"
  },

  content: {
    ...fonts.body,
    padding: 24,
  },

  title: {
    ...fonts.bold,
    // fontFamily: "Sora-Bold",
    fontSize: 31,
    color: "#FFFFFF",
   width: 327,
// height: 194,
// top: 24,
bottom: 50,
left: 24,
gap: 8,
opacity: 1,
textAlign: "center"
  },

  subtitle: {
    color: "#D1D5DB",
    fontSize: 14,
    width: 290,
    // height: 194,
    // top: 2,
    left: 24,
    marginBottom: 24,
    textAlign: "center",
    lineHeight: 20
  },
button: {
    backgroundColor: "#C67C4E",
    // paddingVertical: 16,
    paddingTop: 16,
    paddingRight: 20,
    paddingBottom: 16,
    paddingLeft: 20,
    gap: 10,
    // top: 250,
    left: 24,
    width: 327,
    // height: 50,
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

