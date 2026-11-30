import { StyleSheet, Dimensions } from "react-native";
import theme from "@/src/constants/theme";

const { width } = Dimensions.get("window");
const CARD_PADDING = 20;

export const homeStyles = StyleSheet.create({
  // Container
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  scrollContent: {
    padding: 20,
    paddingTop: 12,
    paddingBottom: 100, // Space for bottom navigation
  },

  // Profile Welcome Card - Modern & Elegant
  profileCard: {
    backgroundColor: theme.colors.white,
    borderRadius: 20,
    padding: CARD_PADDING,
    marginBottom: 24,
    shadowColor: theme.colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 3,
    borderWidth: 1,
    borderColor: 'rgba(0, 0, 0, 0.04)',
  },
  
  // Status Badge - Clean & Minimal
  statusBadge: {
    alignSelf: "flex-start",
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: theme.colors.accent + "20",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    marginBottom: 16,
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: theme.colors.accent,
  },
  statusText: {
    fontSize: 11,
    fontWeight: "700",
    color: theme.colors.accent,
    letterSpacing: 0.5,
    textTransform: "uppercase",
  },
  
  // Greeting - Clean Hierarchy
  greetingContainer: {
    marginBottom: 4,
  },
  greetingText: {
    fontSize: 14,
    color: theme.colors.textSecondary,
    fontWeight: "500",
    marginBottom: 4,
  },
  userName: {
    fontSize: 24,
    fontWeight: "900",
    color: theme.colors.textPrimary,
    marginBottom: 8,
    lineHeight: 32,
  },
  userEmail: {
    fontSize: 13,
    color: theme.colors.textMuted,
    fontWeight: "500",
    marginBottom: 12,
  },
  descriptionText: {
    fontSize: 14,
    color: theme.colors.textSecondary,
    fontWeight: "400",
    lineHeight: 20,
  },

  // Section Header
  sectionHeader: {
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: theme.colors.textPrimary,
    marginBottom: 4,
  },
  sectionSubtitle: {
    fontSize: 13,
    color: theme.colors.textSecondary,
    fontWeight: "400",
  },

  // Menu Grid - 2 Columns Responsive
  menuGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 16,
    marginTop: 8,
  },
  
  // Menu Item - Modern Card
  menuItem: {
    width: (width - 56) / 2, // Responsive 2 columns with gap
    backgroundColor: theme.colors.white,
    borderRadius: 16,
    padding: 20,
    alignItems: "center",
    justifyContent: "center",
    aspectRatio: 1,
    shadowColor: theme.colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
    borderWidth: 1,
    borderColor: 'rgba(0, 0, 0, 0.04)',
  },
  
  menuItemPressed: {
    transform: [{ scale: 0.97 }],
    shadowOpacity: 0.03,
    shadowRadius: 4,
    elevation: 1,
  },

  // Icon Container - Clean Circle
  iconContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: theme.colors.primary + "15",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },

  // Menu Label - Clear & Readable
  menuLabel: {
    fontSize: 13,
    fontWeight: "700",
    color: theme.colors.textPrimary,
    textAlign: "center",
    lineHeight: 18,
  },

  // Bottom Spacer
  bottomSpacer: {
    height: 20,
  },
});
