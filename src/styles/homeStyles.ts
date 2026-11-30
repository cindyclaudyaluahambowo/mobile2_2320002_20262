import { StyleSheet, Dimensions } from "react-native";
import theme from "@/src/constants/theme";

const { width } = Dimensions.get("window");
const MENU_WIDTH = (width - theme.spacing.base * 3 - theme.spacing.base) / 2;

export const homeStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  scrollContent: {
    padding: theme.spacing.base,
    paddingBottom: 100,
  },

  // Welcome Card - Gradient Header
  welcomeCard: {
    borderRadius: theme.borderRadius.xl,
    padding: theme.spacing.xl,
    marginBottom: theme.spacing.lg,
    ...theme.shadows.md,
    overflow: 'hidden',
    position: 'relative',
  },
  welcomeGradient: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  welcomeContent: {
    position: 'relative',
    zIndex: 1,
  },
  
  // Decorative circle
  decorCircle: {
    position: 'absolute',
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    top: -20,
    right: -20,
  },
  
  // Status Badge - Success Green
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

  // Greeting - White text on gradient
  greetingLabel: {
    fontSize: theme.fontSize.base,
    fontWeight: theme.fontWeight.medium,
    color: theme.colors.textOnDark,
    opacity: 0.95,
    marginBottom: theme.spacing.xs,
  },
  userName: {
    fontSize: theme.fontSize.huge,
    fontWeight: theme.fontWeight.black,
    color: theme.colors.textOnDark,
    marginBottom: theme.spacing.sm,
    lineHeight: 40,
  },
  userEmail: {
    fontSize: theme.fontSize.sm,
    fontWeight: theme.fontWeight.medium,
    color: theme.colors.textOnDark,
    opacity: 0.9,
    marginBottom: theme.spacing.base,
  },
  welcomeDescription: {
    fontSize: theme.fontSize.base,
    fontWeight: theme.fontWeight.regular,
    color: theme.colors.textOnDark,
    opacity: 0.9,
    lineHeight: 22,
  },

  // Colorful Info Cards - Pastel backgrounds
  infoCardsRow: {
    flexDirection: 'row',
    gap: theme.spacing.base,
    marginBottom: theme.spacing.lg,
  },
  infoCard: {
    flex: 1,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.base + 4,
    ...theme.shadows.sm,
    position: 'relative',
    overflow: 'hidden',
  },
  infoCardGradient: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  infoCardContent: {
    position: 'relative',
    zIndex: 1,
  },
  infoCardIcon: {
    width: 48,
    height: 48,
    borderRadius: theme.borderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: theme.spacing.md,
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
    fontSize: theme.fontSize.xxl,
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

  // Colorful Menu Cards
  menuGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: theme.spacing.base,
  },
  
  menuItem: {
    width: MENU_WIDTH,
    aspectRatio: 1.1,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.base,
    alignItems: 'center',
    justifyContent: 'center',
    ...theme.shadows.sm,
    position: 'relative',
    overflow: 'hidden',
  },
  menuItemPressed: {
    transform: [{ scale: 0.96 }],
    opacity: 0.9,
  },
  menuGradient: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  menuContent: {
    position: 'relative',
    zIndex: 1,
    alignItems: 'center',
  },

  // Large colored icon containers
  menuIconContainer: {
    width: 68,
    height: 68,
    borderRadius: 34,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: theme.spacing.md,
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    ...theme.shadows.xs,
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
