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
  const getTransactionGradient = (index: number): [string, string] => {
    const gradients = [
      [theme.colors.lavender, theme.colors.lavenderDark],
      [theme.colors.sky, theme.colors.skyDark],
      [theme.colors.cream, theme.colors.creamDark],
      [theme.colors.peach, theme.colors.peachDark],
    ];
    return gradients[index % gradients.length];
  };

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

      {/* Stats Cards with Gradients */}
      <View style={styles.statsRow}>
        <LinearGradient
          colors={[theme.colors.peach, theme.colors.peachDark]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.statCard}
        >
          <View style={[styles.statIconContainer, { backgroundColor: "#FFFFFF50" }]}>
            <Ionicons name="trending-up" size={20} color="#FFFFFF" />
          </View>
          <Text style={[styles.statLabel, { color: "#FFFFFF" }]}>Total Omset</Text>
          <Text style={[styles.statValue, { color: "#FFFFFF" }]}>{formatRupiah(totalOmset)}</Text>
        </LinearGradient>

        <LinearGradient
          colors={[theme.colors.mint, theme.colors.mintDark]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.statCard}
        >
          <View style={[styles.statIconContainer, { backgroundColor: "#FFFFFF50" }]}>
            <Ionicons name="cart" size={20} color="#FFFFFF" />
          </View>
          <Text style={[styles.statLabel, { color: "#FFFFFF" }]}>Total Transaksi</Text>
          <Text style={[styles.statValue, { color: "#FFFFFF" }]}>{totalTransaksi} Nota</Text>
        </LinearGradient>
      </View>

      {/* Section Title */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Riwayat Transaksi</Text>
        <Pressable style={styles.filterButton}>
          <Ionicons name="filter" size={16} color={theme.colors.primary} />
          <Text style={styles.filterText}>Filter</Text>
        </Pressable>
      </View>

      {/* Transaction List with Colorful Accents */}
      {DUMMY_TRANSAKSI.map((trx, index) => {
        const [gradStart, gradEnd] = getTransactionGradient(index);
        return (
          <Pressable 
            key={trx.id} 
            style={styles.transactionCard}
            android_ripple={{ color: theme.colors.primary + "10" }}
          >
            <View style={styles.transactionHeader}>
              <View style={styles.transactionLeft}>
                <LinearGradient
                  colors={[gradStart, gradEnd]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.transactionIconBox}
                >
                  <Ionicons name="receipt-outline" size={20} color="#FFFFFF" />
                </LinearGradient>
                <View>
                  <Text style={styles.transactionId}>{trx.id}</Text>
                  <Text style={styles.transactionTime}>{trx.waktu} • {trx.tanggal}</Text>
                </View>
              </View>
              <View style={[styles.statusBadge, { backgroundColor: gradStart + "30" }]}>
                <View style={[styles.statusDot, { backgroundColor: gradEnd }]} />
                <Text style={[styles.statusText, { color: gradEnd }]}>{trx.status}</Text>
              </View>
            </View>

            <View style={styles.divider} />

            <View style={styles.transactionBody}>
              <View style={styles.itemsList}>
                <Text style={styles.itemsTitle}>{trx.jumlahItem} Item:</Text>
                {trx.items.slice(0, 2).map((item, i) => (
                  <View key={i} style={styles.itemRow}>
                    <View style={[styles.bulletDot, { backgroundColor: gradEnd }]} />
                    <Text style={styles.itemText} numberOfLines={1}>{item}</Text>
                  </View>
                ))}
                {trx.items.length > 2 && (
                  <Text style={[styles.moreItems, { color: gradEnd }]}>+{trx.items.length - 2} item lainnya</Text>
                )}
              </View>
            </View>

            <View style={styles.divider} />

            <View style={styles.transactionFooter}>
              <View style={[styles.paymentMethod, { backgroundColor: gradStart + "20" }]}>
                <Ionicons name={getMetodeBayarIcon(trx.metodeBayar)} size={16} color={gradEnd} />
                <Text style={[styles.paymentText, { color: gradEnd }]}>{trx.metodeBayar}</Text>
              </View>
              <Text style={[styles.totalPrice, { color: gradEnd }]}>{formatRupiah(trx.total)}</Text>
            </View>
          </Pressable>
        );
      })}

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
    shadowColor: theme.colors.primary,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.25,
    shadowRadius: 10,
    elevation: 6,
  },
  statIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 8,
  },
  statLabel: {
    fontSize: 11,
    fontWeight: "700",
    marginBottom: 4,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  statValue: {
    fontSize: 16,
    fontWeight: "900",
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
    shadowColor: theme.colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 10,
    elevation: 5,
    borderWidth: 1,
    borderColor: "#F3F4F6",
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
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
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
    paddingVertical: 5,
    borderRadius: 10,
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  statusText: {
    fontSize: 10,
    fontWeight: "900",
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
    width: 5,
    height: 5,
    borderRadius: 2.5,
  },
  itemText: {
    flex: 1,
    fontSize: 11,
    fontWeight: "600",
    color: "#6B7280",
  },
  moreItems: {
    fontSize: 11,
    fontWeight: "900",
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
    paddingVertical: 6,
    borderRadius: 10,
  },
  paymentText: {
    fontSize: 11,
    fontWeight: "900",
  },
  totalPrice: {
    fontSize: 18,
    fontWeight: "900",
  },
  bottomSpacer: {
    height: 10,
  },
});
