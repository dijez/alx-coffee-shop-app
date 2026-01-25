import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  card: {
    // width: "48%",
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
    height: 120,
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
});


export {styles}