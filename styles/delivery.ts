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
    marginTop: 20,
  },
back: {
  fontSize: 22,
  color: "#111827",
},
mapContainer: {
  width: "100%",
  height: 560,
  // position: "relative",
},
mapImage: {
  width: "100%",
  height: "100%",
  resizeMode: "cover",
},

infoCard: {
  backgroundColor: "#FFFFFF",
  padding: 20,
  borderTopLeftRadius: 24,
  borderTopRightRadius: 24,
  marginTop: -24,
},
progressContainer: {
  flexDirection: "row",
  gap: 6,
  marginVertical: 16,
},

progressStep: {
  flex: 1,
  height: 5,
  backgroundColor: "#E5E7EB",
  borderRadius: 3,
},

progressStepActive: {
  backgroundColor: "#22C55E",
},


  title: {
    fontSize: 18,
    fontWeight: "600",
  },

statusRow: {
  flexDirection: "row",
  alignItems: "center",
  gap: 16,
  marginBottom: 20,
},

statusIcon: {
  width: 40,
  height: 40,
  borderRadius: 20,
  backgroundColor: "#F3F4F6",
  justifyContent: "center",
  alignItems: "center",
},

statusIconImage: {
  width: 20,
  height: 20,
},

statusText: {
  flex: 1,
},

statusTitle: {
  fontWeight: "600",
  color: "#111827",
},

statusSubtitle: {
  fontSize: 12,
  color: "#6B7280",
  marginTop: 4,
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



icon: {
  
},
iconCircle: {
  width: 40,
  height: 40,
  borderRadius: 20,
  backgroundColor: "#FFFFFF",
  justifyContent: "center",
  alignItems: "center",
  shadowColor: "#000",
  shadowOpacity: 0.1,
  shadowRadius: 6,
  shadowOffset: { width: 0, height: 3 },
  elevation: 4,
},

courierRow: {
  flexDirection: "row",
  alignItems: "center",
  marginTop: 8,
},

avatar: {
  width: 48,
  height: 48,
  borderRadius: 24,
  marginRight: 12,
},

courierName: {
  fontWeight: "600",
  color: "#111827",
},

courierRole: {
  color: "#6B7280",
  fontSize: 12,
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