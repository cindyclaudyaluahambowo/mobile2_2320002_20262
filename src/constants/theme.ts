/**
 * Theme Configuration
 * Modern Glassmorphism Style
 * Color Palette: Rose Pink + Lime Green + Mellow White
 */

export const colors = {
  // Primary Colors - Rose Pink
  primary: '#D56989',
  primaryDark: '#B54567',
  primaryLight: '#E58DA8',
  primaryGradientStart: '#D56989',
  primaryGradientEnd: '#B54567',

  // Accent Colors - Lime Green
  accent: '#C2DC80',
  accentDark: '#A8C260',
  accentLight: '#D4E8A0',
  accentGradientStart: '#C2DC80',
  accentGradientEnd: '#A8C260',

  // Neutral Colors
  white: '#FEFDFE',
  neutral: '#F8F9FA',
  background: '#FFF8FA',
  backgroundDark: '#1A1A2E',

  // Text Colors
  textPrimary: '#2D2D2D',
  textSecondary: '#6B6B6B',
  textLight: '#FFFFFF',
  textMuted: '#A0A0A0',

  // Glass Effect
  glassWhite: 'rgba(254, 253, 254, 0.15)',
  glassPink: 'rgba(213, 105, 137, 0.1)',
  glassDark: 'rgba(0, 0, 0, 0.3)',

  // Semantic Colors
  success: '#4CAF50',
  error: '#FF5252',
  warning: '#FFC107',
  info: '#2196F3',

  // Border & Shadow
  border: 'rgba(213, 105, 137, 0.2)',
  borderLight: 'rgba(194, 220, 128, 0.3)',
  shadow: 'rgba(213, 105, 137, 0.3)',
  shadowLight: 'rgba(194, 220, 128, 0.2)',
};

export const gradients = {
  primary: ['#D56989', '#B54567'],
  primaryReverse: ['#B54567', '#D56989'],
  accent: ['#C2DC80', '#A8C260'],
  accentReverse: ['#A8C260', '#C2DC80'],
  pinkMint: ['#D56989', '#C2DC80'],
  pinkToMint: ['#D56989', '#C2DC80'],
  sunset: ['#E58DA8', '#D56989', '#B54567'],
  mesh: ['#D56989', '#E58DA8', '#C2DC80'],
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 40,
};

export const borderRadius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  full: 9999,
};

export const fontSize = {
  xs: 10,
  sm: 12,
  md: 14,
  lg: 16,
  xl: 18,
  xxl: 20,
  xxxl: 24,
  huge: 32,
  massive: 48,
};

export const fontWeight = {
  regular: '400' as const,
  medium: '500' as const,
  semibold: '600' as const,
  bold: '700' as const,
  extrabold: '800' as const,
};

export const shadows = {
  small: {
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  medium: {
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
  },
  large: {
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 16,
    elevation: 8,
  },
  glow: {
    shadowColor: colors.accent,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 12,
    elevation: 6,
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
