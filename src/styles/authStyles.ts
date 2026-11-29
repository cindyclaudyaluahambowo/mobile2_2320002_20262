import { StyleSheet, Dimensions } from "react-native";
import theme from "@/src/constants/theme";

const { width, height } = Dimensions.get("window");

export const authStyles = StyleSheet.create({
  // Container & Background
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
    flexGrow: 1,
    justifyContent: "center",
    paddingHorizontal: 24,
    paddingVertical: 48,
  },

  // Header Section - Minimalist
  headerSection: {
    marginBottom: 48,
  },
  brandMark: {
    marginBottom: 24,
  },
  brandDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: theme.colors.primary,
    marginBottom: 16,
  },
  headerTitle: {
    fontSize: 42,
    fontWeight: "900",
    color: "#1A1A1A",
    marginBottom: 8,
    letterSpacing: -1,
    lineHeight: 48,
  },
  headerSubtitle: {
    fontSize: 16,
    color: "#6B6B6B",
    fontWeight: "500",
    lineHeight: 24,
  },

  // Form Container - Clean
  formContainer: {
    marginBottom: 32,
  },

  // Form Group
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

  // Input Container - Modern
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    paddingHorizontal: 20,
    height: 60,
    borderWidth: 2,
    borderColor: "rgba(0, 0, 0, 0.06)",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.03,
    shadowRadius: 8,
    elevation: 1,
  },
  inputContainerFocused: {
    borderColor: theme.colors.primary,
    borderWidth: 2,
    shadowColor: theme.colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 3,
  },
  textInput: {
    flex: 1,
    fontSize: 16,
    color: "#1A1A1A",
    fontWeight: "600",
  },
  eyeToggle: {
    padding: 8,
    marginLeft: 8,
  },

  // Button Primary
  buttonPrimary: {
    backgroundColor: theme.colors.primary,
    borderRadius: 16,
    height: 60,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 8,
    shadowColor: theme.colors.primary,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 8,
  },
  buttonPrimaryPressed: {
    backgroundColor: theme.colors.primaryDark,
    transform: [{ scale: 0.98 }],
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
  },
  buttonPrimaryDisabled: {
    opacity: 0.5,
  },
  buttonPrimaryText: {
    fontSize: 17,
    fontWeight: "800",
    color: "#FFFFFF",
    letterSpacing: 0.5,
  },

  // Loading
  loadingContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },

  // Footer Link
  footerContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 32,
    gap: 6,
  },
  footerText: {
    fontSize: 15,
    color: "#6B6B6B",
    fontWeight: "500",
  },
  footerLink: {
    fontSize: 15,
    fontWeight: "800",
    color: theme.colors.primary,
  },

  // Error Message - Clean
  errorContainer: {
    backgroundColor: "#FFF1F0",
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
    borderLeftWidth: 4,
    borderLeftColor: "#FF4D4F",
  },
  errorText: {
    fontSize: 14,
    color: "#CF1322",
    fontWeight: "600",
    lineHeight: 20,
  },

  // Success Badge (for Register)
  successBadge: {
    backgroundColor: theme.colors.accent,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    alignSelf: "flex-start",
    marginBottom: 16,
  },
  successBadgeText: {
    fontSize: 11,
    fontWeight: "900",
    color: "#2D2D2D",
    letterSpacing: 1,
    textTransform: "uppercase",
  },

  // Decorative Blobs - Subtle
  decorativeBlob1: {
    position: "absolute",
    width: 300,
    height: 300,
    borderRadius: 150,
    backgroundColor: "rgba(213, 105, 137, 0.08)",
    top: -100,
    right: -80,
    opacity: 0.6,
  },
  decorativeBlob2: {
    position: "absolute",
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: "rgba(194, 220, 128, 0.08)",
    bottom: -60,
    left: -50,
    opacity: 0.6,
  },
});
