/**
 * Premium Colorful Theme
 * Burgundy + Dusty Pink + Pastel Accents
 * Soft UI with Visual Depth
 */

export const colors = {
  // Primary Burgundy Spectrum
  burgundy: '#4B0F1E',
  darkWine: '#6D1D32',
  deepRose: '#8E2B44',
  rose: '#B23C59',
  dustyPink: '#CC5671',
  softPink: '#E07A94',
  lightPink: '#F7D6DC',
  palePink: '#FFF1F3',
  
  // Aliases for compatibility
  primary: '#4B0F1E',
  accent: '#A5C9A1',
  neutral: '#FFF9F8',
  
  // Pastel Accent Colors - for colorful cards
  lavender: '#E6D5F0',
  lavenderDark: '#D4B8E8',
  peach: '#FFE4D6',
  peachDark: '#FFD4BA',
  mint: '#D4F0E0',
  mintDark: '#B8E6CC',
  cream: '#FFF8E8',
  creamDark: '#FFEFD0',
  sky: '#E0F2FE',
  skyDark: '#BAE6FD',
  
  // Backgrounds
  background: '#FFF9F8',
  cardBg: '#FFFFFF',
  cardAlt: '#FFF1F3',
  surface: '#FEFEFE',
  
  // Borders
  border: '#F0E2E5',
  borderLight: '#F8F0F2',
  divider: '#F5EBED',
  
  // Text
  textPrimary: '#292529',
  textSecondary: '#89858A',
  textTertiary: '#B8B5B9',
  textOnDark: '#FFFFFF',
  textOnBurgundy: '#FFFFFF',
  
  // Semantic
  success: '#7FB685',
  successBg: '#E8F5E9',
  warning: '#F4B860',
  warningBg: '#FFF8E1',
  error: '#E57373',
  errorBg: '#FFEBEE',
  info: '#64B5F6',
  infoBg: '#E3F2FD',
  
  // Shadows - Soft & Layered
  shadow: 'rgba(75, 15, 30, 0.08)',
  shadowMedium: 'rgba(75, 15, 30, 0.12)',
  shadowDark: 'rgba(75, 15, 30, 0.16)',
  shadowSoft: 'rgba(0, 0, 0, 0.06)',
};

export const gradients = {
  // Burgundy gradients
  burgundyWine: ['#4B0F1E', '#6D1D32'],
  wineRose: ['#6D1D32', '#8E2B44'],
  burgundyDusty: ['#4B0F1E', '#CC5671'],
  
  // Pink gradients
  roseDusty: ['#B23C59', '#CC5671'],
  dustySoft: ['#CC5671', '#E07A94'],
  pinkLight: ['#E07A94', '#F7D6DC'],
  palePink: ['#F7D6DC', '#FFF1F3'],
  
  // Pastel gradients for colorful cards
  lavenderSoft: ['#E6D5F0', '#F5EBFF'],
  peachSoft: ['#FFE4D6', '#FFF0E6'],
  mintSoft: ['#D4F0E0', '#E8F7F0'],
  creamSoft: ['#FFF8E8', '#FFFDF5'],
  skySoft: ['#E0F2FE', '#F0F9FF'],
  
  // Combined gradients
  sunset: ['#E07A94', '#FFE4D6'],
  ocean: ['#D4F0E0', '#E0F2FE'],
  warm: ['#FFF8E8', '#FFF1F3'],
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
  xs: 8,
  sm: 12,
  base: 16,
  md: 20,
  lg: 24,
  xl: 28,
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
  massive: 36,
};

export const fontWeight = {
  regular: '400' as const,
  medium: '500' as const,
  semibold: '600' as const,
  bold: '700' as const,
  extrabold: '800' as const,
  black: '900' as const,
};

// Enhanced shadows for depth
export const shadows = {
  xs: {
    shadowColor: colors.shadowSoft,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 1,
    shadowRadius: 2,
    elevation: 1,
  },
  sm: {
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 6,
    elevation: 2,
  },
  md: {
    shadowColor: colors.shadowMedium,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 10,
    elevation: 3,
  },
  lg: {
    shadowColor: colors.shadowDark,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 1,
    shadowRadius: 14,
    elevation: 5,
  },
  xl: {
    shadowColor: colors.shadowDark,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 1,
    shadowRadius: 20,
    elevation: 7,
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
