import { StyleSheet, Dimensions } from "react-native";
import theme from "@/src/constants/theme";

const { width, height } = Dimensions.get("window");

/**
 * PINK PREMIUM AUTH STYLES
 * Modern, Elegant, Clean Design with Soft Pink Gradients
 */

export const authStyles = StyleSheet.create({
  // === CONTAINER & BACKGROUND ===
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  gradientBackground: {
    flex: 1,
    width: "100%",
    height: "100%",
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: "center",
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.xxl * 2,
  },

  // === DECORATIVE ELEMENTS ===
  decorativeBlob1: {
    position: "absolute",
    width: 320,
    height: 320,
    borderRadius: 160,
    backgroundColor: theme.colors.softPink + '20',
    top: -120,
    right: -100,
    opacity: 0.5,
  },
  decorativeBlob2: {
    position: "absolute",
    width: 240,
    height: 240,
    borderRadius: 120,
    backgroundColor: theme.colors.blushPink + '15',
    bottom: -80,
    left: -70,
    opacity: 0.4,
  },

  // === HEADER SECTION ===
  headerSection: {
    marginBottom: theme.spacing.xxl * 2,
    alignItems: "flex-start",
  },
  brandMark: {
    marginBottom: theme.spacing.lg,
  },
  logoContainer: {
    width: 68,
    height: 68,
    borderRadius: theme.borderRadius.base,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: theme.spacing.base,
    ...theme.shadows.pink,
  },
  logoText: {
    fontSize: 28,
    fontWeight: theme.fontWeight.black,
    color: theme.colors.textOnPink,
  },
  brandDot: {
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: theme.colors.primary,
    marginBottom: theme.spacing.base,
    ...theme.shadows.sm,
  },
  headerTitle: {
    fontSize: theme.fontSize.massive,
    fontWeight: theme.fontWeight.black,
    color: theme.colors.textPrimary,
    marginBottom: theme.spacing.sm,
    letterSpacing: -1,
    lineHeight: 42,
  },
  headerSubtitle: {
    fontSize: theme.fontSize.md,
    color: theme.colors.textSecondary,
    fontWeight: theme.fontWeight.medium,
    lineHeight: 24,
  },

  // === FORM CONTAINER ===
  formContainer: {
    marginBottom: theme.spacing.xl,
  },

  // === FORM GROUP ===
  formGroup: {
    marginBottom: theme.spacing.lg,
  },
  formLabel: {
    fontSize: theme.fontSize.sm,
    fontWeight: theme.fontWeight.bold,
    color: theme.colors.textPrimary,
    marginBottom: theme.spacing.sm,
    letterSpacing: 0.3,
    textTransform: "uppercase",
  },

  // === INPUT CONTAINER - Pink Focused State ===
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: theme.colors.cardBg,
    borderRadius: theme.borderRadius.base,
    paddingHorizontal: theme.spacing.base,
    height: 60,
    borderWidth: 2,
    borderColor: theme.colors.border,
    ...theme.shadows.sm,
  },
  inputContainerFocused: {
    borderColor: theme.colors.primary,
    borderWidth: 2,
    backgroundColor: theme.colors.cardBg,
    ...theme.shadows.pink,
  },
  textInput: {
    flex: 1,
    fontSize: theme.fontSize.base,
    color: theme.colors.textPrimary,
    fontWeight: theme.fontWeight.semibold,
  },
  eyeToggle: {
    padding: theme.spacing.sm,
    marginLeft: theme.spacing.sm,
  },

  // === PRIMARY BUTTON - Pink Gradient ===
  buttonPrimary: {
    borderRadius: theme.borderRadius.base,
    height: 60,
    alignItems: "center",
    justifyContent: "center",
    marginTop: theme.spacing.sm,
    backgroundColor: theme.colors.primary,
    ...theme.shadows.pinkStrong,
  },
  buttonPrimaryPressed: {
    transform: [{ scale: 0.98 }],
    opacity: 0.9,
  },
  buttonPrimaryDisabled: {
    opacity: 0.6,
  },
  buttonPrimaryText: {
    fontSize: theme.fontSize.md,
    fontWeight: theme.fontWeight.black,
    color: theme.colors.textOnPink,
    letterSpacing: 0.5,
    textTransform: "uppercase",
  },

  // === LOADING STATE ===
  loadingContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: theme.spacing.md,
  },

  // === FOOTER LINKS ===
  footerContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: theme.spacing.xl,
    gap: theme.spacing.xs,
  },
  footerText: {
    fontSize: theme.fontSize.base,
    color: theme.colors.textSecondary,
    fontWeight: theme.fontWeight.medium,
  },
  footerLink: {
    fontSize: theme.fontSize.base,
    fontWeight: theme.fontWeight.black,
    color: theme.colors.primary,
  },

  // === ERROR MESSAGE ===
  errorContainer: {
    backgroundColor: theme.colors.errorBg,
    borderRadius: theme.borderRadius.sm,
    padding: theme.spacing.base,
    marginBottom: theme.spacing.base,
    borderLeftWidth: 4,
    borderLeftColor: theme.colors.error,
  },
  errorText: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.error,
    fontWeight: theme.fontWeight.semibold,
    lineHeight: 20,
  },

  // === SUCCESS BADGE ===
  successBadge: {
    backgroundColor: theme.colors.successBg,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.xs,
    borderRadius: theme.borderRadius.xs,
    alignSelf: "flex-start",
    marginBottom: theme.spacing.base,
    borderWidth: 1,
    borderColor: theme.colors.success,
  },
  successBadgeText: {
    fontSize: theme.fontSize.xs,
    fontWeight: theme.fontWeight.black,
    color: theme.colors.success,
    letterSpacing: 1,
    textTransform: "uppercase",
  },
});
