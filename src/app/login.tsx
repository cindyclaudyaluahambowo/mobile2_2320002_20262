import { router } from "expo-router";
import { useState } from "react";
import {
  ActivityIndicator,
  Dimensions,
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
import InteractiveBranding from "@/src/components/InteractiveBranding";

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const IS_TABLET = SCREEN_WIDTH >= 768;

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

  const renderLoginForm = () => (
    <View style={styles.loginCard}>
      <LinearGradient
        colors={['#FFFFFF', '#FFFFFFEE']}
        style={styles.loginCardGradient}
      >
        {/* Logo Header */}
        <View style={styles.logoContainer}>
          <MyMartLogo size={68} variant="icon" />
          <Text style={styles.loginTitle}>MyMart</Text>
          <Text style={styles.loginSubtitle}>Login ke Dashboard</Text>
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
          <Text style={styles.formLabel}>Email</Text>
          <View
            style={[
              styles.inputContainer,
              emailFocused && styles.inputContainerFocused,
            ]}
          >
            <Ionicons
              name="mail-outline"
              size={20}
              color={emailFocused ? theme.colors.rosePink : theme.colors.textTertiary}
              style={{ marginRight: 12 }}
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
              editable={!loading}
            />
          </View>
        </View>

        {/* Password Input */}
        <View style={styles.formGroup}>
          <Text style={styles.formLabel}>Password</Text>
          <View
            style={[
              styles.inputContainer,
              passwordFocused && styles.inputContainerFocused,
            ]}
          >
            <Ionicons
              name="lock-closed-outline"
              size={20}
              color={passwordFocused ? theme.colors.rosePink : theme.colors.textTertiary}
              style={{ marginRight: 12 }}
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
              editable={!loading}
            />
            <Pressable
              onPress={() => setShowPassword(!showPassword)}
              style={styles.eyeToggle}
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
            styles.buttonPrimary,
            pressed && styles.buttonPrimaryPressed,
            loading && styles.buttonPrimaryDisabled,
          ]}
          onPress={handleLogin}
          disabled={loading}
        >
          <LinearGradient
            colors={theme.gradients.primary}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.buttonGradient}
          >
            {loading ? (
              <View style={styles.loadingContainer}>
                <ActivityIndicator size="small" color="#fff" />
                <Text style={styles.buttonText}>Memproses...</Text>
              </View>
            ) : (
              <View style={styles.buttonContent}>
                <Text style={styles.buttonText}>Masuk ke Dashboard</Text>
                <Ionicons name="arrow-forward" size={20} color="#FFFFFF" />
              </View>
            )}
          </LinearGradient>
        </Pressable>

        {/* Register Link */}
        <View style={styles.footerContainer}>
          <Text style={styles.footerText}>Belum punya akun?</Text>
          <Pressable
            onPress={() => router.push("/register")}
            disabled={loading}
          >
            <Text style={styles.footerLink}>Daftar Sekarang</Text>
          </Pressable>
        </View>

        {/* Decorative Elements */}
        <View style={styles.decorDot1} />
        <View style={styles.decorDot2} />
      </LinearGradient>
    </View>
  );

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={theme.gradients.softBg}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
        style={styles.gradientBackground}
      >
        <SafeAreaView style={{ flex: 1 }} edges={["top"]}>
          <KeyboardAvoidingView
            behavior={Platform.OS === "ios" ? "padding" : "height"}
            style={{ flex: 1 }}
          >
            <ScrollView
              contentContainerStyle={styles.scrollContent}
              showsVerticalScrollIndicator={false}
              keyboardShouldPersistTaps="handled"
            >
              {IS_TABLET ? (
                // TABLET/DESKTOP: Two Column Layout
                <View style={styles.twoColumnLayout}>
                  {/* Left: Interactive Branding */}
                  <View style={styles.brandingSection}>
                    <InteractiveBranding />
                  </View>
                  
                  {/* Right: Login Form */}
                  <View style={styles.formSection}>
                    {renderLoginForm()}
                  </View>
                </View>
              ) : (
                // MOBILE: Stacked Layout
                <View style={styles.mobileLayout}>
                  {/* Top: Compact Branding */}
                  <View style={styles.mobileBrandingHeader}>
                    <MyMartLogo size={60} variant="icon" />
                    <Text style={styles.mobileBrandTitle}>MyMart</Text>
                    <Text style={styles.mobileBrandSubtitle}>Sistem Manajemen Minimarket</Text>
                  </View>
                  
                  {/* Bottom: Login Form */}
                  {renderLoginForm()}
                </View>
              )}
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
    padding: IS_TABLET ? 32 : 20,
    paddingBottom: IS_TABLET ? 32 : 40,
  },
  
  // === TWO COLUMN LAYOUT (Tablet/Desktop) ===
  twoColumnLayout: {
    flexDirection: 'row',
    gap: 32,
    minHeight: 600,
  },
  brandingSection: {
    flex: 1.2,
    justifyContent: 'center',
  },
  formSection: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  // === MOBILE LAYOUT ===
  mobileLayout: {
    gap: 32,
  },
  mobileBrandingHeader: {
    alignItems: 'center',
    paddingVertical: 24,
  },
  mobileBrandTitle: {
    fontSize: 32,
    fontWeight: '900',
    color: theme.colors.deepPink,
    marginTop: 16,
    marginBottom: 4,
    letterSpacing: -0.5,
  },
  mobileBrandSubtitle: {
    fontSize: 14,
    fontWeight: '600',
    color: theme.colors.textSecondary,
    textAlign: 'center',
  },

  // === LOGIN CARD ===
  loginCard: {
    width: '100%',
    maxWidth: 440,
    borderRadius: 24,
    overflow: 'hidden',
    ...theme.shadows.xl,
  },
  loginCardGradient: {
    padding: 32,
    position: 'relative',
  },

  // === LOGO & HEADER ===
  logoContainer: {
    alignItems: 'center',
    marginBottom: 32,
  },
  loginTitle: {
    fontSize: 28,
    fontWeight: '900',
    color: theme.colors.deepPink,
    marginTop: 16,
    marginBottom: 4,
    letterSpacing: -0.5,
  },
  loginSubtitle: {
    fontSize: 14,
    fontWeight: '600',
    color: theme.colors.textSecondary,
  },

  // === ERROR MESSAGE ===
  errorContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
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
  },

  // === FORM INPUTS ===
  formGroup: {
    marginBottom: 20,
  },
  formLabel: {
    fontSize: 13,
    fontWeight: '700',
    color: theme.colors.textPrimary,
    marginBottom: 8,
    letterSpacing: 0.3,
    textTransform: 'uppercase',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.cardBg,
    borderRadius: 14,
    paddingHorizontal: 16,
    height: 56,
    borderWidth: 2,
    borderColor: theme.colors.border,
    ...theme.shadows.sm,
  },
  inputContainerFocused: {
    borderColor: theme.colors.rosePink,
    backgroundColor: theme.colors.cardBg,
    ...theme.shadows.pink,
  },
  textInput: {
    flex: 1,
    fontSize: 15,
    color: theme.colors.textPrimary,
    fontWeight: '600',
  },
  eyeToggle: {
    padding: 8,
    marginLeft: 8,
  },

  // === BUTTON ===
  buttonPrimary: {
    borderRadius: 14,
    overflow: 'hidden',
    marginTop: 8,
    marginBottom: 24,
  },
  buttonGradient: {
    height: 56,
    alignItems: 'center',
    justifyContent: 'center',
    ...theme.shadows.pinkStrong,
  },
  buttonPrimaryPressed: {
    opacity: 0.9,
    transform: [{ scale: 0.98 }],
  },
  buttonPrimaryDisabled: {
    opacity: 0.6,
  },
  buttonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '900',
    color: '#FFFFFF',
    letterSpacing: 0.5,
  },
  loadingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },

  // === FOOTER ===
  footerContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6,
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

  // === DECORATIVE ELEMENTS ===
  decorDot1: {
    position: 'absolute',
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: theme.colors.softPink + '20',
    top: -20,
    right: -20,
  },
  decorDot2: {
    position: 'absolute',
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: theme.colors.blushPink + '15',
    bottom: -15,
    left: -15,
  },
});
