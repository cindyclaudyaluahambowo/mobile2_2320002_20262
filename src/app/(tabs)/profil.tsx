import { getStorageImageUrl } from "@/src/config/api";
import {
  clearAuthSession,
  fetchProfileApi,
  getAuthSession,
  logoutApi,
  updatePasswordApi,
  updateProfileApi,
  updateStoredUser,
  uploadProfilePhotoApi,
  UserData,
} from "@/src/services/authService";
import { tabStyles } from "@/src/styles/tabStyles";
import theme from "@/src/constants/theme";
import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import * as ImagePicker from "expo-image-picker";
import { router, useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";

const MAX_PHOTO_BYTES = 5 * 1024 * 1024; // 5 MB

export default function ProfilScreen() {
  const [user, setUser] = useState<UserData | null>(null);
  const [activeTab, setActiveTab] = useState<"profil" | "password">("profil");

  // State Form Update Profil
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [noHp, setNoHp] = useState("");
  const [savingProfile, setSavingProfile] = useState(false);

  // State Form Ganti Kata Sandi
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [savingPassword, setSavingPassword] = useState(false);

  // State Upload Foto Profil & Logout
  const [uploadingPhoto, setUploadingPhoto] = useState(false);
  const [loadingLogout, setLoadingLogout] = useState(false);

  const fillProfileForm = (u: UserData) => {
    setUser(u);
    setName(u.name || "");
    setEmail(u.email || "");
    setNoHp(u.no_hp || "");
  };

  useFocusEffect(
    useCallback(() => {
      let active = true;
      getAuthSession().then(async (session) => {
        if (!session || !active) return;
        fillProfileForm(session.user);

        // Sinkronisasi diam-diam dengan data terbaru di server Laravel
        try {
          const fresh = await fetchProfileApi(session.token);
          if (active && fresh.user) {
            fillProfileForm(fresh.user);
            await updateStoredUser(fresh.user);
          }
        } catch {
          // Jika offline sementara, tetap tampilkan cache AsyncStorage
        }
      });

      return () => {
        active = false;
      };
    }, []),
  );

  // Fungsi Pilih Foto: Kamera Langsung atau Galeri HP
  const handlePickPhoto = async (source: "camera" | "gallery") => {
    try {
      if (source === "camera") {
        const perm = await ImagePicker.requestCameraPermissionsAsync();
        if (!perm.granted) {
          Alert.alert(
            "Izin Kamera Ditolak",
            "Aktifkan izin kamera pada pengaturan HP agar dapat mengambil foto.",
          );
          return;
        }
      } else {
        const perm = await ImagePicker.requestMediaLibraryPermissionsAsync();
        if (!perm.granted) {
          Alert.alert(
            "Izin Galeri Ditolak",
            "Aktifkan izin galeri pada pengaturan HP untuk memilih foto.",
          );
          return;
        }
      }

      const pickerOptions: ImagePicker.ImagePickerOptions = {
        mediaTypes: ["images"],
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.85,
      };

      const result =
        source === "camera"
          ? await ImagePicker.launchCameraAsync(pickerOptions)
          : await ImagePicker.launchImageLibraryAsync(pickerOptions);

      if (result.canceled || !result.assets?.[0]) {
        return;
      }

      const asset = result.assets[0];
      if (asset.fileSize && asset.fileSize > MAX_PHOTO_BYTES) {
        Alert.alert(
          "Ukuran Foto Terlalu Besar",
          "Ukuran maksimal foto yang diperbolehkan adalah 5 MB.",
        );
        return;
      }

      const session = await getAuthSession();
      if (!session?.token) {
        Alert.alert("Sesi Habis", "Silakan login kembali.");
        router.replace("/login");
        return;
      }

      setUploadingPhoto(true);
      const res = await uploadProfilePhotoApi(session.token, {
        uri: asset.uri,
        fileName: asset.fileName,
        mimeType: asset.mimeType,
      });

      fillProfileForm(res.user);
      await updateStoredUser(res.user);
      Alert.alert(
        "Berhasil",
        res.message || "Foto profil berhasil diperbarui.",
      );
    } catch (error) {
      const msg =
        error instanceof Error
          ? error.message
          : "Gagal mengunggah foto profil.";
      Alert.alert("Upload Foto Gagal", msg);
    } finally {
      setUploadingPhoto(false);
    }
  };

  // Fungsi Simpan Update Profil (Nama, Email, Nomor HP)
  const handleSaveProfile = async () => {
    if (!name.trim() || !email.trim() || !noHp.trim()) {
      Alert.alert("Input Belum Lengkap", "Nama, email, dan nomor HP wajib diisi.");
      return;
    }

    setSavingProfile(true);
    try {
      const session = await getAuthSession();
      if (!session?.token) {
        router.replace("/login");
        return;
      }

      const res = await updateProfileApi(session.token, {
        name: name.trim(),
        email: email.trim(),
        no_hp: noHp.trim(),
      });

      fillProfileForm(res.user);
      await updateStoredUser(res.user);
      Alert.alert("Berhasil", res.message || "Profil berhasil diperbarui.");
    } catch (error) {
      const msg =
        error instanceof Error
          ? error.message
          : "Gagal memperbarui data profil.";
      Alert.alert("Update Profil Gagal", msg);
    } finally {
      setSavingProfile(false);
    }
  };

  // Fungsi Simpan Kata Sandi Baru
  const handleSavePassword = async () => {
    if (!currentPassword || !newPassword || !confirmPassword) {
      Alert.alert(
        "Input Belum Lengkap",
        "Semua kolom kata sandi wajib diisi.",
      );
      return;
    }

    if (newPassword.length < 6) {
      Alert.alert(
        "Kata Sandi Lemah",
        "Kata sandi baru minimal terdiri dari 6 karakter.",
      );
      return;
    }

    if (newPassword !== confirmPassword) {
      Alert.alert(
        "Konfirmasi Tidak Cocok",
        "Konfirmasi kata sandi baru tidak sama.",
      );
      return;
    }

    setSavingPassword(true);
    try {
      const session = await getAuthSession();
      if (!session?.token) {
        router.replace("/login");
        return;
      }

      const res = await updatePasswordApi(session.token, {
        current_password: currentPassword,
        password: newPassword,
        password_confirmation: confirmPassword,
      });

      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
      Alert.alert("Berhasil", res.message);
    } catch (error) {
      const msg =
        error instanceof Error
          ? error.message
          : "Gagal memperbarui kata sandi.";
      Alert.alert("Ganti Kata Sandi Gagal", msg);
    } finally {
      setSavingPassword(false);
    }
  };

  const handleLogout = async () => {
    setLoadingLogout(true);
    try {
      const session = await getAuthSession();
      if (session?.token) {
        await logoutApi(session.token);
      }
      await clearAuthSession();
      router.replace("/login");
    } finally {
      setLoadingLogout(false);
    }
  };

  const photoUrl = getStorageImageUrl(user?.foto);

  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.neutral }}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={{ padding: 16, paddingBottom: 120 }}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
        {/* Header Gradient Card */}
        <LinearGradient
          colors={[theme.colors.primary, theme.colors.primary + "DD"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={{
            borderRadius: 16,
            padding: 20,
            marginBottom: 16,
            shadowColor: theme.colors.primary,
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.3,
            shadowRadius: 12,
            elevation: 8,
            alignItems: "center",
          }}
        >
          <View style={{
            width: 100,
            height: 100,
            borderRadius: 50,
            backgroundColor: "rgba(255, 255, 255, 0.2)",
            alignItems: "center",
            justifyContent: "center",
            marginBottom: 12,
            borderWidth: 3,
            borderColor: "#FFFFFF",
            overflow: "hidden",
          }}>
          >
            {photoUrl ? (
              <Image
                source={{ uri: photoUrl }}
                style={{ width: "100%", height: "100%", borderRadius: 50 }}
                contentFit="cover"
                transition={200}
              />
            ) : (
              <Ionicons name="person" size={50} color="#FFFFFF" />
            )}
            {uploadingPhoto && (
              <View style={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                backgroundColor: "rgba(0,0,0,0.6)",
                borderRadius: 50,
                alignItems: "center",
                justifyContent: "center",
              }}>
                <ActivityIndicator color="#FFFFFF" />
              </View>
            )}
          </View>

          <Text style={{
            fontSize: 22,
            fontWeight: "900",
            color: "#FFFFFF",
            marginBottom: 4,
          }}>
            {user?.name || "Nama Pengguna"}
          </Text>
          <Text style={{
            fontSize: 13,
            fontWeight: "600",
            color: "rgba(255, 255, 255, 0.9)",
            marginBottom: 16,
          }}>
            {user?.email || "-"}
          </Text>

          <View style={{
            flexDirection: "row",
            gap: 10,
          }}>
            <TouchableOpacity
              style={{
                flex: 1,
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "center",
                gap: 6,
                paddingVertical: 10,
                paddingHorizontal: 16,
                borderRadius: 12,
                backgroundColor: "rgba(255, 255, 255, 0.95)",
              }}
              activeOpacity={0.7}
              disabled={uploadingPhoto}
              onPress={() => handlePickPhoto("camera")}
            >
              <Ionicons name="camera" size={18} color={theme.colors.primary} />
              <Text style={{
                fontSize: 12,
                fontWeight: "700",
                color: theme.colors.primary,
              }}>Kamera</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={{
                flex: 1,
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "center",
                gap: 6,
                paddingVertical: 10,
                paddingHorizontal: 16,
                borderRadius: 12,
                backgroundColor: "rgba(255, 255, 255, 0.95)",
              }}
              activeOpacity={0.7}
              disabled={uploadingPhoto}
              onPress={() => handlePickPhoto("gallery")}
            >
              <Ionicons name="images" size={18} color={theme.colors.primary} />
              <Text style={{
                fontSize: 12,
                fontWeight: "700",
                color: theme.colors.primary,
              }}>Galeri</Text>
            </TouchableOpacity>
          </View>

          <Text style={{
            fontSize: 10,
            fontWeight: "600",
            color: "rgba(255, 255, 255, 0.8)",
            marginTop: 10,
          }}>
            JPG/PNG/WebP • Max 5 MB
          </Text>
        </LinearGradient>

        {/* Segment Control: Data Profil & Ganti Sandi */}
        <View style={{
          flexDirection: "row",
          gap: 10,
          marginBottom: 16,
        }}>
          <TouchableOpacity
            style={[
              {
                flex: 1,
                paddingVertical: 12,
                borderRadius: 12,
                alignItems: "center",
                borderWidth: 2,
                borderColor: theme.colors.primary + "30",
              },
              activeTab === "profil" && {
                backgroundColor: theme.colors.primary,
                borderColor: theme.colors.primary,
              }
            ]}
            onPress={() => setActiveTab("profil")}
          >
            <Text
              style={[
                {
                  fontSize: 13,
                  fontWeight: "700",
                  color: "#6B7280",
                },
                activeTab === "profil" && {
                  color: "#FFFFFF",
                }
              ]}
            >
              Data Profil
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              {
                flex: 1,
                paddingVertical: 12,
                borderRadius: 12,
                alignItems: "center",
                borderWidth: 2,
                borderColor: theme.colors.primary + "30",
              },
              activeTab === "password" && {
                backgroundColor: theme.colors.primary,
                borderColor: theme.colors.primary,
              }
            ]}
            onPress={() => setActiveTab("password")}
          >
            <Text
              style={[
                {
                  fontSize: 13,
                  fontWeight: "700",
                  color: "#6B7280",
                },
                activeTab === "password" && {
                  color: "#FFFFFF",
                }
              ]}
            >
              Ganti Sandi
            </Text>
          </TouchableOpacity>
        </View>

        {/* Form Aktif Sesuai Tab */}
        {activeTab === "profil" ? (
          <View style={{
            backgroundColor: "#FFFFFF",
            borderRadius: 16,
            padding: 16,
            marginBottom: 12,
            shadowColor: "#000",
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.08,
            shadowRadius: 8,
            elevation: 3,
            borderWidth: 2,
            borderColor: theme.colors.primary + "15",
          }}>
            <View style={{ marginBottom: 16 }}>
              <Text style={{
                fontSize: 12,
                fontWeight: "700",
                color: "#374151",
                marginBottom: 8,
              }}>Nama Lengkap</Text>
              <View style={{
                flexDirection: "row",
                alignItems: "center",
                borderWidth: 1.5,
                borderColor: "#E5E7EB",
                borderRadius: 12,
                paddingHorizontal: 12,
                backgroundColor: "#F9FAFB",
              }}>
                <Ionicons
                  name="person-outline"
                  size={18}
                  color="#6B7280"
                  style={{ marginRight: 8 }}
                />
                <TextInput
                  style={{
                    flex: 1,
                    paddingVertical: 12,
                    fontSize: 14,
                    fontWeight: "600",
                    color: "#1F2937",
                  }}
                  placeholder="Nama lengkap Anda"
                  placeholderTextColor="#9CA3AF"
                  editable={!savingProfile}
                  value={name}
                  onChangeText={setName}
                />
              </View>
            </View>

            <View style={{ marginBottom: 16 }}>
              <Text style={{
                fontSize: 12,
                fontWeight: "700",
                color: "#374151",
                marginBottom: 8,
              }}>Alamat Email</Text>
              <View style={{
                flexDirection: "row",
                alignItems: "center",
                borderWidth: 1.5,
                borderColor: "#E5E7EB",
                borderRadius: 12,
                paddingHorizontal: 12,
                backgroundColor: "#F9FAFB",
              }}>
                <Ionicons
                  name="mail-outline"
                  size={18}
                  color="#6B7280"
                  style={{ marginRight: 8 }}
                />
                <TextInput
                  style={{
                    flex: 1,
                    paddingVertical: 12,
                    fontSize: 14,
                    fontWeight: "600",
                    color: "#1F2937",
                  }}
                  placeholder="nama@kampus.ac.id"
                  placeholderTextColor="#9CA3AF"
                  keyboardType="email-address"
                  autoCapitalize="none"
                  editable={!savingProfile}
                  value={email}
                  onChangeText={setEmail}
                />
              </View>
            </View>

            <View style={{ marginBottom: 20 }}>
              <Text style={{
                fontSize: 12,
                fontWeight: "700",
                color: "#374151",
                marginBottom: 8,
              }}>Nomor HP / WhatsApp</Text>
              <View style={{
                flexDirection: "row",
                alignItems: "center",
                borderWidth: 1.5,
                borderColor: "#E5E7EB",
                borderRadius: 12,
                paddingHorizontal: 12,
                backgroundColor: "#F9FAFB",
              }}>
                <Ionicons
                  name="call-outline"
                  size={18}
                  color="#6B7280"
                  style={{ marginRight: 8 }}
                />
                <TextInput
                  style={{
                    flex: 1,
                    paddingVertical: 12,
                    fontSize: 14,
                    fontWeight: "600",
                    color: "#1F2937",
                  }}
                  placeholder="081234567890"
                  placeholderTextColor="#9CA3AF"
                  keyboardType="phone-pad"
                  editable={!savingProfile}
                  value={noHp}
                  onChangeText={setNoHp}
                />
              </View>
            </View>

            <TouchableOpacity
              style={{
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "center",
                gap: 8,
                paddingVertical: 14,
                borderRadius: 12,
                backgroundColor: savingProfile ? "#9CA3AF" : theme.colors.primary,
                shadowColor: theme.colors.primary,
                shadowOffset: { width: 0, height: 4 },
                shadowOpacity: 0.3,
                shadowRadius: 8,
                elevation: 4,
              }}
              activeOpacity={0.85}
              disabled={savingProfile}
              onPress={handleSaveProfile}
            >
              {savingProfile ? (
                <ActivityIndicator color="#FFFFFF" />
              ) : (
                <>
                  <Ionicons name="save-outline" size={18} color="#FFFFFF" />
                  <Text style={{
                    fontSize: 14,
                    fontWeight: "900",
                    color: "#FFFFFF",
                  }}>
                    Simpan Perubahan Profil
                  </Text>
                </>
              )}
            </TouchableOpacity>
          </View>
        ) : (
          <View style={{
            backgroundColor: "#FFFFFF",
            borderRadius: 16,
            padding: 16,
            marginBottom: 12,
            shadowColor: "#000",
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.08,
            shadowRadius: 8,
            elevation: 3,
            borderWidth: 2,
            borderColor: theme.colors.primary + "15",
          }}>
            <View style={{ marginBottom: 16 }}>
              <Text style={{
                fontSize: 12,
                fontWeight: "700",
                color: "#374151",
                marginBottom: 8,
              }}>Kata Sandi Saat Ini</Text>
              <View style={{
                flexDirection: "row",
                alignItems: "center",
                borderWidth: 1.5,
                borderColor: "#E5E7EB",
                borderRadius: 12,
                paddingHorizontal: 12,
                backgroundColor: "#F9FAFB",
              }}>
                <Ionicons
                  name="lock-closed-outline"
                  size={18}
                  color="#6B7280"
                  style={{ marginRight: 8 }}
                />
                <TextInput
                  style={{
                    flex: 1,
                    paddingVertical: 12,
                    fontSize: 14,
                    fontWeight: "600",
                    color: "#1F2937",
                  }}
                  placeholder="Masukkan kata sandi lama"
                  placeholderTextColor="#9CA3AF"
                  secureTextEntry={!showCurrent}
                  autoCapitalize="none"
                  editable={!savingPassword}
                  value={currentPassword}
                  onChangeText={setCurrentPassword}
                />
                <TouchableOpacity
                  style={{ padding: 4 }}
                  onPress={() => setShowCurrent(!showCurrent)}
                >
                  <Ionicons
                    name={showCurrent ? "eye-off-outline" : "eye-outline"}
                    size={18}
                    color="#6B7280"
                  />
                </TouchableOpacity>
              </View>
            </View>

            <View style={{ marginBottom: 16 }}>
              <Text style={{
                fontSize: 12,
                fontWeight: "700",
                color: "#374151",
                marginBottom: 8,
              }}>Kata Sandi Baru</Text>
              <View style={{
                flexDirection: "row",
                alignItems: "center",
                borderWidth: 1.5,
                borderColor: "#E5E7EB",
                borderRadius: 12,
                paddingHorizontal: 12,
                backgroundColor: "#F9FAFB",
              }}>
                <Ionicons
                  name="key-outline"
                  size={18}
                  color="#6B7280"
                  style={{ marginRight: 8 }}
                />
                <TextInput
                  style={{
                    flex: 1,
                    paddingVertical: 12,
                    fontSize: 14,
                    fontWeight: "600",
                    color: "#1F2937",
                  }}
                  placeholder="Minimal 6 karakter"
                  placeholderTextColor="#9CA3AF"
                  secureTextEntry={!showNew}
                  autoCapitalize="none"
                  editable={!savingPassword}
                  value={newPassword}
                  onChangeText={setNewPassword}
                />
                <TouchableOpacity
                  style={{ padding: 4 }}
                  onPress={() => setShowNew(!showNew)}
                >
                  <Ionicons
                    name={showNew ? "eye-off-outline" : "eye-outline"}
                    size={18}
                    color="#6B7280"
                  />
                </TouchableOpacity>
              </View>
            </View>

            <View style={{ marginBottom: 20 }}>
              <Text style={{
                fontSize: 12,
                fontWeight: "700",
                color: "#374151",
                marginBottom: 8,
              }}>Konfirmasi Kata Sandi Baru</Text>
              <View style={{
                flexDirection: "row",
                alignItems: "center",
                borderWidth: 1.5,
                borderColor: "#E5E7EB",
                borderRadius: 12,
                paddingHorizontal: 12,
                backgroundColor: "#F9FAFB",
              }}>
                <Ionicons
                  name="checkmark-circle-outline"
                  size={18}
                  color="#6B7280"
                  style={{ marginRight: 8 }}
                />
                <TextInput
                  style={{
                    flex: 1,
                    paddingVertical: 12,
                    fontSize: 14,
                    fontWeight: "600",
                    color: "#1F2937",
                  }}
                  placeholder="Ulangi kata sandi baru"
                  placeholderTextColor="#9CA3AF"
                  secureTextEntry={!showConfirm}
                  autoCapitalize="none"
                  editable={!savingPassword}
                  value={confirmPassword}
                  onChangeText={setConfirmPassword}
                />
                <TouchableOpacity
                  style={{ padding: 4 }}
                  onPress={() => setShowConfirm(!showConfirm)}
                >
                  <Ionicons
                    name={showConfirm ? "eye-off-outline" : "eye-outline"}
                    size={18}
                    color="#6B7280"
                  />
                </TouchableOpacity>
              </View>
            </View>

            <TouchableOpacity
              style={{
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "center",
                gap: 8,
                paddingVertical: 14,
                borderRadius: 12,
                backgroundColor: savingPassword ? "#9CA3AF" : theme.colors.primary,
                shadowColor: theme.colors.primary,
                shadowOffset: { width: 0, height: 4 },
                shadowOpacity: 0.3,
                shadowRadius: 8,
                elevation: 4,
              }}
              activeOpacity={0.85}
              disabled={savingPassword}
              onPress={handleSavePassword}
            >
              {savingPassword ? (
                <ActivityIndicator color="#FFFFFF" />
              ) : (
                <>
                  <Ionicons name="shield-checkmark-outline" size={18} color="#FFFFFF" />
                  <Text style={{
                    fontSize: 14,
                    fontWeight: "900",
                    color: "#FFFFFF",
                  }}>
                    Perbarui Kata Sandi
                  </Text>
                </>
              )}
            </TouchableOpacity>
          </View>
        )}

        <TouchableOpacity
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "center",
            gap: 8,
            paddingVertical: 14,
            borderRadius: 12,
            backgroundColor: "#FFFFFF",
            borderWidth: 2,
            borderColor: "#FEE2E2",
            marginTop: 8,
          }}
          activeOpacity={0.8}
          onPress={handleLogout}
          disabled={loadingLogout}
        >
          {loadingLogout ? (
            <ActivityIndicator color="#DC2626" />
          ) : (
            <>
              <Ionicons name="log-out-outline" size={20} color="#DC2626" />
              <Text style={{
                fontSize: 14,
                fontWeight: "900",
                color: "#DC2626",
              }}>Keluar dari Akun</Text>
            </>
          )}
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
    </View>
  );
}
