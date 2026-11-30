import { homeStyles } from "@/src/styles/homeStyles";
import { Ionicons } from "@expo/vector-icons";
import { router, useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import { ActivityIndicator, Alert, Animated, Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import theme from "@/src/constants/theme";
import { getAuthSession, UserData } from "@/src/services/authService";

// Menu data with modern icons
const MENU_ITEMS = [
  { 
    id: 'produk', 
    label: 'Produk', 
    icon: 'cube-outline' as const,
    route: '/produk' 
  },
  { 
    id: 'pelanggan', 
    label: 'Pelanggan', 
    icon: 'people-outline' as const,
    route: null 
  },
  { 
    id: 'supplier', 
    label: 'Supplier', 
    icon: 'business-outline' as const,
    route: null 
  },
  { 
    id: 'barang-masuk', 
    label: 'Barang Masuk', 
    icon: 'arrow-down-circle-outline' as const,
    route: null 
  },
  { 
    id: 'barang-keluar', 
    label: 'Barang Keluar', 
    icon: 'arrow-up-circle-outline' as const,
    route: null 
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
      Alert.alert(
        menuLabel,
        `Fitur ${menuLabel} sedang dalam pengembangan dan akan segera tersedia.`,
        [{ text: "OK", style: "default" }]
      );
    }
  };

  if (loading) {
    return (
      <View style={homeStyles.container}>
        <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
          <ActivityIndicator size="large" color={theme.colors.primary} />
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
        {/* Profile Welcome Card */}
        <View style={homeStyles.profileCard}>
          {/* Status Badge */}
          <View style={homeStyles.statusBadge}>
            <View style={homeStyles.statusDot} />
            <Text style={homeStyles.statusText}>Online</Text>
          </View>

          {/* Greeting */}
          <View style={homeStyles.greetingContainer}>
            <Text style={homeStyles.greetingText}>Halo,</Text>
            <Text style={homeStyles.userName} numberOfLines={2}>
              {user?.name || "Pengguna"}
            </Text>
            <Text style={homeStyles.userEmail} numberOfLines={1}>
              {user?.email || "user@example.com"}
            </Text>
            <Text style={homeStyles.descriptionText}>
              Kelola minimarket dengan mudah
            </Text>
          </View>
        </View>

        {/* Section Header */}
        <View style={homeStyles.sectionHeader}>
          <Text style={homeStyles.sectionTitle}>Menu Utama</Text>
          <Text style={homeStyles.sectionSubtitle}>
            Pilih menu untuk memulai
          </Text>
        </View>

        {/* Menu Grid */}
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
              <View style={homeStyles.iconContainer}>
                <Ionicons
                  name={item.icon}
                  size={28}
                  color={theme.colors.primary}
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
