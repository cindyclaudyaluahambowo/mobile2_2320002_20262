import { router } from "expo-router";
import { useState } from "react";
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
  StyleSheet,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import theme from "@/src/constants/theme";
import { loginApi, saveAuthSession } from "@/src/services/authService";
import MyMartLogo from "@/src/components/MyMartLogo";

/**
 * REFINED LOGIN SCREEN - MINIMALIST & CLEAN
 * - Single branding section (logo + title + tagline)
 * - Clean white login card as main focus
 * - No redundant elements
 * - Better spacing & hierarchy
 * - Professional & elegant design
 */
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
    <View style={styles.container}>
      <LinearGradient
        colors={theme.gradients.softBg}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
        style={styles.gradientBackground}
      >
        <SafeAreaView style={{ flex: 1 }} edges={["top", "bottom"]}>
          <KeyboardAvoidingView
            behavior={Platform.OS === "ios" ? "padding" : undefined}
            style={{ flex: 1 }}
            keyboardVerticalOffset={Platform.OS === "ios" ? 0 : 0}
          >
            <ScrollView
              contentContainerStyle={styles.scrollContent}
              showsVerticalScrollIndicator={false}
              keyboardShouldPersistTaps="handled"
              bounces={false}
            >
              <View style={styles.contentContainer}>
                {/* BRANDING SECTION - Single, Clean, No Repetition */}
                <View style={styles.brandingSection}>
                  <MyMartLogo size={80} variant="icon" />
                  <Text style={styles.brandTitle}>MyMart</Text>
                  <Text style={styles.brandTagline}>Sistem Manajemen Minimarket</Text>
                </View>

                {/* LOGIN CARD - Main Focus, Clean White Card */}
                <View style={styles.loginCard}>
                  {/* Card Header */}
                  <View style={styles.cardHeader}>
                    <Text style={styles.cardTitle}>Login ke Dashboard</Text>
                    <Text style={styles.cardSubtitle}>
                      Masuk untuk mengelola minimarket Anda
                    </Text>
                  </View>

                  {/* Error Message */}
                  {error ? (
                    <View style={styles.errorContainer}>
                      <Ionicons name="alert-circle" size={18} color={theme.colors.error} />
                      <Text style={styles.errorText}>{error}</Text>
                    </View>
                  ) : null}

                  {/* Email Input */}
                  <View style={styles.formGroup}>
                    <Text style={styles.inputLabel}>Email</Text>
                    <View
                      style={[
                        styles.inputContainer,
                        emailFocused && styles.inputContainerFocused,
                      ]}
                      pointerEvents="box-none"
                    >
                      <Ionicons
                        name="mail-outline"
                        size={20}
                        color={emailFocused ? theme.colors.rosePink : theme.colors.textTertiary}
                        style={styles.inputIcon}
                      />
                      <TextInput
                        style={styles.textInput}
                        placeholder="nama@email.com"
                        placeholderTextColor={theme.colors.textTertiary}
                        value={email}
                        onChangeText={(text) => {
                          setEmail(text);
                          setError("");
                        }}
                        onFocus={() => setEmailFocused(true)}
                        onBlur={() => setEmailFocused(false)}
                        keyboardType="email-address"
                        autoCapitalize="none"
                        autoCorrect={false}
                        editable={!loading}
                        returnKeyType="next"
                      />
                    </View>
                  </View>

                  {/* Password Input */}
                  <View style={styles.formGroup}>
                    <Text style={styles.inputLabel}>Password</Text>
                    <View
                      style={[
                        styles.inputContainer,
                        passwordFocused && styles.inputContainerFocused,
                      ]}
                      pointerEvents="box-none"
                    >
                      <Ionicons
                        name="lock-closed-outline"
                        size={20}
                        color={passwordFocused ? theme.colors.rosePink : theme.colors.textTertiary}
                        style={styles.inputIcon}
                      />
                      <TextInput
                        style={styles.textInput}
                        placeholder="Masukkan password"
                        placeholderTextColor={theme.colors.textTertiary}
                        value={password}
                        onChangeText={(text) => {
                          setPassword(text);
                          setError("");
                        }}
                        onFocus={() => setPasswordFocused(true)}
                        onBlur={() => setPasswordFocused(false)}
                        secureTextEntry={!showPassword}
                        autoCapitalize="none"
                        autoCorrect={false}
                        editable={!loading}
                        returnKeyType="done"
                        onSubmitEditing={handleLogin}
                      />
                      <Pressable
                        onPress={() => setShowPassword(!showPassword)}
                        style={styles.eyeButton}
                      >
                        <Ionicons
                          name={showPassword ? "eye-off-outline" : "eye-outline"}
                          size={20}
                          color={theme.colors.textSecondary}
                        />
                      </Pressable>
                    </View>
                  </View>

                  {/* Login Button */}
                  <Pressable
                    style={({ pressed }) => [
                      styles.loginButton,
                      pressed && styles.loginButtonPressed,
                      loading && styles.loginButtonDisabled,
                    ]}
                    onPress={handleLogin}
                    disabled={loading}
                  >
                    <LinearGradient
                      colors={theme.gradients.primary}
                      start={{ x: 0, y: 0 }}
                      end={{ x: 1, y: 1 }}
                      style={styles.loginButtonGradient}
                    >
                      {loading ? (
                        <View style={styles.loadingContainer}>
                          <ActivityIndicator size="small" color="#FFFFFF" />
                          <Text style={styles.buttonText}>Memproses...</Text>
                        </View>
                      ) : (
                        <View style={styles.buttonContent}>
                          <Text style={styles.buttonText}>Masuk ke Dashboard</Text>
                          <Ionicons name="arrow-forward" size={18} color="#FFFFFF" />
                        </View>
                      )}
                    </LinearGradient>
                  </Pressable>

                  {/* Register Link */}
                  <View style={styles.footerSection}>
                    <Text style={styles.footerText}>Belum punya akun?</Text>
                    <Pressable
                      onPress={() => router.push("/register")}
                      disabled={loading}
                    >
                      <Text style={styles.footerLink}>Daftar Sekarang</Text>
                    </Pressable>
                  </View>
                </View>
              </View>
            </ScrollView>
          </KeyboardAvoidingView>
        </SafeAreaView>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  gradientBackground: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 20,
    paddingTop: 40,
    paddingBottom: 40,
  },
  contentContainer: {
    maxWidth: 440,
    width: '100%',
    alignSelf: 'center',
    minHeight: 600,
    justifyContent: 'center',
  },

  // === BRANDING SECTION (Clean & Single - No Repetition) ===
  brandingSection: {
    alignItems: 'center',
    marginBottom: 40,
  },
  brandTitle: {
    fontSize: 36,
    fontWeight: '900',
    color: theme.colors.deepPink,
    marginTop: 16,
    marginBottom: 4,
    letterSpacing: -0.5,
  },
  brandTagline: {
    fontSize: 15,
    fontWeight: '600',
    color: theme.colors.textSecondary,
    textAlign: 'center',
  },

  // === LOGIN CARD (Main Focus - Clean White Card) ===
  loginCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 28,
    ...theme.shadows.lg,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  cardHeader: {
    marginBottom: 28,
  },
  cardTitle: {
    fontSize: 24,
    fontWeight: '900',
    color: theme.colors.textPrimary,
    marginBottom: 6,
    letterSpacing: -0.3,
  },
  cardSubtitle: {
    fontSize: 14,
    fontWeight: '500',
    color: theme.colors.textSecondary,
    lineHeight: 20,
  },

  // === ERROR MESSAGE ===
  errorContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: theme.colors.errorBg,
    borderRadius: 12,
    padding: 12,
    marginBottom: 20,
    borderLeftWidth: 3,
    borderLeftColor: theme.colors.error,
  },
  errorText: {
    flex: 1,
    fontSize: 13,
    color: theme.colors.error,
    fontWeight: '600',
    lineHeight: 18,
  },

  // === FORM INPUTS ===
  formGroup: {
    marginBottom: 20,
  },
  inputLabel: {
    fontSize: 13,
    fontWeight: '700',
    color: theme.colors.textPrimary,
    marginBottom: 8,
    letterSpacing: 0.2,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.cardBg,
    borderRadius: 12,
    paddingHorizontal: 14,
    height: 52,
    borderWidth: 1.5,
    borderColor: theme.colors.border,
  },
  inputContainerFocused: {
    borderColor: theme.colors.rosePink,
    backgroundColor: theme.colors.cardBg,
    ...theme.shadows.pink,
  },
  inputIcon: {
    marginRight: 10,
  },
  textInput: {
    flex: 1,
    fontSize: 15,
    color: theme.colors.textPrimary,
    fontWeight: '600',
  },
  eyeButton: {
    padding: 6,
    marginLeft: 6,
  },

  // === LOGIN BUTTON ===
  loginButton: {
    borderRadius: 12,
    overflow: 'hidden',
    marginTop: 8,
    marginBottom: 20,
  },
  loginButtonGradient: {
    height: 52,
    alignItems: 'center',
    justifyContent: 'center',
    ...theme.shadows.pink,
  },
  loginButtonPressed: {
    opacity: 0.9,
    transform: [{ scale: 0.98 }],
  },
  loginButtonDisabled: {
    opacity: 0.6,
  },
  buttonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  buttonText: {
    fontSize: 15,
    fontWeight: '900',
    color: '#FFFFFF',
    letterSpacing: 0.3,
  },
  loadingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },

  // === FOOTER ===
  footerSection: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6,
    paddingTop: 8,
  },
  footerText: {
    fontSize: 14,
    color: theme.colors.textSecondary,
    fontWeight: '500',
  },
  footerLink: {
    fontSize: 14,
    fontWeight: '900',
    color: theme.colors.rosePink,
  },
});
