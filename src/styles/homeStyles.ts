import { StyleSheet } from "react-native";
import theme from "@/src/constants/theme";

export const homeStyles = StyleSheet.create({
  // Container
  container: {
    flex: 1,
    backgroundColor: "#FFF8F9",
  },
  gradientBackground: {
    flex: 1,
    width: "100%",
    height: "100%",
  },
  scrollContent: {
    padding: 16,
    paddingTop: 4,
    paddingBottom: 120, // Extra space for floating tab bar
  },

  // Header Section
  headerSection: {
    marginBottom: 12,
  },
  
  // Welcome Card - Solid with 3D Effect (BIGGER)
  welcomeCard: {
    backgroundColor: theme.colors.white,
    borderRadius: 24,
    padding: 20,
    marginBottom: 12,
    shadowColor: theme.colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 12,
    elevation: 6,
    borderWidth: 2,
    borderColor: "rgba(213, 105, 137, 0.1)",
  },
  
  // Status Badge - Vibrant Lime
  statusBadge: {
    alignSelf: "flex-start",
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: theme.colors.accent,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    marginBottom: 10,
    shadowColor: theme.colors.accent,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 3,
  },
  statusBadgeText: {
    fontSize: 9,
    fontWeight: "900",
    color: "#2D2D2D",
    letterSpacing: 0.5,
    textTransform: "uppercase",
  },
  
  // Greeting - Bold & Playful (BIGGER)
  greetingTitle: {
    fontSize: 24,
    fontWeight: "900",
    color: theme.colors.primary,
    marginBottom: 4,
    lineHeight: 30,
  },
  greetingEmoji: {
    fontSize: 24,
  },
  greetingEmail: {
    fontSize: 14,
    color: "#6B6B6B",
    fontWeight: "600",
    marginBottom: 8,
  },
  greetingSubtitle: {
    fontSize: 13,
    color: "#999",
    fontWeight: "500",
    fontStyle: "italic",
  },

  // Menu Card - Clean White (SMALLER)
  menuCard: {
    backgroundColor: theme.colors.white,
    borderRadius: 16,
    padding: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 4,
    borderWidth: 1.5,
    borderColor: "rgba(194, 220, 128, 0.15)",
  },
  
  menuHeader: {
    marginBottom: 10,
  },
  menuSectionTitle: {
    fontSize: 22,
    fontWeight: "900",
    color: "#2D2D2D",
  },
  menuSectionSubtitle: {
    fontSize: 12,
    color: "#6B6B6B",
    fontWeight: "600",
  },

  // Menu Grid - Responsive
  menuGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    justifyContent: "space-between",
  },
  
  menuItem: {
    width: "47%",
    alignItems: "center",
  },
  
  // 3D Button Effect (40% SMALLER)
  menuButton: {
    width: "100%",
    aspectRatio: 1.2,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 6,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
    borderWidth: 2,
    backgroundColor: "#FFF5F7",
    borderColor: theme.colors.primary,
    shadowColor: theme.colors.primary,
  },
  
  menuButtonPressed: {
    transform: [{ scale: 0.96 }, { translateY: 1 }],
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 2,
    elevation: 1,
  },

  // Icon Backgrounds - All same style
  iconBgPink: {},
  iconBgLime: {},
  iconBgWhite: {},
  iconBgCream: {},
  iconBgPeach: {},

  // Menu Label - Bold (BIGGER)
  menuLabel: {
    fontSize: 11,
    fontWeight: "800",
    color: "#2D2D2D",
    textAlign: "center",
  },

  // Decorative Blobs - Organic Shapes
  decorativeBlob1: {
    position: "absolute",
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: "rgba(194, 220, 128, 0.1)",
    top: -50,
    right: -40,
    transform: [{ scaleX: 1.3 }],
  },
  decorativeBlob2: {
    position: "absolute",
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: "rgba(213, 105, 137, 0.08)",
    bottom: 200,
    left: -50,
    transform: [{ scaleY: 1.4 }],
  },
  decorativeBlob3: {
    position: "absolute",
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: "rgba(255, 253, 254, 0.25)",
    top: 300,
    right: -20,
  },
});
