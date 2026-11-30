import React from 'react';
import { View } from 'react-native';
import Svg, { Path, Circle, Rect, G, Defs, LinearGradient as SvgLinearGradient, Stop } from 'react-native-svg';
import theme from '@/src/constants/theme';

interface MyMartLogoProps {
  size?: number;
  variant?: 'full' | 'icon' | 'text';
}

/**
 * MyMart Logo Component
 * Original SVG design combining letter M with minimarket management symbol
 * Colors: Pink spectrum (#CC5671 to #B23C59)
 */
export default function MyMartLogo({ size = 80, variant = 'full' }: MyMartLogoProps) {
  if (variant === 'icon') {
    return (
      <Svg width={size} height={size} viewBox="0 0 100 100">
        <Defs>
          <SvgLinearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <Stop offset="0%" stopColor={theme.colors.rosePink} stopOpacity="1" />
            <Stop offset="100%" stopColor={theme.colors.deepPink} stopOpacity="1" />
          </SvgLinearGradient>
        </Defs>
        
        {/* Background Circle */}
        <Circle cx="50" cy="50" r="45" fill="url(#logoGradient)" />
        
        {/* Letter M - Stylized */}
        <Path
          d="M 25 35 L 25 65 L 30 65 L 30 42 L 42 55 L 50 48 L 58 55 L 70 42 L 70 65 L 75 65 L 75 35 L 65 35 L 50 50 L 35 35 Z"
          fill="#FFFFFF"
        />
        
        {/* Shopping Cart Symbol (Integrated) */}
        <Circle cx="40" cy="30" r="2.5" fill="#FFFFFF" opacity="0.8" />
        <Circle cx="60" cy="30" r="2.5" fill="#FFFFFF" opacity="0.8" />
      </Svg>
    );
  }

  if (variant === 'text') {
    return (
      <Svg width={size * 2} height={size * 0.4} viewBox="0 0 200 40">
        <Defs>
          <SvgLinearGradient id="textGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <Stop offset="0%" stopColor={theme.colors.rosePink} stopOpacity="1" />
            <Stop offset="100%" stopColor={theme.colors.deepPink} stopOpacity="1" />
          </SvgLinearGradient>
        </Defs>
        
        {/* MyMart Text */}
        <Path
          d="M 10 10 L 10 30 L 15 30 L 15 18 L 22 26 L 28 20 L 34 26 L 40 18 L 40 30 L 45 30 L 45 10 L 38 10 L 28 20 L 18 10 Z"
          fill="url(#textGradient)"
        />
        {/* Additional letter styling would go here */}
      </Svg>
    );
  }

  // Full logo with icon and text
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
      <Svg width={size} height={size} viewBox="0 0 100 100">
        <Defs>
          <SvgLinearGradient id="fullLogoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <Stop offset="0%" stopColor={theme.colors.rosePink} stopOpacity="1" />
            <Stop offset="100%" stopColor={theme.colors.deepPink} stopOpacity="1" />
          </SvgLinearGradient>
        </Defs>
        
        {/* Rounded Square Background */}
        <Rect x="5" y="5" width="90" height="90" rx="20" fill="url(#fullLogoGradient)" />
        
        {/* Letter M - Bold & Modern */}
        <Path
          d="M 20 30 L 20 70 L 28 70 L 28 45 L 42 60 L 50 52 L 58 60 L 72 45 L 72 70 L 80 70 L 80 30 L 68 30 L 50 50 L 32 30 Z"
          fill="#FFFFFF"
        />
        
        {/* Minimarket Shelf Lines (Abstract) */}
        <Rect x="35" y="25" width="30" height="2" rx="1" fill="#FFFFFF" opacity="0.6" />
        <Rect x="35" y="72" width="30" height="2" rx="1" fill="#FFFFFF" opacity="0.6" />
      </Svg>
    </View>
  );
}
