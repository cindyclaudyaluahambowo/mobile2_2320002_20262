import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated, Easing } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import theme from '@/src/constants/theme';

/**
 * Interactive Branding Component for Login Screen
 * Features: Dashboard stats, barcode, charts, floating animations
 */
export default function InteractiveBranding() {
  // Animation values
  const floatAnim1 = useRef(new Animated.Value(0)).current;
  const floatAnim2 = useRef(new Animated.Value(0)).current;
  const floatAnim3 = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const rotateAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Floating animation for cards
    Animated.loop(
      Animated.sequence([
        Animated.timing(floatAnim1, {
          toValue: -10,
          duration: 2000,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(floatAnim1, {
          toValue: 0,
          duration: 2000,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ])
    ).start();

    Animated.loop(
      Animated.sequence([
        Animated.timing(floatAnim2, {
          toValue: -15,
          duration: 2500,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(floatAnim2, {
          toValue: 0,
          duration: 2500,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ])
    ).start();

    Animated.loop(
      Animated.sequence([
        Animated.timing(floatAnim3, {
          toValue: -12,
          duration: 2200,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(floatAnim3, {
          toValue: 0,
          duration: 2200,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ])
    ).start();

    // Pulse animation
    Animated.loop(
      Animated.sequence([
        Animated.timing(scaleAnim, {
          toValue: 1.05,
          duration: 1500,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(scaleAnim, {
          toValue: 1,
          duration: 1500,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ])
    ).start();

    // Rotation animation
    Animated.loop(
      Animated.timing(rotateAnim, {
        toValue: 1,
        duration: 20000,
        easing: Easing.linear,
        useNativeDriver: true,
      })
    ).start();
  }, []);

  const spin = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  return (
    <View style={styles.container}>
      {/* Main Title */}
      <View style={styles.titleContainer}>
        <Text style={styles.mainTitle}>MyMart</Text>
        <Text style={styles.subtitle}>Sistem Manajemen Minimarket</Text>
      </View>

      {/* Interactive Cards Grid */}
      <View style={styles.cardsContainer}>
        {/* Dashboard Stats Card - Floating */}
        <Animated.View style={[styles.card, { transform: [{ translateY: floatAnim1 }] }]}>
          <LinearGradient
            colors={[theme.colors.softPink, theme.colors.blushPink]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.cardGradient}
          >
            <View style={styles.cardHeader}>
              <View style={[styles.iconContainer, { backgroundColor: '#FFFFFF40' }]}>
                <Ionicons name="stats-chart" size={20} color="#FFFFFF" />
              </View>
              <Text style={styles.cardTitle}>Dashboard</Text>
            </View>
            <Text style={styles.cardValue}>Rp 12.5M</Text>
            <Text style={styles.cardLabel}>Penjualan Bulan Ini</Text>
            
            {/* Mini chart bars */}
            <View style={styles.miniChart}>
              {[40, 65, 50, 80, 70].map((height, index) => (
                <View
                  key={index}
                  style={[styles.chartBar, { height: `${height}%` }]}
                />
              ))}
            </View>
          </LinearGradient>
        </Animated.View>

        {/* Stock Info Card - Floating */}
        <Animated.View style={[styles.card, { transform: [{ translateY: floatAnim2 }] }]}>
          <LinearGradient
            colors={[theme.colors.dustyPink, theme.colors.rosePink]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.cardGradient}
          >
            <View style={styles.cardHeader}>
              <View style={[styles.iconContainer, { backgroundColor: '#FFFFFF40' }]}>
                <Ionicons name="cube" size={20} color="#FFFFFF" />
              </View>
              <Text style={styles.cardTitle}>Stok Barang</Text>
            </View>
            <Text style={styles.cardValue}>324</Text>
            <Text style={styles.cardLabel}>Produk Tersedia</Text>
            
            {/* Product dots */}
            <View style={styles.productDots}>
              {[1, 2, 3, 4, 5, 6].map((_, index) => (
                <Animated.View
                  key={index}
                  style={[
                    styles.productDot,
                    {
                      transform: [{ scale: scaleAnim }],
                      opacity: 0.8,
                    },
                  ]}
                />
              ))}
            </View>
          </LinearGradient>
        </Animated.View>

        {/* Barcode Scanner Card - Floating */}
        <Animated.View style={[styles.card, styles.cardWide, { transform: [{ translateY: floatAnim3 }] }]}>
          <LinearGradient
            colors={[theme.colors.blushPink, theme.colors.softPink]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={[styles.cardGradient, { flexDirection: 'row', alignItems: 'center' }]}
          >
            <Animated.View style={{ transform: [{ rotate: spin }] }}>
              <View style={[styles.iconContainerLarge, { backgroundColor: '#FFFFFF50' }]}>
                <Ionicons name="scan" size={32} color="#FFFFFF" />
              </View>
            </Animated.View>
            <View style={{ flex: 1, marginLeft: 16 }}>
              <Text style={styles.cardTitle}>Barcode Scanner</Text>
              <Text style={styles.cardLabel}>Kelola Produk Cepat</Text>
            </View>
            {/* Barcode lines */}
            <View style={styles.barcodeLines}>
              {[1, 2, 3, 4, 5].map((_, index) => (
                <View key={index} style={styles.barcodeLine} />
              ))}
            </View>
          </LinearGradient>
        </Animated.View>

        {/* Transaction Summary Card */}
        <Animated.View style={[styles.card, { transform: [{ scale: scaleAnim }] }]}>
          <LinearGradient
            colors={[theme.colors.rosePink, theme.colors.deepPink]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.cardGradient}
          >
            <View style={styles.cardHeader}>
              <View style={[styles.iconContainer, { backgroundColor: '#FFFFFF40' }]}>
                <Ionicons name="receipt" size={20} color="#FFFFFF" />
              </View>
              <Text style={styles.cardTitle}>Transaksi</Text>
            </View>
            <Text style={styles.cardValue}>148</Text>
            <Text style={styles.cardLabel}>Transaksi Hari Ini</Text>
            
            {/* Transaction indicators */}
            <View style={styles.transactionDots}>
              <View style={[styles.transactionDot, { backgroundColor: '#FFFFFF80' }]} />
              <View style={[styles.transactionDot, { backgroundColor: '#FFFFFF60' }]} />
              <View style={[styles.transactionDot, { backgroundColor: '#FFFFFF40' }]} />
            </View>
          </LinearGradient>
        </Animated.View>
      </View>

      {/* Bottom Features List */}
      <View style={styles.featuresList}>
        <FeatureItem icon="basket" text="Kelola Produk" />
        <FeatureItem icon="people" text="Data Pelanggan" />
        <FeatureItem icon="analytics" text="Laporan Real-time" />
      </View>
    </View>
  );
}

function FeatureItem({ icon, text }: { icon: any; text: string }) {
  return (
    <View style={styles.featureItem}>
      <View style={styles.featureIcon}>
        <Ionicons name={icon} size={16} color={theme.colors.rosePink} />
      </View>
      <Text style={styles.featureText}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
  },
  titleContainer: {
    marginBottom: 32,
  },
  mainTitle: {
    fontSize: 42,
    fontWeight: '900',
    color: theme.colors.deepPink,
    marginBottom: 8,
    letterSpacing: -1,
  },
  subtitle: {
    fontSize: 16,
    fontWeight: '600',
    color: theme.colors.textSecondary,
    letterSpacing: 0.5,
  },
  cardsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 32,
  },
  card: {
    width: '48%',
    borderRadius: 16,
    overflow: 'hidden',
    ...theme.shadows.md,
  },
  cardWide: {
    width: '100%',
  },
  cardGradient: {
    padding: 16,
    minHeight: 140,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    gap: 8,
  },
  iconContainer: {
    width: 32,
    height: 32,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconContainerLarge: {
    width: 60,
    height: 60,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: '#FFFFFF',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  cardValue: {
    fontSize: 28,
    fontWeight: '900',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  cardLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: '#FFFFFFCC',
  },
  miniChart: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 4,
    height: 30,
    marginTop: 12,
  },
  chartBar: {
    flex: 1,
    backgroundColor: '#FFFFFF50',
    borderRadius: 2,
  },
  productDots: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginTop: 12,
  },
  productDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#FFFFFF60',
  },
  barcodeLines: {
    flexDirection: 'row',
    gap: 2,
    alignItems: 'center',
  },
  barcodeLine: {
    width: 2,
    height: 24,
    backgroundColor: '#FFFFFF80',
    borderRadius: 1,
  },
  transactionDots: {
    flexDirection: 'row',
    gap: 6,
    marginTop: 12,
  },
  transactionDot: {
    width: 32,
    height: 4,
    borderRadius: 2,
  },
  featuresList: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingTop: 24,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
  },
  featureItem: {
    alignItems: 'center',
    gap: 8,
  },
  featureIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: theme.colors.babyPink,
    alignItems: 'center',
    justifyContent: 'center',
  },
  featureText: {
    fontSize: 11,
    fontWeight: '600',
    color: theme.colors.textSecondary,
    textAlign: 'center',
  },
});
