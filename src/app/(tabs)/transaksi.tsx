import { Ionicons } from "@expo/vector-icons";
import { ScrollView, Text, View, StyleSheet, Pressable } from "react-native";
import theme from "@/src/constants/theme";
import { LinearGradient } from "expo-linear-gradient";

const DUMMY_TRANSAKSI = [
  { 
    id: "TRX-001", 
    items: ["Minyak Goreng 2L", "Beras 5kg", "Gula 1kg"],
    jumlahItem: 3,
    waktu: "10:15 WIB",
    tanggal: "15 Jan 2024",
    total: 128000,
    status: "Selesai",
    metodeBayar: "Tunai"
  },
  { 
    id: "TRX-002", 
    items: ["Susu UHT 1L", "Telur 1kg", "Indomie 5pcs", "Kopi 165g", "Teh 25pcs"],
    jumlahItem: 5,
    waktu: "11:02 WIB",
    tanggal: "15 Jan 2024",
    total: 214500,
    status: "Selesai",
    metodeBayar: "Transfer"
  },
  { 
    id: "TRX-003", 
    items: ["Sabun 3pcs", "Shampo 170ml"],
    jumlahItem: 2,
    waktu: "12:30 WIB",
    tanggal: "15 Jan 2024",
    total: 33500,
    status: "Selesai",
    metodeBayar: "Tunai"
  },
  { 
    id: "TRX-004", 
    items: ["Pasta Gigi", "Deterjen 800g", "Minyak Goreng 2L"],
    jumlahItem: 3,
    waktu: "14:15 WIB",
    tanggal: "15 Jan 2024",
    total: 65500,
    status: "Selesai",
    metodeBayar: "E-Wallet"
  },
];

export default function TransaksiScreen() {
  const formatRupiah = (amount: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const getMetodeBayarIcon = (metode: string) => {
    if (metode === "Tunai") return "cash";
    if (metode === "Transfer") return "card";
    if (metode === "E-Wallet") return "wallet";
    return "cash";
  };

  const totalOmset = DUMMY_TRANSAKSI.reduce((sum, trx) => sum + trx.total, 0);
  const totalTransaksi = DUMMY_TRANSAKSI.length;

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
          <Ionicons name="receipt" size={24} color="#FFFFFF" />
        </View>
        <View style={styles.headerText}>
          <Text style={styles.headerTitle}>Transaksi Hari Ini</Text>
          <Text style={styles.headerSubtitle}>{totalTransaksi} transaksi selesai</Text>
        </View>
      </LinearGradient>

      {/* Stats Cards */}
      <View style={styles.statsRow}>
        <View style={[styles.statCard, { backgroundColor: "#FFF5F7" }]}>
          <View style={styles.statIconContainer}>
            <Ionicons name="trending-up" size={20} color={theme.colors.primary} />
          </View>
          <Text style={styles.statLabel}>Total Omset</Text>
          <Text style={styles.statValue}>{formatRupiah(totalOmset)}</Text>
        </View>

        <View style={[styles.statCard, { backgroundColor: "#F0FDF4" }]}>
          <View style={[styles.statIconContainer, { backgroundColor: theme.colors.accent + "20" }]}>
            <Ionicons name="cart" size={20} color={theme.colors.accent} />
          </View>
          <Text style={styles.statLabel}>Total Transaksi</Text>
          <Text style={[styles.statValue, { color: theme.colors.accent }]}>{totalTransaksi} Nota</Text>
        </View>
      </View>

      {/* Section Title */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Riwayat Transaksi</Text>
        <Pressable style={styles.filterButton}>
          <Ionicons name="filter" size={16} color={theme.colors.primary} />
          <Text style={styles.filterText}>Filter</Text>
        </Pressable>
      </View>

      {/* Transaction List */}
      {DUMMY_TRANSAKSI.map((trx, index) => (
        <Pressable 
          key={trx.id} 
          style={styles.transactionCard}
          android_ripple={{ color: theme.colors.primary + "10" }}
        >
          <View style={styles.transactionHeader}>
            <View style={styles.transactionLeft}>
              <View style={styles.transactionIconBox}>
                <Ionicons name="receipt-outline" size={20} color={theme.colors.primary} />
              </View>
              <View>
                <Text style={styles.transactionId}>{trx.id}</Text>
                <Text style={styles.transactionTime}>{trx.waktu} • {trx.tanggal}</Text>
              </View>
            </View>
            <View style={styles.statusBadge}>
              <View style={styles.statusDot} />
              <Text style={styles.statusText}>{trx.status}</Text>
            </View>
          </View>

          <View style={styles.divider} />

          <View style={styles.transactionBody}>
            <View style={styles.itemsList}>
              <Text style={styles.itemsTitle}>{trx.jumlahItem} Item:</Text>
              {trx.items.slice(0, 2).map((item, i) => (
                <View key={i} style={styles.itemRow}>
                  <View style={styles.bulletDot} />
                  <Text style={styles.itemText} numberOfLines={1}>{item}</Text>
                </View>
              ))}
              {trx.items.length > 2 && (
                <Text style={styles.moreItems}>+{trx.items.length - 2} item lainnya</Text>
              )}
            </View>
          </View>

          <View style={styles.divider} />

          <View style={styles.transactionFooter}>
            <View style={styles.paymentMethod}>
              <Ionicons name={getMetodeBayarIcon(trx.metodeBayar)} size={16} color="#6B7280" />
              <Text style={styles.paymentText}>{trx.metodeBayar}</Text>
            </View>
            <Text style={styles.totalPrice}>{formatRupiah(trx.total)}</Text>
          </View>
        </Pressable>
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
  statsRow: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 20,
  },
  statCard: {
    flex: 1,
    padding: 16,
    borderRadius: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
    borderWidth: 2,
    borderColor: theme.colors.primary + "30",
  },
  statIconContainer: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: theme.colors.primary + "20",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 8,
  },
  statLabel: {
    fontSize: 11,
    fontWeight: "600",
    color: "#6B7280",
    marginBottom: 4,
  },
  statValue: {
    fontSize: 16,
    fontWeight: "900",
    color: theme.colors.primary,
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
  filterButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 10,
    backgroundColor: theme.colors.primary + "10",
  },
  filterText: {
    fontSize: 12,
    fontWeight: "700",
    color: theme.colors.primary,
  },
  transactionCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 14,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
    borderWidth: 1.5,
    borderColor: theme.colors.primary + "15",
  },
  transactionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  transactionLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  transactionIconBox: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: "#FFF5F7",
    alignItems: "center",
    justifyContent: "center",
  },
  transactionId: {
    fontSize: 14,
    fontWeight: "900",
    color: "#1F2937",
    marginBottom: 2,
  },
  transactionTime: {
    fontSize: 11,
    fontWeight: "600",
    color: "#6B7280",
  },
  statusBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    backgroundColor: theme.colors.accent + "15",
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: theme.colors.accent,
  },
  statusText: {
    fontSize: 10,
    fontWeight: "700",
    color: theme.colors.accent,
  },
  divider: {
    height: 1,
    backgroundColor: "#E5E7EB",
    marginVertical: 10,
  },
  transactionBody: {
    marginBottom: 10,
  },
  itemsList: {
    gap: 4,
  },
  itemsTitle: {
    fontSize: 12,
    fontWeight: "700",
    color: "#374151",
    marginBottom: 4,
  },
  itemRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  bulletDot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: theme.colors.primary,
  },
  itemText: {
    flex: 1,
    fontSize: 11,
    fontWeight: "600",
    color: "#6B7280",
  },
  moreItems: {
    fontSize: 11,
    fontWeight: "700",
    color: theme.colors.primary,
    fontStyle: "italic",
    marginTop: 2,
  },
  transactionFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  paymentMethod: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
    backgroundColor: "#F3F4F6",
  },
  paymentText: {
    fontSize: 11,
    fontWeight: "700",
    color: "#6B7280",
  },
  totalPrice: {
    fontSize: 16,
    fontWeight: "900",
    color: theme.colors.primary,
  },
  bottomSpacer: {
    height: 10,
  },
});
