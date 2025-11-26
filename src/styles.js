import { StyleSheet, Dimensions } from "react-native";
const { width } = Dimensions.get("window");
export const DRAWER_WIDTH = width * 0.75;

export default StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#F0F9F0",
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingTop: 20,
    paddingBottom: 15,
    paddingHorizontal: 10,
    backgroundColor: "#4CAF50",
    elevation: 5,
  },

  headerTitle: {
    flex: 1,
    color: "#FFFFFF",
    fontSize: 20,
    fontWeight: "700",
    textAlign: "center",
    paddingRight: 40,
  },

  menuIcon: {
    padding: 5,
    position: "absolute",
    left: 15,
    zIndex: 100,
  },

  menuIconText: {
    color: "#FFFFFF",
    fontSize: 28,
    fontWeight: "bold",
  },

  drawer: {
    position: "absolute",
    top: 0,
    bottom: 0,
    width: DRAWER_WIDTH,
    backgroundColor: "#FFFFFF",
    zIndex: 999,
    elevation: 10,
  },

  drawerContent: {
    flex: 1,
    paddingTop: 10,
    backgroundColor: "#E8F5E9",
  },

  menuTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#388E3C",
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#A5D6A7",
    marginBottom: 10,
  },

  menuItem: {
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#E0E0E0",
  },

  menuItemActive: {
    backgroundColor: "#C8E6C9",
    borderLeftWidth: 5,
    borderLeftColor: "#388E3C",
  },

  menuItemText: {
    fontSize: 16,
    color: "#333333",
  },

  menuItemTextActive: {
    color: "#2E7D32",
    fontWeight: "700",
  },

  closeButton: {
    backgroundColor: "#FFEBEE",
    marginTop: 20,
  },

  overlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0,0,0,0.5)",
    zIndex: 998,
  },

  mainContent: {
    flex: 1,
  },

  contentContainer: {
    flex: 1,
    backgroundColor: "#F0F9F0",
  },

  contentPadding: {
    padding: 20,
    paddingBottom: 50,
  },

  title: {
    fontSize: 24,
    fontWeight: "800",
    color: "#2E7D32",
    marginBottom: 15,
  },

  subtitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#555555",
    marginTop: 15,
    marginBottom: 10,
  },

  paragraph: {
    fontSize: 16,
    color: "#444444",
    lineHeight: 24,
    marginBottom: 10,
    textAlign: "justify",
  },

  listItem: {
    marginLeft: 10,
    paddingVertical: 5,
  },

  listText: {
    fontSize: 15,
    color: "#444444",
  },

  bulletText: {
    fontSize: 16,
    color: "#444",
    marginBottom: 8,
    marginLeft: 10,
    textAlign: "justify",
  },

  bulletSub: {
    fontSize: 15,
    color: "#555",
    marginLeft: 25,
    marginBottom: 8,
    lineHeight: 22,
  },

  tableCard: {
    backgroundColor: "#FFFFFF",
    padding: 15,
    borderRadius: 10,
    borderLeftWidth: 6,
    borderLeftColor: "#4CAF50",
    marginBottom: 20,
    elevation: 2,
  },

  tableRow: {
    marginBottom: 12,
    fontSize: 15,
    color: "#444",
    lineHeight: 22,
  },

  bold: {
    fontWeight: "bold",
  },

  italic: {
    fontStyle: "italic",
  },

  videoCard: {
    backgroundColor: "#FFFFFF",
    padding: 15,
    borderRadius: 8,
    marginBottom: 15,
    borderLeftWidth: 5,
    borderLeftColor: "#4CAF50",
  },

  videoTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#388E3C",
    marginBottom: 5,
  },

  videoSubtitle: {
    fontSize: 14,
    fontStyle: "italic",
    color: "#757575",
    marginBottom: 5,
  },

  videoDescription: {
    fontSize: 14,
  },

  localCard: {
    backgroundColor: "#FFFFFF",
    padding: 15,
    borderRadius: 8,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: "#A5D6A7",
  },

  localTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#2E7D32",
    marginBottom: 5,
  },

  localAddress: {
    fontSize: 15,
    color: "#1E88E5",
    textDecorationLine: "underline",
    marginBottom: 5,
  },

  localDetails: {
    fontSize: 14,
    fontStyle: "italic",
    color: "#444",
  },
});