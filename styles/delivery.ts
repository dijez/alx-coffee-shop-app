import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
  },

  back: {
    fontSize: 24,
  },

  title: {
    fontSize: 18,
    fontWeight: "600",
  },

  mapPlaceholder: {
    flex: 1,
    backgroundColor: "#E5E7EB",
  },

  infoCard: {
    backgroundColor: "#FFFFFF",
    padding: 20,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
  },

  time: {
    fontSize: 16,
    fontWeight: "600",
  },

  address: {
    color: "#6B7280",
    marginTop: 4,
  },

  progressBar: {
    height: 6,
    backgroundColor: "#E5E7EB",
    borderRadius: 3,
    marginVertical: 16,
  },

  progressFill: {
    width: "70%",
    height: "100%",
    backgroundColor: "#22C55E",
    borderRadius: 3,
  },

  courierRow: {
    flexDirection: "row",
    alignItems: "center",
  },

  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "#D1D5DB",
    marginRight: 12,
  },

  courierName: {
    fontWeight: "600",
  },

  courierRole: {
    color: "#6B7280",
    fontSize: 12,
  },
  progressContainer: {
  flexDirection: "row",
  justifyContent: "space-between",
  marginVertical: 16,
},

progressStep: {
  flex: 1,
  height: 6,
  backgroundColor: "#E5E7EB",
  borderRadius: 3,
  marginHorizontal: 4,
},

progressStepActive: {
  backgroundColor: "#22C55E",
},

statusRow: {
  flexDirection: "row",
  alignItems: "center",
  marginBottom: 16,
},

statusIcon: {
  width: 40,
  height: 40,
  borderRadius: 20,
  backgroundColor: "#D1D5DB",
  marginRight: 12,
},

statusTitle: {
  fontWeight: "600",
},

statusSubtitle: {
  fontSize: 12,
  color: "#6B7280",
  marginTop: 2,
},
locationBar: {
  marginHorizontal: 16,
  marginBottom: 12,
  paddingVertical: 12,
  paddingHorizontal: 16,
  backgroundColor: "#F3F4F6",
  borderRadius: 16,
},

locationText: {
  fontSize: 14,
  color: "#374151",
},

});


export{styles}