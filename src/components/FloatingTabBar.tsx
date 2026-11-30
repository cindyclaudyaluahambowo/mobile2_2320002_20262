import React, { useRef } from "react";
import { View, Text, Pressable, StyleSheet, Animated } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { router } from "expo-router";
import theme from "@/src/constants/theme";

export default function FloatingTabBar({ state, descriptors }: any) {
  const insets = useSafeAreaInsets();
  
  const scaleValues = useRef(
    state.routes.map(() => new Animated.Value(1))
  ).current;

  const handlePressIn = (index: number) => {
    Animated.spring(scaleValues[index], {
      toValue: 0.88,
      useNativeDriver: true,
      tension: 200,
      friction: 8,
    }).start();
  };

  const handlePressOut = (index: number) => {
    Animated.spring(scaleValues[index], {
      toValue: 1,
      useNativeDriver: true,
      tension: 200,
      friction: 8,
    }).start();
  };

  return (
    <View style={[styles.container, { paddingBottom: insets.bottom }]}>
      <View style={styles.barBackground}>
        <View style={styles.tabsContainer}>
          {state.routes.map((route: any, index: number) => {
            const { options } = descriptors[route.key];
            const label = options.tabBarLabel !== undefined
              ? options.tabBarLabel
              : options.title !== undefined
              ? options.title
              : route.name;

            const isFocused = state.index === index;

            const getIcon = () => {
              switch (route.name) {
                case "home":
                  return isFocused ? "home" : "home-outline";
                case "produk":
                  return isFocused ? "cube" : "cube-outline";
                case "transaksi":
                  return isFocused ? "cart" : "cart-outline";
                case "report":
                  return isFocused ? "stats-chart" : "stats-chart-outline";
                case "profil":
                  return isFocused ? "person" : "person-outline";
                default:
                  return "ellipse-outline";
              }
            };

            const onPress = () => {
              if (!isFocused) {
                router.push(`/(tabs)/${route.name}` as any);
              }
            };

            return (
              <Animated.View
                key={route.key}
                style={[
                  styles.tab,
                  { transform: [{ scale: scaleValues[index] }] }
                ]}
              >
                <Pressable
                  onPress={onPress}
                  onPressIn={() => handlePressIn(index)}
                  onPressOut={() => handlePressOut(index)}
                  style={styles.tabButton}
                >
                  {isFocused ? (
                    <View style={styles.activeTab}>
                      <View style={styles.activeIndicator} />
                      <View style={styles.activeIconContainer}>
                        <Ionicons
                          name={getIcon() as any}
                          size={24}
                          color={theme.colors.primary}
                        />
                      </View>
                      <Text style={styles.labelActive}>
                        {typeof label === "string" ? label : "Tab"}
                      </Text>
                    </View>
                  ) : (
                    <View style={styles.inactiveTab}>
                      <Ionicons
                        name={getIcon() as any}
                        size={24}
                        color={theme.colors.textTertiary}
                      />
                      <Text style={styles.label}>
                        {typeof label === "string" ? label : "Tab"}
                      </Text>
                    </View>
                  )}
                </Pressable>
              </Animated.View>
            );
          })}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: theme.spacing.base,
    paddingTop: theme.spacing.sm,
  },
  barBackground: {
    backgroundColor: theme.colors.cardBg,
    borderRadius: theme.borderRadius.lg,
    height: 70,
    ...theme.shadows.lg,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  tabsContainer: {
    flexDirection: "row",
    height: "100%",
    alignItems: "center",
    justifyContent: "space-around",
  },
  tab: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  tabButton: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: theme.spacing.sm,
    width: "100%",
  },
  
  // === ACTIVE TAB - PINK THEME ===
  activeTab: {
    alignItems: "center",
    justifyContent: "center",
    gap: theme.spacing.xs,
  },
  activeIndicator: {
    position: 'absolute',
    top: -10,
    width: 32,
    height: 3,
    borderRadius: theme.borderRadius.full,
    backgroundColor: theme.colors.primary,
  },
  activeIconContainer: {
    width: 48,
    height: 48,
    borderRadius: theme.borderRadius.sm,
    backgroundColor: theme.colors.primary + '15',
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1.5,
    borderColor: theme.colors.primary + '30',
    ...theme.shadows.sm,
  },
  labelActive: {
    fontSize: theme.fontSize.xs,
    fontWeight: theme.fontWeight.black,
    color: theme.colors.primary,
    marginTop: 2,
  },

  // === INACTIVE TAB - GRAY ===
  inactiveTab: {
    alignItems: "center",
    justifyContent: "center",
    gap: theme.spacing.xs,
  },
  label: {
    fontSize: theme.fontSize.xs,
    fontWeight: theme.fontWeight.semibold,
    color: theme.colors.textTertiary,
    marginTop: 2,
  },
});

