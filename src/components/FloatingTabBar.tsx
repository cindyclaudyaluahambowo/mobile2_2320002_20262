import React, { useEffect, useRef } from "react";
import { View, Text, Pressable, StyleSheet, Animated, Dimensions } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { router } from "expo-router";
import theme from "@/src/constants/theme";
import type { BottomTabBarProps } from "@react-navigation/bottom-tabs";

const { width } = Dimensions.get("window");
const TAB_WIDTH = width / 5;
const BUBBLE_SIZE = 70;

export default function FloatingTabBar({ state, descriptors, navigation }: BottomTabBarProps) {
  const insets = useSafeAreaInsets();
  const animatedValue = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.spring(animatedValue, {
      toValue: state.index,
      useNativeDriver: true,
      tension: 80,
      friction: 10,
    }).start();
  }, [state.index]);

  const translateX = animatedValue.interpolate({
    inputRange: state.routes.map((_, i) => i),
    outputRange: state.routes.map((_, i) => i * TAB_WIDTH + TAB_WIDTH / 2 - BUBBLE_SIZE / 2),
  });

  return (
    <View style={[styles.container, { paddingBottom: insets.bottom }]}>
      {/* Background Bar with Curve */}
      <View style={styles.barBackground}>
        {/* Animated Floating Bubble with Icon */}
        <Animated.View
          style={[
            styles.floatingBubble,
            {
              transform: [{ translateX }],
            },
          ]}
        >
          <View style={styles.bubbleInner}>
            {/* Active Icon Inside Bubble */}
            {state.routes.map((route, index) => {
              if (state.index !== index) return null;
              
              const getActiveIcon = () => {
                switch (route.name) {
                  case "home": return "home";
                  case "produk": return "cube";
                  case "transaksi": return "cart";
                  case "report": return "stats-chart";
                  case "profil": return "people";
                  default: return "ellipse";
                }
              };

              return (
                <Ionicons
                  key={route.key}
                  name={getActiveIcon() as any}
                  size={32}
                  color="#FFFFFF"
                />
              );
            })}
          </View>
        </Animated.View>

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
                  return "home-outline";
                case "produk":
                  return "cube-outline";
                case "transaksi":
                  return "cart-outline";
                case "report":
                  return "stats-chart-outline";
                case "profil":
                  return "people-outline";
                default:
                  return "ellipse-outline";
              }
            };

            const onPress = () => {
              if (!isFocused) {
                // Use Expo Router for navigation
                router.push(`/(tabs)/${route.name}` as any);
              }
            };

            const onLongPress = () => {
              // Use Expo Router for navigation
              router.push(`/(tabs)/${route.name}` as any);
            };

            return (
              <Pressable
                key={route.key}
                onPress={onPress}
                onLongPress={onLongPress}
                style={styles.tab}
                android_ripple={{ color: theme.colors.primary + "20" }}
              >
                {!isFocused && (
                  <>
                    <View style={styles.iconContainer}>
                      <Ionicons
                        name={getIcon() as any}
                        size={24}
                        color="#6B6B6B"
                      />
                    </View>
                    <Text style={styles.label}>
                      {typeof label === "string" ? label : "Tab"}
                    </Text>
                  </>
                )}
                {isFocused && (
                  <Text style={styles.labelActive}>
                    {typeof label === "string" ? label : "Tab"}
                  </Text>
                )}
              </Pressable>
            );
          })}
        </View>

        {/* Animated Indicator Line */}
        <Animated.View
          style={[
            styles.indicator,
            {
              transform: [
                {
                  translateX: animatedValue.interpolate({
                    inputRange: state.routes.map((_, i) => i),
                    outputRange: state.routes.map((_, i) => i * TAB_WIDTH + TAB_WIDTH / 2 - 25),
                  }),
                },
              ],
            },
          ]}
        />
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
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  barBackground: {
    backgroundColor: "#FFFFFF",
    borderRadius: 30,
    height: 70,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.1,
    shadowRadius: 20,
    elevation: 10,
    overflow: "visible",
    position: "relative",
  },
  tabsContainer: {
    flexDirection: "row",
    height: "100%",
    alignItems: "center",
  },
  tab: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingTop: 8,
  },
  iconContainer: {
    width: 40,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
  },
  iconContainerActive: {
    // Active state handled by bubble
  },
  label: {
    fontSize: 10,
    fontWeight: "600",
    color: "#6B6B6B",
    marginTop: 2,
  },
  labelActive: {
    color: theme.colors.primary,
    fontWeight: "900",
    fontSize: 11,
  },
  
  // Floating Bubble
  floatingBubble: {
    position: "absolute",
    top: -25,
    width: BUBBLE_SIZE,
    height: BUBBLE_SIZE,
    alignItems: "center",
    justifyContent: "center",
    zIndex: 10,
  },
  bubbleInner: {
    width: BUBBLE_SIZE,
    height: BUBBLE_SIZE,
    borderRadius: BUBBLE_SIZE / 2,
    backgroundColor: theme.colors.primary,
    shadowColor: theme.colors.primary,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 20,
    elevation: 15,
    borderWidth: 6,
    borderColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
  },

  // Animated Indicator
  indicator: {
    position: "absolute",
    bottom: 8,
    width: 50,
    height: 4,
    backgroundColor: theme.colors.primary,
    borderRadius: 2,
  },
});
