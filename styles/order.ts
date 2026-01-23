import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    padding: 20,
  },

  header: {
    alignItems: "center",
    marginBottom: 20,
  },

  headerTitle: {
    fontSize: 18,
    fontWeight: "600",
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
    fontWeight: "600",
  },

  toggleInactiveText: {
    color: "#6B7280",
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
    fontWeight: "600",
    marginBottom: 8,
  },

  addressTitle: {
    fontWeight: "500",
  },

  addressText: {
    color: "#6B7280",
    marginTop: 4,
  },

  itemTitle: {
    fontWeight: "600",
  },

  itemSubtitle: {
    color: "#6B7280",
    marginTop: 4,
  },

  discount: {
    backgroundColor: "#F9FAFB",
    padding: 14,
    borderRadius: 12,
    marginBottom: 16,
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
    fontWeight: "600",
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

quantityButton: {
  fontSize: 20,
  fontWeight: "600",
  paddingHorizontal: 12,
  paddingVertical: 4,
  borderWidth: 1,
  borderColor: "#D1D5DB",
  borderRadius: 8,
},

quantityText: {
  marginHorizontal: 12,
  fontSize: 16,
  fontWeight: "600",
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
},

paymentValue: {
  marginTop: 4,
  fontWeight: "600",
  fontSize: 16,
},

chevron: {
  fontSize: 24,
  color: "#9CA3AF",
},

});


export {styles}