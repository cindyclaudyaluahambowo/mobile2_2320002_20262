import { StyleSheet } from "react-native";
import theme from "@/src/constants/theme";

export const tabNavColors = {
  active: theme.colors.primary,
  inactive: "#A0A0A0",
  headerBg: "#FFF8F9",
  headerTint: "#1A1A1A",
  surface: "#FFFFFF",
  border: "rgba(0, 0, 0, 0.06)",
};

export const tabStyles = StyleSheet.create({
  // Tab Bar - Clean
  tabBar: {
    backgroundColor: "#FFFFFF",
    borderTopWidth: 1,
    borderTopColor: "rgba(0, 0, 0, 0.06)",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 8,
    height: 64,
    paddingBottom: 8,
  },
  tabBarItem: {
    paddingTop: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  tabBarLabel: {
    fontSize: 11,
    fontWeight: "700",
    marginTop: 4,
    letterSpacing: 0.3,
  },
  iconContainer: {
    width: 32,
    height: 32,
    alignItems: "center",
    justifyContent: "center",
  },

  // Header
  headerStyle: {
    backgroundColor: "#FFF8F9",
    borderBottomWidth: 0,
    elevation: 0,
    shadowOpacity: 0,
  },
  headerTitleStyle: {
    fontWeight: "900",
    fontSize: 20,
    color: "#1A1A1A",
    letterSpacing: -0.5,
  },

  // Screen Container
  screenContainer: {
    flex: 1,
    backgroundColor: "#FFF8F9",
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 120, // Extra space for floating tab bar
  },

  // Profile Header Card
  profileHeaderCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    padding: 28,
    alignItems: "center",
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 16,
    elevation: 4,
    borderWidth: 1,
    borderColor: "rgba(0, 0, 0, 0.04)",
  },

  // Profile Avatar
  profileAvatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: "#F5F5F5",
    borderWidth: 4,
    borderColor: theme.colors.primary,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
    overflow: "hidden",
    position: "relative",
  },
  profileAvatarImage: {
    width: "100%",
    height: "100%",
  },
  avatarOverlayLoading: {
    position: "absolute",
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    alignItems: "center",
    justifyContent: "center",
  },

  // Profile Name & Email
  profileName: {
    fontSize: 24,
    fontWeight: "900",
    color: "#1A1A1A",
    marginBottom: 4,
    letterSpacing: -0.5,
  },
  profileEmail: {
    fontSize: 14,
    color: "#6B6B6B",
    fontWeight: "600",
  },

  // Photo Actions
  photoActionRow: {
    flexDirection: "row",
    gap: 12,
    marginTop: 20,
    width: "100%",
  },
  photoActionButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    backgroundColor: "#F5F5F5",
    borderWidth: 1,
    borderColor: "rgba(0, 0, 0, 0.08)",
    borderRadius: 12,
    height: 48,
  },
  photoActionButtonText: {
    fontSize: 13,
    fontWeight: "700",
    color: "#2D2D2D",
  },
  photoHintText: {
    fontSize: 11,
    color: "#A0A0A0",
    marginTop: 12,
    textAlign: "center",
  },

  // Segment Control
  segmentContainer: {
    flexDirection: "row",
    backgroundColor: "#F5F5F5",
    borderRadius: 12,
    padding: 4,
    gap: 4,
    marginBottom: 20,
  },
  segmentButton: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    height: 44,
    borderRadius: 8,
  },
  segmentButtonActive: {
    backgroundColor: "#FFFFFF",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  segmentText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#6B6B6B",
  },
  segmentTextActive: {
    color: theme.colors.primary,
    fontWeight: "900",
  },

  // Card
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    padding: 24,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 16,
    elevation: 4,
    borderWidth: 1,
    borderColor: "rgba(0, 0, 0, 0.04)",
  },

  // Form
  formGroup: {
    marginBottom: 20,
  },
  formLabel: {
    fontSize: 13,
    fontWeight: "700",
    color: "#2D2D2D",
    marginBottom: 10,
    letterSpacing: 0.3,
    textTransform: "uppercase",
  },
  inputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F8F8F8",
    borderWidth: 1,
    borderColor: "rgba(0, 0, 0, 0.08)",
    borderRadius: 12,
    paddingHorizontal: 16,
    height: 56,
  },
  textInput: {
    flex: 1,
    fontSize: 15,
    color: "#1A1A1A",
    fontWeight: "600",
  },
  eyeToggle: {
    paddingLeft: 12,
    paddingVertical: 8,
  },

  // Save Button
  saveButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    backgroundColor: theme.colors.primary,
    borderRadius: 12,
    height: 56,
    marginTop: 8,
    shadowColor: theme.colors.primary,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.25,
    shadowRadius: 12,
    elevation: 6,
  },
  saveButtonDisabled: {
    opacity: 0.6,
  },
  saveButtonText: {
    fontSize: 16,
    fontWeight: "800",
    color: "#FFFFFF",
    letterSpacing: 0.5,
  },

  // Logout Button
  logoutButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    backgroundColor: "#FFF1F0",
    borderWidth: 1,
    borderColor: "rgba(255, 77, 79, 0.2)",
    borderRadius: 12,
    height: 56,
    marginTop: 8,
  },
  logoutButtonText: {
    fontSize: 16,
    fontWeight: "800",
    color: "#CF1322",
  },
});
