import { Ionicons } from "@expo/vector-icons";
import { ScrollView, Text, View, StyleSheet, Pressable } from "react-native";
import { Image } from "expo-image";
import theme from "@/src/constants/theme";
import { LinearGradient } from "expo-linear-gradient";

const DUMMY_PRODUK = [
  { 
    id: "1", 
    nama: "Minyak Goreng Tropical 2L", 
    kategori: "Minyak",
    stok: 45, 
    satuan: "btl",
    harga: 38000,
    image: "https://images.unsplash.com/photo-1612528443702-f6741f70a049?w=300&h=300&fit=crop"
  },
  { 
    id: "2", 
    nama: "Beras Ramos 5kg", 
    kategori: "Sembako",
    stok: 18, 
    satuan: "kg",
    harga: 72500,
    image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=300&h=300&fit=crop"
  },
  { 
    id: "3", 
    nama: "Gula Gulaku 1kg", 
    kategori: "Gula",
    stok: 30, 
    satuan: "pcs",
    harga: 17500,
    image: "https://images.unsplash.com/photo-1587735243615-c03f25aaff15?w=300&h=300&fit=crop"
  },
  { 
    id: "4", 
    nama: "Susu UHT Indomilk 1L", 
    kategori: "Minuman",
    stok: 60, 
    satuan: "pcs",
    harga: 18500,
    image: "https://images.unsplash.com/photo-1563636619-e9143da7973b?w=300&h=300&fit=crop"
  },
  { 
    id: "5", 
    nama: "Telur Ayam Fresh 1kg", 
    kategori: "Protein",
    stok: 25, 
    satuan: "kg",
    harga: 32000,
    image: "https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?w=300&h=300&fit=crop"
  },
  { 
    id: "6", 
    nama: "Indomie Goreng 5pcs", 
    kategori: "Mi Instan",
    stok: 120, 
    satuan: "pcs",
    harga: 12500,
    image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=300&h=300&fit=crop"
  },
  { 
    id: "7", 
    nama: "Kopi Kapal Api 165g", 
    kategori: "Minuman",
    stok: 35, 
    satuan: "pcs",
    harga: 15000,
    image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=300&h=300&fit=crop"
  },
  { 
    id: "8", 
    nama: "Teh Sariwangi 25pcs", 
    kategori: "Minuman",
    stok: 42, 
    satuan: "box",
    harga: 8500,
    image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=300&h=300&fit=crop"
  },
  { 
    id: "9", 
    nama: "Sabun Lifebuoy 3pcs", 
    kategori: "Kebersihan",
    stok: 55, 
    satuan: "pcs",
    harga: 11000,
    image: "https://images.unsplash.com/photo-1585155770960-74e580448c86?w=300&h=300&fit=crop"
  },
  { 
    id: "10", 
    nama: "Shampo Pantene 170ml", 
    kategori: "Perawatan",
    stok: 28, 
    satuan: "btl",
    harga: 22500,
    image: "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=300&h=300&fit=crop"
  },
  { 
    id: "11", 
    nama: "Pasta Gigi Pepsodent", 
    kategori: "Kebersihan",
    stok: 65, 
    satuan: "pcs",
    harga: 9500,
    image: "https://images.unsplash.com/photo-1622372738946-62e02505feb3?w=300&h=300&fit=crop"
  },
  { 
    id: "12", 
    nama: "Deterjen Rinso 800g", 
    kategori: "Kebersihan",
    stok: 38, 
    satuan: "pcs",
    harga: 18000,
    image: "https://images.unsplash.com/photo-1610557892470-55d9e80c0bce?w=300&h=300&fit=crop"
  },
];

export default function ProdukScreen() {
  const getCategoryGradient = (kategori: string): [string, string] => {
    const kat = kategori.toLowerCase();
    if (kat.includes('minyak') || kat.includes('sembako')) return [theme.colors.peach, theme.colors.peachDark];
    if (kat.includes('gula')) return [theme.colors.cream, theme.colors.creamDark];
    if (kat.includes('minuman')) return [theme.colors.sky, theme.colors.skyDark];
    if (kat.includes('protein')) return [theme.colors.lavender, theme.colors.lavenderDark];
    if (kat.includes('mi')) return [theme.colors.mint, theme.colors.mintDark];
    if (kat.includes('kebersihan') || kat.includes('perawatan')) return [theme.colors.lavender, theme.colors.lavenderDark];
    return [theme.colors.peach, theme.colors.peachDark];
  };

  const getProductIcon = (nama: string): any => {
    const namaLower = nama.toLowerCase();
    if (namaLower.includes('minyak')) return 'water';
    if (namaLower.includes('beras')) return 'nutrition';
    if (namaLower.includes('gula')) return 'snow';
    if (namaLower.includes('susu')) return 'cafe';
    if (namaLower.includes('telur')) return 'egg';
    if (namaLower.includes('indomie') || namaLower.includes('mi')) return 'fast-food';
    if (namaLower.includes('kopi')) return 'cafe-outline';
    if (namaLower.includes('teh')) return 'leaf';
    if (namaLower.includes('sabun')) return 'hand-left';
    if (namaLower.includes('shampo') || namaLower.includes('shampoo')) return 'water-outline';
    if (namaLower.includes('pasta gigi')) return 'sparkles';
    if (namaLower.includes('deterjen') || namaLower.includes('detergen')) return 'shirt';
    return 'cube';
  };

  const formatRupiah = (amount: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const getStokColor = (stok: number) => {
    if (stok > 50) return theme.colors.accent; // Lime Green
    if (stok > 20) return "#FFA500"; // Orange
    return "#FF6B6B"; // Red
  };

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
          <Ionicons name="cube" size={24} color="#FFFFFF" />
        </View>
        <View style={styles.headerText}>
          <Text style={styles.headerTitle}>Katalog Produk</Text>
          <Text style={styles.headerSubtitle}>{DUMMY_PRODUK.length} item tersedia</Text>
        </View>
      </LinearGradient>

      {/* Product Grid */}
      <View style={styles.productGrid}>
        {DUMMY_PRODUK.map((item) => {
          const [gradStart, gradEnd] = getCategoryGradient(item.kategori);
          return (
            <Pressable 
              key={item.id} 
              style={styles.productCard}
              android_ripple={{ color: theme.colors.primary + "20" }}
            >
              {/* Product Icon with Gradient Background */}
              <LinearGradient
                colors={[gradStart, gradEnd]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.iconContainer}
              >
                <View style={styles.iconCircle}>
                  <Ionicons 
                    name={getProductIcon(item.nama)} 
                    size={40} 
                    color={gradEnd}
                  />
                </View>
                {/* Stok Badge */}
                <View style={[styles.stokBadge, { backgroundColor: getStokColor(item.stok) }]}>
                  <Text style={styles.stokText}>{item.stok} {item.satuan}</Text>
                </View>
              </LinearGradient>

              {/* Product Info */}
              <View style={styles.productInfo}>
                <View style={[styles.kategoriTag, { backgroundColor: gradStart + "50" }]}>
                  <Text style={[styles.kategoriText, { color: gradEnd }]}>{item.kategori}</Text>
                </View>
                
                <Text style={styles.productName} numberOfLines={2}>
                  {item.nama}
                </Text>

                <View style={styles.priceRow}>
                  <Text style={styles.productPrice}>{formatRupiah(item.harga)}</Text>
                  <View style={[styles.cartButton, { backgroundColor: gradStart + "30" }]}>
                    <Ionicons name="cart-outline" size={14} color={gradEnd} />
                  </View>
                </View>
              </View>
            </Pressable>
          );
        })}
      </View>

      {/* Bottom Spacing for Floating Tab Bar */}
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
  productGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    gap: 12,
  },
  productCard: {
    width: "48%",
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    overflow: "hidden",
    marginBottom: 12,
    shadowColor: theme.colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 5,
    position: "relative",
  },
  iconContainer: {
    width: "100%",
    height: 120,
    position: "relative",
    alignItems: "center",
    justifyContent: "center",
  },
  iconCircle: {
    width: 68,
    height: 68,
    borderRadius: 34,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 5,
  },
  stokBadge: {
    position: "absolute",
    top: 6,
    left: 6,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
    elevation: 3,
  },
  stokText: {
    fontSize: 9,
    fontWeight: "900",
    color: "#FFFFFF",
  },
  productInfo: {
    padding: 10,
  },
  kategoriTag: {
    alignSelf: "flex-start",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    marginBottom: 6,
  },
  kategoriText: {
    fontSize: 8,
    fontWeight: "900",
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  productName: {
    fontSize: 12,
    fontWeight: "700",
    color: "#1F2937",
    marginBottom: 8,
    lineHeight: 16,
    minHeight: 32,
  },
  priceRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  productPrice: {
    fontSize: 13,
    fontWeight: "900",
    color: theme.colors.primary,
  },
  cartButton: {
    width: 32,
    height: 32,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  decorDot: {
    position: "absolute",
    width: 5,
    height: 5,
    borderRadius: 2.5,
    opacity: 0.25,
  },
  bottomSpacer: {
    height: 10,
  },
});
