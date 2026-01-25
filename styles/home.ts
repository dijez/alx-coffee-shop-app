import { StyleSheet } from "react-native";
import { fonts } from "@/constants/fonts";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // backgroundColor: "#000",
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
    // borderBottomLeftRadius: 24,
    // borderBottomRightRadius: 24,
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
  marginTop: 24,
  borderRadius: 20,
  overflow: "hidden", // THIS is critical
  top: 10,
},

promoImage: {
  width: "100%",
  height: 140,
  resizeMode: "cover",
},

promoOverlay: {
  position: "absolute",
  top:  0,
  left: 0,
  right: 0,
  bottom: 0,
  padding: 20,
  justifyContent: "space-between",
},

promoBadge: {
  backgroundColor: "#BBBBBB",
  alignSelf: "flex-start",
  paddingHorizontal: 12,
  paddingVertical: 4,
  borderRadius: 20,
},

promoBadgeText: {
  color: "#FFFFFF",
  fontSize: 12,
  ...fonts.medium,
},

promoTitle: {
  color: "#FFFFFF",
  fontSize: 20,
  lineHeight: 26,
  ...fonts.bold,
},

  /* LIGHT AREA */
  lightSection: {
    backgroundColor: "#fff",
    paddingHorizontal: 20,
    // marginTop: 24,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingTop: 60,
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
    // gap: 50
  },
  cardWrapper:{
    width: 200,
    height: 238,
    paddingBottom: 12,
    paddingTop: 8,
    paddingRight: 8,
    paddingLeft: 8,
  },
  card: {
    width: "48%",
    backgroundColor: "#fff",
    borderRadius: 20,
    marginBottom: 20,

    // shadow (iOS)
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 5 },

    // shadow (Android)
    elevation: 5,
  },

  image: {
    width: "100%",
    height: 150,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    borderBottomRightRadius: 20,
    borderBottomLeftRadius: 20,
  },

  info: {
    padding: 12,
  },

  title: {
    fontSize: 14,
    fontWeight: "600",
    color: "#111827",
  },

  subtitle: {
    fontSize: 12,
    color: "#6B7280",
    marginTop: 2,
  },

  bottomRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 10,
  },

  price: {
    fontSize: 16,
    fontWeight: "700",
    color: "#111827",
  },

  addButton: {
    backgroundColor: "#C67C4E",
    width: 28,
    height: 28,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
  },

  addButtonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "600",
  },


  iconWrapper:{
    backgroundColor: "#ffff",
    width: 375,
height: 99,
// top: 713,
borderTopLeftRadius: 24,
borderTopRightRadius: 24,
padding: 24,
gap: 56,
opacity: 1,
flexDirection: "row",
justifyContent: "space-evenly"

  }
});

export { styles}