import { StyleSheet } from "react-native";
import { fonts } from "@/constants/fonts";


export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },

  heroImage: {
    height: 288,
    backgroundColor: "#E5E7EB",
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },

  header: {
    paddingHorizontal: 20,
    marginTop: 24,
  },

  title: {
    fontSize: 24,
    // fontWeight: "600",
    ...fonts.semibold,
  },

  subtitle: {
    color: "#6B7280",
    marginTop: 4,
    ...fonts.body
  },

  ratingRow: {
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "space-between",
  marginTop: 12,
},


  rating: {
    color: "#C67C4E",
    // fontWeight: "600",
    ...fonts.semibold
  },
ratingLeft: {
  flexDirection: "row",
  alignItems: "center",
},

  ratingCount: {
    color: "#9CA3AF",
    ...fonts.body,
    marginLeft: 8,
  },

  descriptionContainer: {
    paddingHorizontal: 20,
    marginTop: 16,
  },

  description: {
    color: "#6B7280",
    lineHeight: 24,
    ...fonts.body
  },
  descriptionheader: {
    ...fonts.semibold,
    fontSize: 17,
  },
  sizeRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    marginTop: 24,
  },

  sizeBox: {
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#D1D5DB",
  },

  sizeBoxActive: {
    backgroundColor: "#C67C4E",
    borderColor: "#C67C4E",
  },

  sizeText: {
    // fontWeight: "600",
    color: "#4B5563",
    ...fonts.medium
  },

  sizeTextActive: {
    color: "#FFFFFF",
  },
  imagePlaceholder: {
  width: 390,
  height: 310,
  marginTop: 150,
  // alignContent: "center",
  borderBottomLeftRadius: 24,
  borderTopLeftRadius: 24,
  borderTopRightRadius: 24,
  borderBottomRightRadius: 24,
},
topIcons: {
  position: "absolute",
  top: 48,
  left: 20,
  right: 20,
  flexDirection: "row",
  justifyContent: "space-between",
  alignItems: "center",
},
topBar: {
  position: "absolute",
  top: 56,
  left: 20,
  right: 20,
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "space-between",
},
topTitle: {
  fontSize: 16,
  color: "#111827",
  ...fonts.semibold,
},
iconCircle: {
  width: 40,
  height: 40,
  borderRadius: 20,
  backgroundColor: "#FFFFFF",
  justifyContent: "center",
  alignItems: "center",

  // subtle shadow
  shadowColor: "#000",
  shadowOpacity: 0.1,
  shadowRadius: 6,
  shadowOffset: { width: 0, height: 3 },
  elevation: 4,
},

iconText: {
  fontSize: 22,
  color: "#111827",
},
Header: {
  paddingHorizontal: 20,
  marginTop: 20,
},
  bottomRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    marginTop: 32,
    marginBottom: 40,
  },

  priceLabel: {
    color: "#9CA3AF",
    fontSize: 14,
    ...fonts.body
  },

  price: {
    color: "#C67C4E",
    fontSize: 20,
    // fontWeight: "600",
    ...fonts.semibold
  },

  addButton: {
    backgroundColor: "#C67C4E",
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 16,
  },

  addButtonText: {
    color: "#FFFFFF",
    // fontWeight: "600",
    ...fonts.semibold
  },
});
