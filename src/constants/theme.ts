/**
 * PINK PREMIUM DESIGN SYSTEM
 * Soft Pink to Deep Pink Spectrum
 * Modern, Elegant, Colorful UI with Visual Depth
 */

export const colors = {
  // === PINK SPECTRUM (Primary Colors) ===
  // Baby Pink - Lightest shade for subtle backgrounds
  babyPink: '#FFF0F3',
  
  // Soft Pink - Light shade for cards and sections
  softPink: '#F7D6DC',
  
  // Blush Pink - Medium light for highlights
  blushPink: '#EBA7B7',
  
  // Dusty Pink - Medium shade for accents
  dustyPink: '#E07A94',
  
  // Rose Pink - Medium dark for primary actions
  rosePink: '#CC5671',
  
  // Deep Pink - Darkest shade for emphasis
  deepPink: '#B23C59',
  
  // === ALIASES FOR EASY USE ===
  primary: '#CC5671',        // Rose Pink - Main brand color
  primaryDark: '#B23C59',    // Deep Pink - Darker variant
  primaryLight: '#E07A94',   // Dusty Pink - Lighter variant
  accent: '#EBA7B7',         // Blush Pink - Accent color
  
  // === BACKGROUNDS ===
  background: '#FFF9F8',     // Warm white background
  cardBg: '#FFFFFF',         // Pure white for cards
  cardAlt: '#FFF0F3',        // Baby pink for alternate cards
  surface: '#FEFEFE',        // Slight off-white
  
  // === BORDERS & DIVIDERS ===
  border: '#F7D6DC',         // Soft pink borders
  borderLight: '#FFF0F3',    // Very light borders
  divider: '#F7D6DC',        // Divider lines
  
  // === TEXT COLORS ===
  textPrimary: '#30252A',    // Main text (dark charcoal)
  textSecondary: '#898187',  // Secondary text (gray)
  textTertiary: '#B8B5B9',   // Tertiary text (light gray)
  textOnPink: '#FFFFFF',     // White text on pink backgrounds
  textOnDark: '#FFFFFF',     // White text on dark
  
  // === SEMANTIC COLORS (Pink-tinted) ===
  success: '#8FA98F',        // Muted green success
  successBg: '#F0F5F0',      // Light success bg
  warning: '#F4B860',        // Warm warning
  warningBg: '#FFF8E1',      // Light warning bg
  error: '#E57373',          // Soft error red
  errorBg: '#FFEBEE',        // Light error bg
  info: '#B8A7D6',           // Purple-pink info
  infoBg: '#F5F0FF',         // Light info bg
  
  // === SHADOW COLORS ===
  shadow: 'rgba(204, 86, 113, 0.08)',       // Rose pink shadow
  shadowMedium: 'rgba(204, 86, 113, 0.12)', // Medium shadow
  shadowDark: 'rgba(204, 86, 113, 0.16)',   // Dark shadow
  shadowSoft: 'rgba(0, 0, 0, 0.04)',        // Very soft shadow
  
  // === STATUS COLORS (Pink spectrum) ===
  statusLow: '#FFF0F3',      // Baby pink - Low priority
  statusMedium: '#F7D6DC',   // Soft pink - Medium priority
  statusHigh: '#EBA7B7',     // Blush pink - High priority
  statusCritical: '#CC5671', // Rose pink - Critical
};

export const gradients = {
  // === PINK GRADIENTS ===
  // Light to Medium
  babyToSoft: ['#FFF0F3', '#F7D6DC'],
  softToBlush: ['#F7D6DC', '#EBA7B7'],
  blushToDusty: ['#EBA7B7', '#E07A94'],
  
  // Medium to Dark
  dustyToRose: ['#E07A94', '#CC5671'],
  roseToDeep: ['#CC5671', '#B23C59'],
  
  // Wide spectrum
  lightPink: ['#FFF0F3', '#EBA7B7'],
  mediumPink: ['#EBA7B7', '#CC5671'],
  darkPink: ['#CC5671', '#B23C59'],
  
  // Full spectrum (light to dark)
  pinkSpectrum: ['#FFF0F3', '#F7D6DC', '#EBA7B7', '#E07A94', '#CC5671'],
  
  // Soft gradient for backgrounds
  softBg: ['#FFF9F8', '#FFF0F3'],
  warmBg: ['#FFF9F8', '#FFFEF5'],
  
  // Primary gradients for buttons and headers
  primary: ['#CC5671', '#B23C59'],
  primaryReverse: ['#B23C59', '#CC5671'],
  primaryLight: ['#E07A94', '#CC5671'],
  
  // Card gradients
  card1: ['#FFF0F3', '#F7D6DC'],
  card2: ['#F7D6DC', '#EBA7B7'],
  card3: ['#EBA7B7', '#E07A94'],
  card4: ['#E07A94', '#CC5671'],
  
  // Overlay gradients
  overlay: ['rgba(255, 240, 243, 0.95)', 'rgba(247, 214, 220, 0.95)'],
  overlayDark: ['rgba(204, 86, 113, 0.9)', 'rgba(178, 60, 89, 0.9)'],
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

// Enhanced shadows for depth (pink-tinted)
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
  
  // Colored shadows for special elements
  pink: {
    shadowColor: '#CC5671',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 4,
  },
  pinkStrong: {
    shadowColor: '#CC5671',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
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
