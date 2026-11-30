import { Ionicons } from "@expo/vector-icons";
import { ScrollView, Text, View, StyleSheet, Pressable } from "react-native";
import theme from "@/src/constants/theme";
import { LinearGradient } from "expo-linear-gradient";

const DUMMY_SALES_DATA = [
  { hari: "Sen", omset: 1250000, transaksi: 18 },
  { hari: "Sel", omset: 1450000, transaksi: 22 },
  { hari: "Rab", omset: 1850000, transaksi: 24 },
  { hari: "Kam", omset: 1620000, transaksi: 20 },
  { hari: "Jum", omset: 1980000, transaksi: 28 },
  { hari: "Sab", omset: 2150000, transaksi: 32 },
  { hari: "Min", omset: 1750000, transaksi: 26 },
];

const TOP_PRODUCTS = [
  { nama: "Minyak Goreng 2L", terjual: 45, revenue: 1710000 },
  { nama: "Beras Ramos 5kg", terjual: 32, revenue: 2320000 },
  { nama: "Gula Gulaku 1kg", terjual: 38, revenue: 665000 },
  { nama: "Susu UHT 1L", terjual: 28, revenue: 518000 },
  { nama: "Telur Ayam 1kg", terjual: 24, revenue: 768000 },
];

export default function ReportScreen() {
  const formatRupiah = (amount: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const totalOmsetMinggu = DUMMY_SALES_DATA.reduce((sum, day) => sum + day.omset, 0);
  const totalTransaksiMinggu = DUMMY_SALES_DATA.reduce((sum, day) => sum + day.transaksi, 0);
  const rataRataOmset = totalOmsetMinggu / DUMMY_SALES_DATA.length;
  const maxOmset = Math.max(...DUMMY_SALES_DATA.map(d => d.omset));

  return (
    <ScrollView 
      style={styles.container} 
      contentContainerStyle={styles.scrollContent} 
      showsVerticalScrollIndicator={false}
    >
      {/* Header Card */}
      <LinearGradient
        colors={[theme.colors.primary, theme.colors.primary + "DD"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.headerCard}
      >
        <View style={styles.headerIcon}>
          <Ionicons name="analytics" size={24} color="#FFFFFF" />
        </View>
        <View style={styles.headerText}>
          <Text style={styles.headerTitle}>Laporan & Analisis</Text>
          <Text style={styles.headerSubtitle}>Pantau performa penjualan toko</Text>
        </View>
      </LinearGradient>

      {/* Period Selector */}
      <View style={styles.periodSelector}>
        <Pressable style={[styles.periodButton, styles.periodButtonActive]}>
          <Text style={styles.periodTextActive}>Minggu Ini</Text>
        </Pressable>
        <Pressable style={styles.periodButton}>
          <Text style={styles.periodText}>Bulan Ini</Text>
        </Pressable>
        <Pressable style={styles.periodButton}>
          <Text style={styles.periodText}>Tahun Ini</Text>
        </Pressable>
      </View>

      {/* Summary Stats with Gradients */}
      <View style={styles.summaryRow}>
        <LinearGradient
          colors={[theme.colors.peach, theme.colors.peachDark]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.summaryCard}
        >
          <View style={[styles.summaryIcon, { backgroundColor: "#FFFFFF50" }]}>
            <Ionicons name="trending-up" size={20} color="#FFFFFF" />
          </View>
          <Text style={[styles.summaryLabel, { color: "#FFFFFF" }]}>Total Omset</Text>
          <Text style={[styles.summaryValue, { color: "#FFFFFF" }]}>{formatRupiah(totalOmsetMinggu)}</Text>
          <Text style={[styles.summarySubtext, { color: "#FFFFFFCC" }]}>7 hari terakhir</Text>
        </LinearGradient>

        <LinearGradient
          colors={[theme.colors.mint, theme.colors.mintDark]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.summaryCard}
        >
          <View style={[styles.summaryIcon, { backgroundColor: "#FFFFFF50" }]}>
            <Ionicons name="cart" size={20} color="#FFFFFF" />
          </View>
          <Text style={[styles.summaryLabel, { color: "#FFFFFF" }]}>Total Transaksi</Text>
          <Text style={[styles.summaryValue, { color: "#FFFFFF" }]}>{totalTransaksiMinggu}</Text>
          <Text style={[styles.summarySubtext, { color: "#FFFFFFCC" }]}>Nota terjual</Text>
        </LinearGradient>
      </View>

      <View style={styles.summaryRow}>
        <LinearGradient
          colors={[theme.colors.cream, theme.colors.creamDark]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.summaryCard}
        >
          <View style={[styles.summaryIcon, { backgroundColor: "#FFFFFF50" }]}>
            <Ionicons name="stats-chart" size={20} color="#FFFFFF" />
          </View>
          <Text style={[styles.summaryLabel, { color: "#FFFFFF" }]}>Rata-rata/Hari</Text>
          <Text style={[styles.summaryValue, { color: "#FFFFFF" }]}>{formatRupiah(rataRataOmset)}</Text>
          <Text style={[styles.summarySubtext, { color: "#FFFFFFCC" }]}>Per hari</Text>
        </LinearGradient>

        <LinearGradient
          colors={[theme.colors.lavender, theme.colors.lavenderDark]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.summaryCard}
        >
          <View style={[styles.summaryIcon, { backgroundColor: "#FFFFFF50" }]}>
            <Ionicons name="trophy" size={20} color="#FFFFFF" />
          </View>
          <Text style={[styles.summaryLabel, { color: "#FFFFFF" }]}>Hari Terbaik</Text>
          <Text style={[styles.summaryValue, { color: "#FFFFFF" }]}>Sabtu</Text>
          <Text style={[styles.summarySubtext, { color: "#FFFFFFCC" }]}>{formatRupiah(maxOmset)}</Text>
        </LinearGradient>
      </View>

      {/* Chart Section */}
      <View style={styles.chartCard}>
        <View style={styles.chartHeader}>
          <Text style={styles.chartTitle}>Grafik Penjualan Mingguan</Text>
          <View style={styles.chartLegend}>
            <View style={styles.legendItem}>
              <View style={[styles.legendDot, { backgroundColor: theme.colors.primary }]} />
              <Text style={styles.legendText}>Omset</Text>
            </View>
          </View>
        </View>

        <View style={styles.chartContainer}>
          {DUMMY_SALES_DATA.map((day, index) => {
            const heightPercentage = (day.omset / maxOmset) * 100;
            return (
              <View key={index} style={styles.chartBar}>
                <View style={styles.barContainer}>
                  <View 
                    style={[
                      styles.bar, 
                      { 
                        height: `${heightPercentage}%`,
                        backgroundColor: day.hari === "Sab" 
                          ? theme.colors.accent 
                          : theme.colors.primary 
                      }
                    ]} 
                  />
                </View>
                <Text style={styles.barLabel}>{day.hari}</Text>
                <Text style={styles.barValue}>{(day.omset / 1000000).toFixed(1)}jt</Text>
              </View>
            );
          })}
        </View>
      </View>

      {/* Top Products Section */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Produk Terlaris</Text>
        <Pressable>
          <Text style={styles.sectionLink}>Lihat Semua</Text>
        </Pressable>
      </View>

      {TOP_PRODUCTS.map((product, index) => (
        <View key={index} style={styles.productCard}>
          <View style={styles.productRank}>
            <Text style={styles.productRankText}>#{index + 1}</Text>
          </View>
          <View style={styles.productInfo}>
            <Text style={styles.productName}>{product.nama}</Text>
            <View style={styles.productStats}>
              <View style={styles.productStat}>
                <Ionicons name="cube" size={12} color="#6B7280" />
                <Text style={styles.productStatText}>{product.terjual} terjual</Text>
              </View>
              <View style={styles.productStat}>
                <Ionicons name="cash" size={12} color={theme.colors.accent} />
                <Text style={styles.productStatText}>{formatRupiah(product.revenue)}</Text>
              </View>
            </View>
          </View>
        </View>
      ))}

      {/* Bottom Spacing */}
      <View style={styles.bottomSpacer} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.neutral,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 120,
  },
  headerCard: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    borderRadius: 16,
    marginBottom: 16,
    shadowColor: theme.colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },
  headerIcon: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  headerText: {
    flex: 1,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "900",
    color: "#FFFFFF",
    marginBottom: 2,
  },
  headerSubtitle: {
    fontSize: 12,
    fontWeight: "600",
    color: "rgba(255, 255, 255, 0.9)",
  },
  periodSelector: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 16,
  },
  periodButton: {
    flex: 1,
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 12,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    borderWidth: 1.5,
    borderColor: "#E5E7EB",
  },
  periodButtonActive: {
    backgroundColor: theme.colors.primary,
    borderColor: theme.colors.primary,
  },
  periodText: {
    fontSize: 12,
    fontWeight: "700",
    color: "#6B7280",
  },
  periodTextActive: {
    fontSize: 12,
    fontWeight: "700",
    color: "#FFFFFF",
  },
  summaryRow: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 12,
  },
  summaryCard: {
    flex: 1,
    padding: 14,
    borderRadius: 16,
    shadowColor: theme.colors.primary,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.25,
    shadowRadius: 10,
    elevation: 6,
  },
  summaryIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },
  summaryLabel: {
    fontSize: 10,
    fontWeight: "700",
    marginBottom: 4,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  summaryValue: {
    fontSize: 15,
    fontWeight: "900",
    marginBottom: 2,
  },
  summarySubtext: {
    fontSize: 9,
    fontWeight: "600",
  },
  chartCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 16,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
    borderWidth: 2,
    borderColor: theme.colors.primary + "15",
  },
  chartHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  chartTitle: {
    fontSize: 14,
    fontWeight: "900",
    color: "#1F2937",
  },
  chartLegend: {
    flexDirection: "row",
    gap: 12,
  },
  legendItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  legendDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  legendText: {
    fontSize: 10,
    fontWeight: "600",
    color: "#6B7280",
  },
  chartContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
    height: 180,
    paddingTop: 20,
  },
  chartBar: {
    flex: 1,
    alignItems: "center",
    gap: 4,
  },
  barContainer: {
    width: "70%",
    height: 150,
    justifyContent: "flex-end",
  },
  bar: {
    width: "100%",
    borderRadius: 6,
    shadowColor: theme.colors.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 3,
  },
  barLabel: {
    fontSize: 10,
    fontWeight: "700",
    color: "#374151",
    marginTop: 4,
  },
  barValue: {
    fontSize: 9,
    fontWeight: "600",
    color: "#9CA3AF",
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "900",
    color: "#1F2937",
  },
  sectionLink: {
    fontSize: 12,
    fontWeight: "700",
    color: theme.colors.primary,
  },
  productCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 12,
    marginBottom: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
    borderWidth: 1.5,
    borderColor: theme.colors.primary + "10",
  },
  productRank: {
    width: 32,
    height: 32,
    borderRadius: 10,
    backgroundColor: "#FFF5F7",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  productRankText: {
    fontSize: 14,
    fontWeight: "900",
    color: theme.colors.primary,
  },
  productInfo: {
    flex: 1,
  },
  productName: {
    fontSize: 13,
    fontWeight: "700",
    color: "#1F2937",
    marginBottom: 4,
  },
  productStats: {
    flexDirection: "row",
    gap: 12,
  },
  productStat: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  productStatText: {
    fontSize: 11,
    fontWeight: "600",
    color: "#6B7280",
  },
  bottomSpacer: {
    height: 10,
  },
});
