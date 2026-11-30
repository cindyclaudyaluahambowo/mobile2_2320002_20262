import { StyleSheet, Dimensions } from "react-native";
import theme from "@/src/constants/theme";

const { width } = Dimensions.get("window");
const MENU_WIDTH = (width - theme.spacing.base * 3 - theme.spacing.md * 2) / 2;

export const homeStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  scrollContent: {
    padding: theme.spacing.base,
    paddingBottom: 100,
  },

  // Welcome Card - Light & Elegant
  welcomeCard: {
    backgroundColor: theme.colors.cardBg,
    borderRadius: theme.borderRadius.xl,
    padding: theme.spacing.xl,
    marginBottom: theme.spacing.lg,
    ...theme.shadows.sm,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  
  // Status Badge - Soft Green
  statusBadge: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.xs,
    backgroundColor: theme.colors.successBg,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.xs + 2,
    borderRadius: theme.borderRadius.full,
    marginBottom: theme.spacing.base,
    borderWidth: 1,
    borderColor: theme.colors.success + '20',
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: theme.colors.success,
  },
  statusText: {
    fontSize: theme.fontSize.xs,
    fontWeight: theme.fontWeight.bold,
    color: theme.colors.success,
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },

  // Greeting - Clear Hierarchy
  greetingLabel: {
    fontSize: theme.fontSize.base,
    fontWeight: theme.fontWeight.medium,
    color: theme.colors.textSecondary,
    marginBottom: theme.spacing.xs,
  },
  userName: {
    fontSize: theme.fontSize.xxxl,
    fontWeight: theme.fontWeight.black,
    color: theme.colors.burgundy,
    marginBottom: theme.spacing.sm,
    lineHeight: 36,
  },
  userEmail: {
    fontSize: theme.fontSize.sm,
    fontWeight: theme.fontWeight.medium,
    color: theme.colors.textSecondary,
    marginBottom: theme.spacing.base,
  },
  welcomeDescription: {
    fontSize: theme.fontSize.base,
    fontWeight: theme.fontWeight.regular,
    color: theme.colors.textSecondary,
    lineHeight: 22,
  },

  // Info Cards - Soft Pastels
  infoCardsRow: {
    flexDirection: 'row',
    gap: theme.spacing.md,
    marginBottom: theme.spacing.lg,
  },
  infoCard: {
    flex: 1,
    backgroundColor: theme.colors.cardBg,
    borderRadius: theme.borderRadius.base,
    padding: theme.spacing.base,
    ...theme.shadows.xs,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  infoCardIcon: {
    width: 40,
    height: 40,
    borderRadius: theme.borderRadius.sm,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: theme.spacing.sm,
  },
  infoCardLabel: {
    fontSize: theme.fontSize.xs,
    fontWeight: theme.fontWeight.semibold,
    color: theme.colors.textSecondary,
    marginBottom: theme.spacing.xs,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  infoCardValue: {
    fontSize: theme.fontSize.xl,
    fontWeight: theme.fontWeight.black,
    color: theme.colors.textPrimary,
  },

  // Section Header
  sectionHeader: {
    marginBottom: theme.spacing.base,
  },
  sectionTitle: {
    fontSize: theme.fontSize.lg,
    fontWeight: theme.fontWeight.bold,
    color: theme.colors.textPrimary,
    marginBottom: theme.spacing.xs,
  },
  sectionSubtitle: {
    fontSize: theme.fontSize.sm,
    fontWeight: theme.fontWeight.regular,
    color: theme.colors.textSecondary,
  },

  // Menu Grid - Light Cards
  menuGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: theme.spacing.md,
  },
  
  menuItem: {
    width: MENU_WIDTH,
    aspectRatio: 1,
    backgroundColor: theme.colors.cardBg,
    borderRadius: theme.borderRadius.md,
    padding: theme.spacing.base,
    alignItems: 'center',
    justifyContent: 'center',
    ...theme.shadows.xs,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  menuItemPressed: {
    transform: [{ scale: 0.96 }],
    opacity: 0.9,
  },

  // Icon Container - Soft Colored Circles
  menuIconContainer: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: theme.spacing.md,
    borderWidth: 1,
  },

  menuLabel: {
    fontSize: theme.fontSize.sm,
    fontWeight: theme.fontWeight.bold,
    color: theme.colors.textPrimary,
    textAlign: 'center',
  },

  bottomSpacer: {
    height: theme.spacing.lg,
  },
});
