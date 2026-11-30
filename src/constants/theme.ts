/**
 * Light Premium Theme
 * Soft Pink + Burgundy Palette
 * Bright, Clean, Elegant
 */

export const colors = {
  // Primary - Burgundy Spectrum (For accents only)
  burgundy: '#4B0F1E',          // Primary brand - buttons, active states
  darkWine: '#6D1D32',          // Hover states
  rose: '#8E2B44',              // Secondary actions
  dustyPink: '#B23C59',         // Highlights
  softPink: '#E07A94',          // Light accents
  lightPink: '#F7D6DC',         // Subtle backgrounds
  
  // Backgrounds - Light & Warm
  background: '#FFF9F8',        // Main background - warm white
  cardBg: '#FFFFFF',            // Card background - pure white
  cardAlt: '#FFF1F3',           // Alternative card - soft pink
  surface: '#FEFEFE',           // Surface white
  
  // Borders - Soft & Light
  border: '#F0E2E5',            // Main border - soft pink gray
  borderLight: '#F8F0F2',       // Very light border
  divider: '#F5EBED',           // Divider line
  
  // Text - High Contrast on Light
  textPrimary: '#292529',       // Dark charcoal - main text
  textSecondary: '#89858A',     // Muted gray - secondary text
  textTertiary: '#B8B5B9',      // Light gray - tertiary text
  textOnBurgundy: '#FFFFFF',    // White text on burgundy
  
  // Semantic - Soft Pastels
  success: '#7FB685',           // Soft green
  successBg: '#F0F9F1',         // Light green background
  warning: '#F4B860',           // Soft amber
  warningBg: '#FFF8E8',         // Light amber background
  error: '#E57373',             // Soft red
  errorBg: '#FFF0F0',           // Light red background
  info: '#64B5F6',              // Soft blue
  infoBg: '#F0F7FF',            // Light blue background
  
  // Shadows - Very Soft
  shadow: 'rgba(75, 15, 30, 0.04)',     // Very light burgundy shadow
  shadowMedium: 'rgba(75, 15, 30, 0.06)', // Light shadow
  shadowDark: 'rgba(75, 15, 30, 0.08)',   // Medium shadow
};

export const gradients = {
  burgundyRose: ['#4B0F1E', '#8E2B44'],
  rosePink: ['#8E2B44', '#B23C59'],
  pinkSoft: ['#B23C59', '#E07A94'],
  softLight: ['#E07A94', '#F7D6DC'],
  warmWhite: ['#FFFFFF', '#FFF9F8'],
  pinkWhite: ['#FFF1F3', '#FFFFFF'],
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  base: 16,
  lg: 20,
  xl: 24,
  xxl: 32,
};

export const borderRadius = {
  sm: 12,
  base: 16,
  md: 20,
  lg: 24,
  xl: 26,
  xxl: 32,
  full: 9999,
};

export const fontSize = {
  xs: 10,
  sm: 12,
  base: 14,
  md: 16,
  lg: 18,
  xl: 20,
  xxl: 24,
  xxxl: 28,
  huge: 32,
};

export const fontWeight = {
  regular: '400' as const,
  medium: '500' as const,
  semibold: '600' as const,
  bold: '700' as const,
  extrabold: '800' as const,
  black: '900' as const,
};

// Soft shadows for light theme
export const shadows = {
  xs: {
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 1,
    shadowRadius: 2,
    elevation: 1,
  },
  sm: {
    shadowColor: colors.shadowMedium,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 4,
    elevation: 2,
  },
  md: {
    shadowColor: colors.shadowMedium,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 1,
    shadowRadius: 6,
    elevation: 3,
  },
  lg: {
    shadowColor: colors.shadowDark,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 8,
    elevation: 4,
  },
};

export const theme = {
  colors,
  gradients,
  spacing,
  borderRadius,
  fontSize,
  fontWeight,
  shadows,
};

export default theme;
