import { router } from "expo-router";
import { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { authStyles } from "@/src/styles/authStyles";
import theme from "@/src/constants/theme";
import { registerApi, saveAuthSession } from "@/src/services/authService";

export default function RegisterScreen() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [noHp, setNoHp] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [nameFocused, setNameFocused] = useState(false);
  const [emailFocused, setEmailFocused] = useState(false);
  const [phoneFocused, setPhoneFocused] = useState(false);
  const [passwordFocused, setPasswordFocused] = useState(false);
  const [confirmPasswordFocused, setConfirmPasswordFocused] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState("");

  const handleRegister = async () => {
    if (!name || !email || !noHp || !password || !confirmPassword) {
      setError("Lengkapi semua field untuk melanjutkan");
      return;
    }
    if (password !== confirmPassword) {
      setError("Password tidak cocok");
      return;
    }
    if (password.length < 6) {
      setError("Password minimal 6 karakter");
      return;
    }

    setError("");
    setLoading(true);
    try {
      const response = await registerApi({
        name,
        email,
        no_hp: noHp,
        password,
        password_confirmation: confirmPassword,
      });

      if (response.success && response.token && response.user) {
        await saveAuthSession(response.user, response.token);
        Alert.alert("Berhasil", response.message || "Registrasi berhasil!", [
          { text: "OK", onPress: () => router.replace("/(tabs)/home") },
        ]);
      }
    } catch (error) {
      setError(error instanceof Error ? error.message : "Registrasi gagal. Silakan coba lagi.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={authStyles.container}>
      <LinearGradient
        colors={["#FFF8F9", "#FFFEF5"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
        style={authStyles.gradientBackground}
      >
        {/* Decorative Blobs */}
        <View style={authStyles.decorativeBlob1} />
        <View style={authStyles.decorativeBlob2} />

        <SafeAreaView style={{ flex: 1 }} edges={["top"]}>
          <KeyboardAvoidingView
            behavior={Platform.OS === "ios" ? "padding" : "height"}
            style={{ flex: 1 }}
          >
            <ScrollView
              contentContainerStyle={authStyles.scrollContent}
              showsVerticalScrollIndicator={false}
              keyboardShouldPersistTaps="handled"
            >
              {/* Header Section - Minimalist */}
              <View style={authStyles.headerSection}>
                <View style={authStyles.brandMark}>
                  <View style={authStyles.brandDot} />
                  <Text style={authStyles.headerTitle}>
                    Buat Akun{"\n"}Baru
                  </Text>
                  <Text style={authStyles.headerSubtitle}>
                    Daftar untuk memulai perjalanan Anda
                  </Text>
                </View>
              </View>

              {/* Form Container */}
              <View style={authStyles.formContainer}>
                {/* Error Message */}
                {error ? (
                  <View style={authStyles.errorContainer}>
                    <Text style={authStyles.errorText}>{error}</Text>
                  </View>
                ) : null}

                {/* Name Input */}
                <View style={authStyles.formGroup}>
                  <Text style={authStyles.formLabel}>Nama Lengkap</Text>
                  <View
                    style={[
                      authStyles.inputContainer,
                      nameFocused && authStyles.inputContainerFocused,
                    ]}
                  >
                    <TextInput
                      style={authStyles.textInput}
                      placeholder="John Doe"
                      placeholderTextColor="#A0A0A0"
                      value={name}
                      onChangeText={(text) => {
                        setName(text);
                        setError("");
                      }}
                      onFocus={() => setNameFocused(true)}
                      onBlur={() => setNameFocused(false)}
                      editable={!loading}
                    />
                  </View>
                </View>

                {/* Email Input */}
                <View style={authStyles.formGroup}>
                  <Text style={authStyles.formLabel}>Email</Text>
                  <View
                    style={[
                      authStyles.inputContainer,
                      emailFocused && authStyles.inputContainerFocused,
                    ]}
                  >
                    <TextInput
                      style={authStyles.textInput}
                      placeholder="nama@email.com"
                      placeholderTextColor="#A0A0A0"
                      value={email}
                      onChangeText={(text) => {
                        setEmail(text);
                        setError("");
                      }}
                      onFocus={() => setEmailFocused(true)}
                      onBlur={() => setEmailFocused(false)}
                      keyboardType="email-address"
                      autoCapitalize="none"
                      editable={!loading}
                    />
                  </View>
                </View>

                {/* Phone Input */}
                <View style={authStyles.formGroup}>
                  <Text style={authStyles.formLabel}>Nomor HP</Text>
                  <View
                    style={[
                      authStyles.inputContainer,
                      phoneFocused && authStyles.inputContainerFocused,
                    ]}
                  >
                    <TextInput
                      style={authStyles.textInput}
                      placeholder="08123456789"
                      placeholderTextColor="#A0A0A0"
                      value={noHp}
                      onChangeText={(text) => {
                        setNoHp(text);
                        setError("");
                      }}
                      onFocus={() => setPhoneFocused(true)}
                      onBlur={() => setPhoneFocused(false)}
                      keyboardType="phone-pad"
                      editable={!loading}
                    />
                  </View>
                </View>

                {/* Password Input */}
                <View style={authStyles.formGroup}>
                  <Text style={authStyles.formLabel}>Password</Text>
                  <View
                    style={[
                      authStyles.inputContainer,
                      passwordFocused && authStyles.inputContainerFocused,
                    ]}
                  >
                    <TextInput
                      style={authStyles.textInput}
                      placeholder="Minimal 6 karakter"
                      placeholderTextColor="#A0A0A0"
                      value={password}
                      onChangeText={(text) => {
                        setPassword(text);
                        setError("");
                      }}
                      onFocus={() => setPasswordFocused(true)}
                      onBlur={() => setPasswordFocused(false)}
                      secureTextEntry={!showPassword}
                      editable={!loading}
                    />
                    <Pressable
                      onPress={() => setShowPassword(!showPassword)}
                      style={authStyles.eyeToggle}
                    >
                      <Ionicons
                        name={showPassword ? "eye-off-outline" : "eye-outline"}
                        size={22}
                        color="#6B6B6B"
                      />
                    </Pressable>
                  </View>
                </View>

                {/* Confirm Password Input */}
                <View style={authStyles.formGroup}>
                  <Text style={authStyles.formLabel}>Konfirmasi Password</Text>
                  <View
                    style={[
                      authStyles.inputContainer,
                      confirmPasswordFocused && authStyles.inputContainerFocused,
                    ]}
                  >
                    <TextInput
                      style={authStyles.textInput}
                      placeholder="Ulangi password"
                      placeholderTextColor="#A0A0A0"
                      value={confirmPassword}
                      onChangeText={(text) => {
                        setConfirmPassword(text);
                        setError("");
                      }}
                      onFocus={() => setConfirmPasswordFocused(true)}
                      onBlur={() => setConfirmPasswordFocused(false)}
                      secureTextEntry={!showConfirmPassword}
                      editable={!loading}
                    />
                    <Pressable
                      onPress={() => setShowConfirmPassword(!showConfirmPassword)}
                      style={authStyles.eyeToggle}
                    >
                      <Ionicons
                        name={showConfirmPassword ? "eye-off-outline" : "eye-outline"}
                        size={22}
                        color="#6B6B6B"
                      />
                    </Pressable>
                  </View>
                </View>

                {/* Register Button */}
                <Pressable
                  style={({ pressed }) => [
                    authStyles.buttonPrimary,
                    pressed && authStyles.buttonPrimaryPressed,
                    loading && authStyles.buttonPrimaryDisabled,
                  ]}
                  onPress={handleRegister}
                  disabled={loading}
                >
                  {loading ? (
                    <View style={authStyles.loadingContainer}>
                      <ActivityIndicator size="small" color="#fff" />
                      <Text style={authStyles.buttonPrimaryText}>Memproses...</Text>
                    </View>
                  ) : (
                    <Text style={authStyles.buttonPrimaryText}>Daftar</Text>
                  )}
                </Pressable>

                {/* Login Link */}
                <View style={authStyles.footerContainer}>
                  <Text style={authStyles.footerText}>Sudah punya akun?</Text>
                  <Pressable
                    onPress={() => router.back()}
                    disabled={loading}
                  >
                    <Text style={authStyles.footerLink}>Masuk</Text>
                  </Pressable>
                </View>
              </View>
            </ScrollView>
          </KeyboardAvoidingView>
        </SafeAreaView>
      </LinearGradient>
    </View>
  );
}
