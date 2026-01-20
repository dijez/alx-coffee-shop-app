import { StyleSheet } from "react-native";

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
    fontWeight: "600",
  },

  subtitle: {
    color: "#6B7280",
    marginTop: 4,
  },

  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 12,
  },

  rating: {
    color: "#C67C4E",
    fontWeight: "600",
  },

  ratingCount: {
    color: "#9CA3AF",
    marginLeft: 8,
  },

  descriptionContainer: {
    paddingHorizontal: 20,
    marginTop: 16,
  },

  description: {
    color: "#6B7280",
    lineHeight: 24,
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
    fontWeight: "600",
    color: "#4B5563",
  },

  sizeTextActive: {
    color: "#FFFFFF",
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
  },

  price: {
    color: "#C67C4E",
    fontSize: 20,
    fontWeight: "600",
  },

  addButton: {
    backgroundColor: "#C67C4E",
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 16,
  },

  addButtonText: {
    color: "#FFFFFF",
    fontWeight: "600",
  },
});
