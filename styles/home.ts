import { StyleSheet } from "react-native";
import { fonts } from "@/constants/fonts";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
  },
  content: {
    paddingBottom: 30,
  },

  /* DARK AREA */
  darkSection: {
    backgroundColor: "#313131",
    paddingHorizontal: 20,
    paddingTop: 56,
    paddingBottom: 24,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  locationLabel: {
    color: "#9CA3AF",
    fontSize: 12,
  },
  locationText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "600",
    marginTop: 2,
    ...fonts.medium
  },

  searchRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 20,
  },
  searchBox: {
    flex: 1,
    backgroundColor: "#E3E3E3",
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  searchText: {
    color: "#6B7280",
    fontSize: 14,
    ...fonts.body
  },
  searchIcon: {
    marginLeft: 12,
    backgroundColor: "#C67C4E",
    padding: 12,
    borderRadius: 12,
  },

  promoCard: {
    backgroundColor: "#C67C4E",
    borderRadius: 20,
    padding: 20,
    marginTop: 24,
  },
  promoLabel: {
    color: "#fff",
    fontSize: 12,
    ...fonts.medium,
    marginBottom: 6,
  },
  promoTitle: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
    ...fonts.bold,
  },

  /* LIGHT AREA */
  lightSection: {
    backgroundColor: "#fff",
    paddingHorizontal: 20,
    marginTop: 24,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
  },

  categoryScroll: {
    marginTop: 24,
  },
  activeCategory: {
    backgroundColor: "#C67C4E",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 12,
    marginRight: 12,
  },
  activeCategoryText: {
    color: "#fff",
    fontSize: 14,
    // fontWeight: "500",
    ...fonts.semibold
  },
  categoryItem: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginRight: 12,
  },
  categoryText: {
    color: "#6B7280",
    fontSize: 14,
    ...fonts.medium
  },

  cardsRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginTop: 24,
  },
});

export { styles}