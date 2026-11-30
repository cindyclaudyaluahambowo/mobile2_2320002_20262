import { homeStyles } from "@/src/styles/homeStyles";
import { Ionicons } from "@expo/vector-icons";
import { router, useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import { ActivityIndicator, Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import theme from "@/src/constants/theme";
import { getAuthSession, UserData } from "@/src/services/authService";

// Menu items with modern configuration
const MENU_ITEMS = [
  {
    id: 'produk',
    label: 'Produk',
    icon: 'cube-outline' as const,
    route: '/produk',
    gradient: [theme.colors.burgundy, theme.colors.darkWine],
    iconBg: theme.colors.burgundy + '15',
    iconColor: theme.colors.burgundy,
  },
  {
    id: 'pelanggan',
    label: 'Pelanggan',
    icon: 'people-outline' as const,
    route: null,
    gradient: [theme.colors.rose, theme.colors.dustyPink],
    iconBg: theme.colors.rose + '15',
    iconColor: theme.colors.rose,
  },
  {
    id: 'supplier',
    label: 'Supplier',
    icon: 'business-outline' as const,
    route: null,
    gradient: [theme.colors.dustyPink, theme.colors.softPink],
    iconBg: theme.colors.dustyPink + '15',
    iconColor: theme.colors.dustyPink,
  },
  {
    id: 'barang-masuk',
    label: 'Barang Masuk',
    icon: 'arrow-down-circle-outline' as const,
    route: null,
    gradient: [theme.colors.softPink, theme.colors.lightPink],
    iconBg: theme.colors.softPink + '15',
    iconColor: theme.colors.softPink,
  },
  {
    id: 'barang-keluar',
    label: 'Barang Keluar',
    icon: 'arrow-up-circle-outline' as const,
    route: null,
    gradient: [theme.colors.deepRose, theme.colors.rose],
    iconBg: theme.colors.deepRose + '15',
    iconColor: theme.colors.deepRose,
  },
];

// Dummy stats data (replace with real data when available)
const STATS_DATA = [
  {
    id: 'products',
    label: 'Produk',
    value: '124',
    icon: 'cube' as const,
    iconBg: theme.colors.burgundy + '15',
    iconColor: theme.colors.burgundy,
  },
  {
    id: 'transactions',
    label: 'Transaksi',
    value: '48',
    icon: 'receipt' as const,
    iconBg: theme.colors.rose + '15',
    iconColor: theme.colors.rose,
  },
];

export default function HomeScreen() {
  const [user, setUser] = useState<UserData | null>(null);
  const [loading, setLoading] = useState(true);

  const loadUserData = useCallback(async () => {
    try {
      const session = await getAuthSession();
      if (session?.user) {
        setUser(session.user);
      } else {
        router.replace("/login");
      }
    } catch {
      router.replace("/login");
    } finally {
      setLoading(false);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadUserData();
    }, [loadUserData]),
  );

  const handleMenuPress = (menuLabel: string, targetRoute: string | null) => {
    if (targetRoute) {
      router.push(targetRoute as any);
    } else {
      // Alert replaced with console for cleaner UX
      console.log(`${menuLabel} - Feature in development`);
      // You can add a toast notification here instead
    }
  };

  if (loading) {
    return (
      <View style={homeStyles.container}>
        <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
          <ActivityIndicator size="large" color={theme.colors.burgundy} />
        </View>
      </View>
    );
  }

  return (
    <SafeAreaView style={homeStyles.container} edges={["top"]}>
      <ScrollView
        contentContainerStyle={homeStyles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Welcome Section - Light Card */}
        <View style={homeStyles.welcomeCard}>
          {/* Status Badge */}
          <View style={homeStyles.statusBadge}>
            <View style={homeStyles.statusDot} />
            <Text style={homeStyles.statusText}>Online</Text>
          </View>

          {/* Greeting */}
          <Text style={homeStyles.greetingLabel}>Selamat Datang,</Text>
          <Text style={homeStyles.userName} numberOfLines={2}>
            {user?.name || "Pengguna"}
          </Text>
          <Text style={homeStyles.userEmail} numberOfLines={1}>
            {user?.email || "user@example.com"}
          </Text>
          <Text style={homeStyles.welcomeDescription}>
            Kelola operasional minimarket Anda dengan mudah dan efisien
          </Text>
        </View>

        {/* Info Cards - Quick Stats */}
        <View style={homeStyles.infoCardsRow}>
          {STATS_DATA.map((stat) => (
            <View key={stat.id} style={homeStyles.infoCard}>
              <View
                style={[
                  homeStyles.infoCardIcon,
                  { backgroundColor: stat.iconBg },
                ]}
              >
                <Ionicons name={stat.icon} size={20} color={stat.iconColor} />
              </View>
              <Text style={homeStyles.infoCardLabel}>{stat.label}</Text>
              <Text style={homeStyles.infoCardValue}>{stat.value}</Text>
            </View>
          ))}
        </View>

        {/* Section Header */}
        <View style={homeStyles.sectionHeader}>
          <Text style={homeStyles.sectionTitle}>Menu Utama</Text>
          <Text style={homeStyles.sectionSubtitle}>
            Pilih menu untuk memulai aktivitas
          </Text>
        </View>

        {/* Menu Grid - Light Cards */}
        <View style={homeStyles.menuGrid}>
          {MENU_ITEMS.map((item) => (
            <Pressable
              key={item.id}
              style={({ pressed }) => [
                homeStyles.menuItem,
                pressed && homeStyles.menuItemPressed,
              ]}
              onPress={() => handleMenuPress(item.label, item.route)}
            >
              {/* Icon Container */}
              <View
                style={[
                  homeStyles.menuIconContainer,
                  {
                    backgroundColor: item.iconBg,
                    borderColor: item.iconColor + '30',
                  },
                ]}
              >
                <Ionicons
                  name={item.icon}
                  size={32}
                  color={item.iconColor}
                />
              </View>

              {/* Label */}
              <Text style={homeStyles.menuLabel}>{item.label}</Text>
            </Pressable>
          ))}
        </View>

        {/* Bottom Spacer */}
        <View style={homeStyles.bottomSpacer} />
      </ScrollView>
    </SafeAreaView>
  );
}
