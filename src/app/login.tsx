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
import { loginApi, saveAuthSession } from "@/src/services/authService";

export default function LoginScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [emailFocused, setEmailFocused] = useState(false);
  const [passwordFocused, setPasswordFocused] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async () => {
    if (!email || !password) {
      setError("Email dan password wajib diisi");
      return;
    }

    setError("");
    setLoading(true);
    try {
      const response = await loginApi({ email, password });
      
      if (response.success && response.token && response.user) {
        await saveAuthSession(response.user, response.token);
        router.replace("/(tabs)/home");
      }
    } catch (error) {
      setError(error instanceof Error ? error.message : "Login gagal. Periksa kembali email dan password Anda.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={authStyles.container}>
      <LinearGradient
        colors={theme.gradients.softBg}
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
                    Selamat{"\n"}Datang Kembali
                  </Text>
                  <Text style={authStyles.headerSubtitle}>
                    Masuk untuk melanjutkan ke dashboard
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
                      placeholder="Masukkan password"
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

                {/* Login Button */}
                <Pressable
                  style={({ pressed }) => [
                    authStyles.buttonPrimary,
                    pressed && authStyles.buttonPrimaryPressed,
                    loading && authStyles.buttonPrimaryDisabled,
                  ]}
                  onPress={handleLogin}
                  disabled={loading}
                >
                  {loading ? (
                    <View style={authStyles.loadingContainer}>
                      <ActivityIndicator size="small" color="#fff" />
                      <Text style={authStyles.buttonPrimaryText}>Memproses...</Text>
                    </View>
                  ) : (
                    <Text style={authStyles.buttonPrimaryText}>Masuk</Text>
                  )}
                </Pressable>

                {/* Register Link */}
                <View style={authStyles.footerContainer}>
                  <Text style={authStyles.footerText}>Belum punya akun?</Text>
                  <Pressable
                    onPress={() => router.push("/register")}
                    disabled={loading}
                  >
                    <Text style={authStyles.footerLink}>Daftar</Text>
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
