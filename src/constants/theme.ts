/**
 * Theme Configuration
 * Modern Glassmorphism Style
 * Color Palette: Rose Pink + Lime Green + Mellow White
 */

export const colors = {
  // Primary Colors - Dusty Pink / Soft Rose (More Elegant)
  primary: '#D4A5A5',          // Dusty rose pink - elegant & modern
  primaryDark: '#B88B8B',       // Darker dusty pink
  primaryLight: '#E6C4C4',      // Lighter dusty pink
  primaryGradientStart: '#D4A5A5',
  primaryGradientEnd: '#E6C4C4',

  // Accent Colors - Soft Mint Green (Complementary)
  accent: '#A5C9A1',            // Soft mint green
  accentDark: '#8DB189',        // Darker mint
  accentLight: '#C4DEC1',       // Lighter mint
  accentGradientStart: '#A5C9A1',
  accentGradientEnd: '#C4DEC1',

  // Neutral Colors - Warm & Clean
  white: '#FFFFFF',             // Pure white for cards
  neutral: '#FAFAFA',           // Very light warm gray
  background: '#FFF9F9',        // Very light warm pink background
  backgroundDark: '#1A1A2E',

  // Text Colors - High Contrast for Readability
  textPrimary: '#2C2C2C',       // Dark charcoal
  textSecondary: '#666666',     // Medium gray
  textLight: '#FFFFFF',
  textMuted: '#999999',         // Light gray

  // Glass Effect
  glassWhite: 'rgba(255, 255, 255, 0.95)',
  glassPink: 'rgba(212, 165, 165, 0.1)',
  glassDark: 'rgba(0, 0, 0, 0.3)',

  // Semantic Colors
  success: '#A5C9A1',           // Soft green
  error: '#E5A5A5',             // Soft red
  warning: '#E5C9A5',           // Soft orange
  info: '#A5C4E5',              // Soft blue

  // Border & Shadow - Subtle & Elegant
  border: 'rgba(212, 165, 165, 0.15)',
  borderLight: 'rgba(165, 201, 161, 0.15)',
  shadow: 'rgba(44, 44, 44, 0.08)',
  shadowLight: 'rgba(44, 44, 44, 0.04)',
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
