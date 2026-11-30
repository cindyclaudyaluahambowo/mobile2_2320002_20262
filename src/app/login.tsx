import { router } from "expo-router";
import { useState, useRef } from "react";
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
  StyleSheet,
  Platform,
  Keyboard,
  Alert,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import theme from "@/src/constants/theme";
import { loginApi, saveAuthSession } from "@/src/services/authService";
import MyMartLogo from "@/src/components/MyMartLogo";

export default function LoginScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  
  // DEBUG STATE
  const [debugInfo, setDebugInfo] = useState("");
  const emailInputRef = useRef<TextInput>(null);
  const passwordInputRef = useRef<TextInput>(null);

  // DIAGNOSTIC FUNCTIONS
  const testKeyboardManual = () => {
    setDebugInfo("Manual keyboard test triggered");
    Keyboard.dismiss();
    setTimeout(() => {
      emailInputRef.current?.focus();
      setDebugInfo("Email input focus() called");
    }, 100);
  };

  const quickLogin = () => {
    Alert.alert(
      "Quick Login",
      "Login as test user (cindy@test.com)?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Login",
          onPress: async () => {
            setEmail("cindy@test.com");
            setPassword("password");
            setLoading(true);
            try {
              const response = await loginApi({ 
                email: "cindy@test.com", 
                password: "password" 
              });
              
              if (response.success && response.token && response.user) {
                await saveAuthSession(response.user, response.token);
                router.replace("/(tabs)/home");
              }
            } catch (error) {
              setError(error instanceof Error ? error.message : "Login gagal");
            } finally {
              setLoading(false);
            }
          }
        }
      ]
    );
  };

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
        style={styles.gradient}
      >
        <SafeAreaView style={styles.safeArea}>
          <ScrollView 
            contentContainerStyle={styles.scroll}
            keyboardShouldPersistTaps="always"
          >
            {/* BRANDING */}
            <View style={styles.branding}>
              <MyMartLogo size={80} variant="icon" />
              <Text style={styles.title}>MyMart</Text>
              <Text style={styles.subtitle}>Sistem Manajemen Minimarket</Text>
            </View>

            {/* DIAGNOSTIC BUTTONS */}
            <View style={styles.diagnosticPanel}>
              <Text style={styles.diagnosticTitle}>🔧 Diagnostic Tools</Text>
              
              <View style={styles.diagnosticButtons}>
                <Pressable 
                  style={styles.diagButton}
                  onPress={() => router.push("/test-keyboard")}
                >
                  <Ionicons name="bug-outline" size={18} color="#FFF" />
                  <Text style={styles.diagButtonText}>Test Keyboard</Text>
                </Pressable>

                <Pressable 
                  style={styles.diagButton}
                  onPress={testKeyboardManual}
                >
                  <Ionicons name="refresh-outline" size={18} color="#FFF" />
                  <Text style={styles.diagButtonText}>Force Focus</Text>
                </Pressable>

                <Pressable 
                  style={styles.diagButton}
                  onPress={quickLogin}
                >
                  <Ionicons name="flash-outline" size={18} color="#FFF" />
                  <Text style={styles.diagButtonText}>Quick Login</Text>
                </Pressable>
              </View>

              {debugInfo ? (
                <View style={styles.debugBox}>
                  <Text style={styles.debugText}>{debugInfo}</Text>
                </View>
              ) : null}
            </View>

            {/* LOGIN CARD */}
            <View style={styles.card}>
              <Text style={styles.cardTitle}>Login ke Dashboard</Text>
              <Text style={styles.cardSubtitle}>
                Masuk untuk mengelola minimarket Anda
              </Text>

              {/* Error */}
              {error ? (
                <View style={styles.error}>
                  <Ionicons name="alert-circle" size={18} color={theme.colors.error} />
                  <Text style={styles.errorText}>{error}</Text>
                </View>
              ) : null}

              {/* EMAIL INPUT - ULTRA SIMPLE */}
              <View style={styles.group}>
                <Text style={styles.label}>Email</Text>
                <TextInput
                  ref={emailInputRef}
                  style={styles.input}
                  placeholder="nama@email.com"
                  placeholderTextColor="#999"
                  value={email}
                  onChangeText={(text) => {
                    setEmail(text);
                    setError("");
                    setDebugInfo(`Email changed: ${text.length} chars`);
                  }}
                  onFocus={() => setDebugInfo("✅ Email input focused")}
                  onBlur={() => setDebugInfo("❌ Email input blurred")}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoCorrect={false}
                  editable={!loading}
                  returnKeyType="next"
                  onSubmitEditing={() => passwordInputRef.current?.focus()}
                />
              </View>

              {/* PASSWORD INPUT - ULTRA SIMPLE */}
              <View style={styles.group}>
                <Text style={styles.label}>Password</Text>
                <View style={styles.passwordRow}>
                  <TextInput
                    ref={passwordInputRef}
                    style={styles.inputPassword}
                    placeholder="Masukkan password"
                    placeholderTextColor="#999"
                    value={password}
                    onChangeText={(text) => {
                      setPassword(text);
                      setError("");
                      setDebugInfo(`Password changed: ${text.length} chars`);
                    }}
                    onFocus={() => setDebugInfo("✅ Password input focused")}
                    onBlur={() => setDebugInfo("❌ Password input blurred")}
                    secureTextEntry={!showPassword}
                    autoCapitalize="none"
                    autoCorrect={false}
                    editable={!loading}
                    returnKeyType="done"
                    onSubmitEditing={handleLogin}
                  />
                  <Pressable 
                    onPress={() => setShowPassword(!showPassword)}
                    style={styles.eye}
                  >
                    <Ionicons
                      name={showPassword ? "eye-off-outline" : "eye-outline"}
                      size={22}
                      color="#666"
                    />
                  </Pressable>
                </View>
              </View>

              {/* LOGIN BUTTON */}
              <Pressable
                style={[styles.button, loading && styles.buttonDisabled]}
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
                    <ActivityIndicator size="small" color="#FFF" />
                  ) : (
                    <Text style={styles.buttonText}>Masuk ke Dashboard</Text>
                  )}
                </LinearGradient>
              </Pressable>

              {/* REGISTER LINK */}
              <View style={styles.footer}>
                <Text style={styles.footerText}>Belum punya akun? </Text>
                <Pressable onPress={() => router.push("/register")} disabled={loading}>
                  <Text style={styles.link}>Daftar Sekarang</Text>
                </Pressable>
              </View>
            </View>
          </ScrollView>
        </SafeAreaView>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  gradient: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  scroll: {
    flexGrow: 1,
    padding: 20,
    justifyContent: 'center',
  },
  
  // BRANDING
  branding: {
    alignItems: 'center',
    marginBottom: 40,
  },
  title: {
    fontSize: 36,
    fontWeight: '900',
    color: theme.colors.deepPink,
    marginTop: 16,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 15,
    fontWeight: '600',
    color: theme.colors.textSecondary,
  },
  
  // CARD
  card: {
    backgroundColor: '#FFF',
    borderRadius: 20,
    padding: 28,
    maxWidth: 440,
    width: '100%',
    alignSelf: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 8,
  },
  cardTitle: {
    fontSize: 24,
    fontWeight: '900',
    color: '#30252A',
    marginBottom: 6,
  },
  cardSubtitle: {
    fontSize: 14,
    color: '#898187',
    marginBottom: 24,
  },
  
  // ERROR
  error: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: theme.colors.errorBg,
    borderRadius: 12,
    padding: 12,
    marginBottom: 20,
  },
  errorText: {
    flex: 1,
    fontSize: 13,
    color: theme.colors.error,
    fontWeight: '600',
  },
  
  // FORM GROUP
  group: {
    marginBottom: 20,
  },
  label: {
    fontSize: 13,
    fontWeight: '700',
    color: '#30252A',
    marginBottom: 8,
  },
  
  // INPUT - ULTRA SIMPLE, NO WRAPPER
  input: {
    backgroundColor: '#FFF',
    borderWidth: 1.5,
    borderColor: '#F7D6DC',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 16,
    fontSize: 15,
    color: '#30252A',
    fontWeight: '600',
  },
  
  // PASSWORD ROW
  passwordRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF',
    borderWidth: 1.5,
    borderColor: '#F7D6DC',
    borderRadius: 12,
    paddingHorizontal: 16,
  },
  inputPassword: {
    flex: 1,
    paddingVertical: 16,
    fontSize: 15,
    color: '#30252A',
    fontWeight: '600',
  },
  eye: {
    padding: 8,
  },
  
  // BUTTON
  button: {
    borderRadius: 12,
    overflow: 'hidden',
    marginTop: 8,
    marginBottom: 20,
  },
  buttonGradient: {
    paddingVertical: 16,
    alignItems: 'center',
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  buttonText: {
    fontSize: 15,
    fontWeight: '900',
    color: '#FFF',
  },
  
  // FOOTER
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  footerText: {
    fontSize: 14,
    color: '#898187',
  },
  link: {
    fontSize: 14,
    fontWeight: '900',
    color: theme.colors.rosePink,
  },

  // DIAGNOSTIC PANEL
  diagnosticPanel: {
    backgroundColor: 'rgba(236, 122, 148, 0.1)',
    borderRadius: 16,
    padding: 16,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: 'rgba(236, 122, 148, 0.3)',
  },
  diagnosticTitle: {
    fontSize: 14,
    fontWeight: '900',
    color: theme.colors.deepPink,
    marginBottom: 12,
  },
  diagnosticButtons: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  diagButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: theme.colors.rosePink,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
  },
  diagButtonText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#FFF',
  },
  debugBox: {
    backgroundColor: 'rgba(255, 255, 255, 0.5)',
    borderRadius: 8,
    padding: 10,
    marginTop: 10,
  },
  debugText: {
    fontSize: 11,
    fontFamily: Platform.OS === 'ios' ? 'Courier' : 'monospace',
    color: theme.colors.deepPink,
    fontWeight: '600',
  },
});
