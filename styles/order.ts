import { StyleSheet } from "react-native";
import { fonts } from "@/constants/fonts";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    padding: 20,
  },

  header: {
    alignItems: "center",
    gap: 100,
    marginBottom: 20,
    flexDirection: "row",
    // justifyContent: "center",
    paddingHorizontal: 20,
  },
  
  addressActions: {
  flexDirection: "row",
  marginTop: 12,
},

addressAction: {
  borderWidth: 1,
  borderColor: "#E5E7EB",
  borderRadius: 20,
  paddingHorizontal: 14,
  paddingVertical: 6,
  marginRight: 12,
},

addressActionText: {
  fontSize: 12,
  color: "#374151",
  ...fonts.medium,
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

  headerTitle: {
    fontSize: 18,
    // fontWeight: "600",
    ...fonts.semibold
  },

  toggle: {
    flexDirection: "row",
    backgroundColor: "#F3F4F6",
    borderRadius: 12,
    padding: 4,
    marginBottom: 24,
  },

  toggleActive: {
    flex: 1,
    backgroundColor: "#C67C4E",
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: "center",
  },

  toggleInactive: {
    flex: 1,
    paddingVertical: 10,
    alignItems: "center",
  },

  toggleActiveText: {
    color: "#FFFFFF",
    // fontWeight: "600",
    ...fonts.semibold
  },

  toggleInactiveText: {
    color: "#6B7280",
    ...fonts.medium,
  },

  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },

  sectionTitle: {
    // fontWeight: "600",
    marginBottom: 8,
    ...fonts.bold
  },

  addressTitle: {
    // fontWeight: "500",
    ...fonts.semibold
  },

  addressText: {
    color: "#6B7280",
    marginTop: 4,
    ...fonts.body
  },

  itemTitle: {
    // fontWeight: "600",
    ...fonts.bold
  },

  itemSubtitle: {
    color: "#6B7280",
    marginTop: 4,
    ...fonts.semibold
  },

  discount: {
    backgroundColor: "#F9FAFB",
    padding: 14,
    borderRadius: 12,
    marginBottom: 16,
    flexDirection: "row",
    // gap: 20,
    justifyContent: "space-around",
  },
itemLeft: {
  flexDirection: "row",
  alignItems: "center",
},

itemImage: {
  width: 48,
  height: 48,
  borderRadius: 12,
  marginRight: 12,
},

quantityButton: {
  width: 28,
  height: 28,
  borderRadius: 8,
  borderWidth: 1,
  borderColor: "#D1D5DB",
  justifyContent: "center",
  alignItems: "center",
},

quantityButtonText: {
  fontSize: 18,
  color: "#111827",
  ...fonts.semibold,
},

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 8,
  },

  orderButton: {
    backgroundColor: "#C67C4E",
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: "center",
    marginTop: 24,
    marginBottom: 40,
  },

  orderButtonText: {
    color: "#FFFFFF",
    // fontWeight: "600",
    ...fonts.semibold,
    fontSize: 16,
  },
  itemRow: {
  flexDirection: "row",
  justifyContent: "space-between",
  alignItems: "center",
},

quantityRow: {
  flexDirection: "row",
  alignItems: "center",
},

iconText: {
  fontSize: 22,
  color: "#111827",
},
quantityButton: {
  fontSize: 20,
  fontWeight: "600",
  paddingHorizontal: 12,
  paddingVertical: 4,
  borderWidth: 1,
  borderColor: "#D1D5DB",
  borderRadius: 8,
  ...fonts.semibold
},

quantityText: {
  marginHorizontal: 12,
  fontSize: 16,
  // fontWeight: "600",
  ...fonts.semibold
},
paymentMethod: {
  flexDirection: "row",
  justifyContent: "space-between",
  alignItems: "center",
  backgroundColor: "#FFFFFF",
  padding: 16,
  borderRadius: 16,
  marginHorizontal: 20,
  marginTop: 12,
  borderWidth: 1,
  borderColor: "#F3F4F6",
},

paymentLabel: {
  color: "#6B7280",
  fontSize: 14,
  ...fonts.bold
},

paymentValue: {
  color: "#C67C4E",
  marginTop: 4,
  // fontWeight: "600",
  ...fonts.semibold,
  fontSize: 16,
},

chevron: {
  fontSize: 24,
  color: "#9CA3AF",
},

});


export {styles}