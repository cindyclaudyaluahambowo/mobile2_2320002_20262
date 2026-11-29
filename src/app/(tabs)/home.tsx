import { homeStyles } from "@/src/styles/homeStyles";
import { Ionicons } from "@expo/vector-icons";
import { router, useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import { ActivityIndicator, Alert, Animated, Pressable, ScrollView, Text, View } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { SafeAreaView } from "react-native-safe-area-context";
import theme from "@/src/constants/theme";
import { getAuthSession, UserData } from "@/src/services/authService";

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

  const handleMenuPress = (menuName: string, targetRoute?: string) => {
    if (targetRoute) {
      router.push(targetRoute as never);
    } else {
      Alert.alert(
        menuName,
        `Fitur ${menuName} siap dikembangkan pada tahapan modul berikutnya.`
      );
    }
  };

  if (loading) {
    return (
      <View style={homeStyles.container}>
        <LinearGradient
          colors={["#FFF8F9", "#FFFEF5", "#F8FFF5"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={{ flex: 1, justifyContent: "center", alignItems: "center" }}
        >
          <ActivityIndicator size="large" color={theme.colors.primary} />
        </LinearGradient>
      </View>
    );
  }

  return (
    <View style={homeStyles.container}>
      <LinearGradient
        colors={["#FFF8F9", "#FFFEF5", "#F8FFF5"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={homeStyles.gradientBackground}
      >
        {/* Decorative Organic Blobs */}
        <View style={homeStyles.decorativeBlob1} />
        <View style={homeStyles.decorativeBlob2} />
        <View style={homeStyles.decorativeBlob3} />

        <SafeAreaView style={{ flex: 1 }} edges={["top"]}>
          <ScrollView
            contentContainerStyle={homeStyles.scrollContent}
            showsVerticalScrollIndicator={false}
          >
            <View style={homeStyles.headerSection}>
              {/* Welcome Card */}
              <View style={homeStyles.welcomeCard}>
                <View style={homeStyles.statusBadge}>
                  <Ionicons name="checkmark-circle" size={14} color="#2D2D2D" />
                  <Text style={homeStyles.statusBadgeText}>Online</Text>
                </View>
                
                <Text style={homeStyles.greetingTitle}>
                  Halo, {user?.name || "Pengguna"}!{" "}
                  <Text style={homeStyles.greetingEmoji}>👋</Text>
                </Text>
                
                <Text style={homeStyles.greetingEmail}>
                  {user?.email || "user@example.com"}
                </Text>

                <Text style={homeStyles.greetingSubtitle}>
                  Kelola minimarket dengan mudah
                </Text>
              </View>
            </View>

            {/* Menu Card */}
            <View style={homeStyles.menuCard}>
              <View style={homeStyles.menuHeader}>
                <Text style={homeStyles.menuSectionTitle}>Menu Utama</Text>
              </View>

              <View style={homeStyles.menuGrid}>
                {/* Produk - Pink */}
                <View style={homeStyles.menuItem}>
                  <Pressable
                    style={({ pressed }) => [
                      homeStyles.menuButton,
                      pressed && homeStyles.menuButtonPressed,
                    ]}
                    onPress={() => handleMenuPress("Produk", "/produk")}
                  >
                    <Ionicons name="cube" size={28} color={theme.colors.primary} />
                  </Pressable>
                  <Text style={homeStyles.menuLabel}>Produk</Text>
                </View>

                {/* Pelanggan - Pink */}
                <View style={homeStyles.menuItem}>
                  <Pressable
                    style={({ pressed }) => [
                      homeStyles.menuButton,
                      pressed && homeStyles.menuButtonPressed,
                    ]}
                    onPress={() => handleMenuPress("Pelanggan")}
                  >
                    <Ionicons name="people" size={28} color={theme.colors.primary} />
                  </Pressable>
                  <Text style={homeStyles.menuLabel}>Pelanggan</Text>
                </View>

                {/* Supplier - Pink */}
                <View style={homeStyles.menuItem}>
                  <Pressable
                    style={({ pressed }) => [
                      homeStyles.menuButton,
                      pressed && homeStyles.menuButtonPressed,
                    ]}
                    onPress={() => handleMenuPress("Supplier")}
                  >
                    <Ionicons name="business" size={28} color={theme.colors.primary} />
                  </Pressable>
                  <Text style={homeStyles.menuLabel}>Supplier</Text>
                </View>

                {/* Barang Masuk - Pink */}
                <View style={homeStyles.menuItem}>
                  <Pressable
                    style={({ pressed }) => [
                      homeStyles.menuButton,
                      pressed && homeStyles.menuButtonPressed,
                    ]}
                    onPress={() => handleMenuPress("Barang Masuk")}
                  >
                    <Ionicons name="download" size={28} color={theme.colors.primary} />
                  </Pressable>
                  <Text style={homeStyles.menuLabel}>Barang Masuk</Text>
                </View>

                {/* Barang Keluar - Pink */}
                <View style={homeStyles.menuItem}>
                  <Pressable
                    style={({ pressed }) => [
                      homeStyles.menuButton,
                      pressed && homeStyles.menuButtonPressed,
                    ]}
                    onPress={() => handleMenuPress("Barang Keluar")}
                  >
                    <Ionicons name="share" size={28} color={theme.colors.primary} />
                  </Pressable>
                  <Text style={homeStyles.menuLabel}>Barang Keluar</Text>
                </View>
              </View>
            </View>
          </ScrollView>
        </SafeAreaView>
      </LinearGradient>
    </View>
  );
}
