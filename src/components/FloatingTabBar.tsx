import React, { useRef } from "react";
import { View, Text, Pressable, StyleSheet, Animated } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { router } from "expo-router";
import theme from "@/src/constants/theme";
import type { BottomTabBarProps } from "@react-navigation/bottom-tabs";

export default function FloatingTabBar({ state, descriptors }: BottomTabBarProps) {
  const insets = useSafeAreaInsets();
  
  // Animation values for each tab (scale effect on press)
  const scaleValues = useRef(
    state.routes.map(() => new Animated.Value(1))
  ).current;

  const handlePressIn = (index: number) => {
    Animated.spring(scaleValues[index], {
      toValue: 0.85,
      useNativeDriver: true,
      tension: 150,
      friction: 7,
    }).start();
  };

  const handlePressOut = (index: number) => {
    Animated.spring(scaleValues[index], {
      toValue: 1,
      useNativeDriver: true,
      tension: 150,
      friction: 7,
    }).start();
  };

  return (
    <View style={[styles.container, { paddingBottom: insets.bottom }]}>
      {/* Background Bar */}
      <View style={styles.barBackground}>
        {/* Tabs */}
        <View style={styles.tabsContainer}>
          {state.routes.map((route, index) => {
            const { options } = descriptors[route.key];
            const label = options.tabBarLabel !== undefined
              ? options.tabBarLabel
              : options.title !== undefined
              ? options.title
              : route.name;

            const isFocused = state.index === index;

            // Icon mapping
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
                  return isFocused ? "people" : "people-outline";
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
                  android_ripple={{ color: theme.colors.primary + "20", radius: 30 }}
                >
                  {/* Active State: Pink Circle with White Icon */}
                  {isFocused ? (
                    <View style={styles.activeTab}>
                      <View style={styles.activeCircle}>
                        <Ionicons
                          name={getIcon() as any}
                          size={24}
                          color="#FFFFFF"
                        />
                      </View>
                      <Text style={styles.labelActive}>
                        {typeof label === "string" ? label : "Tab"}
                      </Text>
                    </View>
                  ) : (
                    /* Inactive State: Gray Icon + Text */
                    <View style={styles.inactiveTab}>
                      <Ionicons
                        name={getIcon() as any}
                        size={24}
                        color="#9CA3AF"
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
    paddingHorizontal: 16,
    paddingTop: 10,
  },
  barBackground: {
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    height: 70,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.1,
    shadowRadius: 20,
    elevation: 10,
    overflow: "visible",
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
    paddingVertical: 8,
    width: "100%",
  },
  
  // Active Tab Styles
  activeTab: {
    alignItems: "center",
    justifyContent: "center",
    gap: 4,
  },
  activeCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: theme.colors.primary,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: theme.colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  labelActive: {
    fontSize: 11,
    fontWeight: "900",
    color: theme.colors.primary,
    marginTop: 2,
  },

  // Inactive Tab Styles
  inactiveTab: {
    alignItems: "center",
    justifyContent: "center",
    gap: 4,
  },
  label: {
    fontSize: 10,
    fontWeight: "600",
    color: "#9CA3AF",
    marginTop: 2,
  },
});
