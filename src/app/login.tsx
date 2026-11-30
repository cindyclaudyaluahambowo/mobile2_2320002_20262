import { router } from "expo-router";
import { useState } from "react";
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
  StyleSheet,
  Platform,
  KeyboardAvoidingView,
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
          <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            style={styles.keyboardView}
            keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
          >
            <ScrollView 
              contentContainerStyle={styles.scroll}
              keyboardShouldPersistTaps="handled"
              showsVerticalScrollIndicator={false}
            >
            {/* BRANDING */}
            <View style={styles.branding}>
              <MyMartLogo size={80} variant="icon" />
              <Text style={styles.title}>MyMart</Text>
              <Text style={styles.subtitle}>Sistem Manajemen Minimarket</Text>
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
                  style={styles.input}
                  placeholder="nama@email.com"
                  placeholderTextColor="#999"
                  value={email}
                  onChangeText={(text) => {
                    setEmail(text);
                    setError("");
                  }}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoCorrect={false}
                  editable={!loading}
                  returnKeyType="next"
                />
              </View>

              {/* PASSWORD INPUT - ULTRA SIMPLE */}
              <View style={styles.group}>
                <Text style={styles.label}>Password</Text>
                <View style={styles.passwordRow}>
                  <TextInput
                    style={styles.inputPassword}
                    placeholder="Masukkan password"
                    placeholderTextColor="#999"
                    value={password}
                    onChangeText={(text) => {
                      setPassword(text);
                      setError("");
                    }}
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
          </KeyboardAvoidingView>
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
  keyboardView: {
    flex: 1,
  },
  scroll: {
    flexGrow: 1,
    padding: 20,
    justifyContent: 'center',
    minHeight: '100%',
  },
  
  // BRANDING
  branding: {
    alignItems: 'center',
    marginBottom: 32,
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
});
