import { tabNavColors, tabStyles } from "@/src/styles/tabStyles";
import { Tabs } from "expo-router";
import FloatingTabBar from "@/src/components/FloatingTabBar";

export default function TabsLayout() {
  return (
    <Tabs
      tabBar={(props) => <FloatingTabBar {...props} />}
      screenOptions={{
        headerStyle: tabStyles.headerStyle,
        headerTintColor: tabNavColors.headerTint,
        headerTitleStyle: tabStyles.headerTitleStyle,
        headerShadowVisible: false,
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          headerShown: false,
          tabBarLabel: "Home",
        }}
      />
      <Tabs.Screen
        name="produk"
        options={{
          title: "Katalog Produk",
          tabBarLabel: "Produk",
        }}
      />
      <Tabs.Screen
        name="transaksi"
        options={{
          title: "Transaksi",
          tabBarLabel: "Transaksi",
        }}
      />
      <Tabs.Screen
        name="report"
        options={{
          title: "Laporan",
          tabBarLabel: "Report",
        }}
      />
      <Tabs.Screen
        name="profil"
        options={{
          title: "Profil Pengguna",
          tabBarLabel: "Profil",
        }}
      />
    </Tabs>
  );
}
