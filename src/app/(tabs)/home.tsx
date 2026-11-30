import { homeStyles } from "@/src/styles/homeStyles";
import { Ionicons } from "@expo/vector-icons";
import { router, useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import { ActivityIndicator, Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import theme from "@/src/constants/theme";
import { getAuthSession, UserData } from "@/src/services/authService";

// Colorful menu items with pastel gradients
const MENU_ITEMS = [
  {
    id: 'produk',
    label: 'Produk',
    icon: 'cube' as const,
    route: '/produk',
    gradient: [theme.colors.lavender, theme.colors.palePink],
    iconColor: theme.colors.burgundy,
  },
  {
    id: 'pelanggan',
    label: 'Pelanggan',
    icon: 'people' as const,
    route: null,
    gradient: [theme.colors.peach, theme.colors.cream],
    iconColor: theme.colors.deepRose,
  },
  {
    id: 'supplier',
    label: 'Supplier',
    icon: 'business' as const,
    route: null,
    gradient: [theme.colors.mint, theme.colors.sky],
    iconColor: theme.colors.rose,
  },
  {
    id: 'barang-masuk',
    label: 'Barang Masuk',
    icon: 'arrow-down-circle' as const,
    route: null,
    gradient: [theme.colors.sky, theme.colors.lavender],
    iconColor: theme.colors.dustyPink,
  },
  {
    id: 'barang-keluar',
    label: 'Barang Keluar',
    icon: 'arrow-up-circle' as const,
    route: null,
    gradient: [theme.colors.palePink, theme.colors.peach],
    iconColor: theme.colors.softPink,
  },
];

// Colorful stats with gradients
const STATS_DATA = [
  {
    id: 'products',
    label: 'Total Produk',
    value: '124',
    icon: 'cube' as const,
    gradient: [theme.colors.lavender, '#F5EBFF'],
    iconBg: theme.colors.lavenderDark,
    iconColor: '#7C3AED',
  },
  {
    id: 'transactions',
    label: 'Transaksi',
    value: '48',
    icon: 'receipt' as const,
    gradient: [theme.colors.peach, '#FFF0E6'],
    iconBg: theme.colors.peachDark,
    iconColor: '#EA580C',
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
        {/* Welcome Card - Burgundy Gradient */}
        <View style={homeStyles.welcomeCard}>
          <LinearGradient
            colors={theme.gradients.burgundyDusty}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={homeStyles.welcomeGradient}
          />
          <View style={homeStyles.decorCircle} />
          
          <View style={homeStyles.welcomeContent}>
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
              Kelola operasional minimarket dengan mudah dan efisien
            </Text>
          </View>
        </View>

        {/* Colorful Stats Cards */}
        <View style={homeStyles.infoCardsRow}>
          {STATS_DATA.map((stat) => (
            <View key={stat.id} style={homeStyles.infoCard}>
              <LinearGradient
                colors={stat.gradient}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={homeStyles.infoCardGradient}
              />
              <View style={homeStyles.infoCardContent}>
                <View
                  style={[
                    homeStyles.infoCardIcon,
                    { backgroundColor: stat.iconBg },
                  ]}
                >
                  <Ionicons name={stat.icon} size={22} color={stat.iconColor} />
                </View>
                <Text style={homeStyles.infoCardLabel}>{stat.label}</Text>
                <Text style={homeStyles.infoCardValue}>{stat.value}</Text>
              </View>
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

        {/* Colorful Menu Grid */}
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
              <LinearGradient
                colors={item.gradient}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={homeStyles.menuGradient}
              />
              
              <View style={homeStyles.menuContent}>
                <View style={homeStyles.menuIconContainer}>
                  <Ionicons
                    name={item.icon}
                    size={36}
                    color={item.iconColor}
                  />
                </View>
                <Text style={homeStyles.menuLabel}>{item.label}</Text>
              </View>
            </Pressable>
          ))}
        </View>

        <View style={homeStyles.bottomSpacer} />
      </ScrollView>
    </SafeAreaView>
  );
}
