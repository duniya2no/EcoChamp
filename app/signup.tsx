import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  TouchableOpacity,
  Animated,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing, Typography, BorderRadius, Shadow } from '../constants/Theme';
import { authService } from '../services/auth';
import { useStore } from '../store/useStore';
import { configService } from '../services/config';
import { refreshSupabaseClient } from '../services/supabase';

export default function SignupScreen() {
  const router = useRouter();
  const { setUser } = useStore();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showAnonKey, setShowAnonKey] = useState(false);
  const [fadeAnim] = useState(new Animated.Value(0));
  const [slideAnim] = useState(new Animated.Value(50));
  
  // Supabase configuration state
  const [supabaseUrl, setSupabaseUrl] = useState('');
  const [supabaseAnonKey, setSupabaseAnonKey] = useState('');
  const [showConfig, setShowConfig] = useState(false);
  const [configLoading, setConfigLoading] = useState(false);

  React.useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.spring(slideAnim, {
        toValue: 0,
        friction: 8,
        tension: 40,
        useNativeDriver: true,
      }),
    ]).start();

    // Load existing config
    const loadConfig = async () => {
      const url = await configService.getSupabaseUrl();
      const key = await configService.getSupabaseAnonKey();
      if (url && key) {
        setSupabaseUrl(url);
        setSupabaseAnonKey(key);
      } else {
        // Show config if not configured
        const isConfigured = await authService.isConfigured();
        setShowConfig(!isConfigured);
      }
    };
    loadConfig();
  }, []);

  const validateForm = () => {
    if (!name.trim() || !email.trim()) {
      Alert.alert('Error', 'Please fill in all fields');
      return false;
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      Alert.alert('Error', 'Please enter a valid email address');
      return false;
    }

    return true;
  };

  const handleSaveConfig = async () => {
    if (!supabaseUrl.trim() || !supabaseAnonKey.trim()) {
      Alert.alert('Error', 'Please enter both Supabase URL and Anon Key');
      return;
    }

    setConfigLoading(true);
    try {
      await configService.setSupabaseConfig(supabaseUrl.trim(), supabaseAnonKey.trim());
      await refreshSupabaseClient();
      setShowConfig(false);
      Alert.alert('Success', 'Supabase configuration saved!');
    } catch (error: any) {
      Alert.alert('Error', 'Failed to save configuration. Please try again.');
    } finally {
      setConfigLoading(false);
    }
  };

  const handleSignup = async () => {
    if (!validateForm()) return;

    // Check if Supabase is configured
    const isConfigured = await authService.isConfigured();
    if (!isConfigured) {
      setShowConfig(true);
      return;
    }

    setLoading(true);
    const { error } = await authService.sendOTP(email.trim());

    setLoading(false);

    if (error) {
      // Check if it's a configuration error
      if (error?.message?.includes('not configured') || error?.message?.includes('Supabase')) {
        setShowConfig(true);
        return;
      }
      Alert.alert('Error', error.message || 'Failed to send verification code. Please try again.');
      return;
    }

    // Navigate to OTP verification screen with email and name
    router.push({
      pathname: '/verify-otp',
      params: {
        email: email.trim(),
        name: name.trim(),
      },
    });
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <Animated.View
          style={[
            styles.content,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            },
          ]}
        >
          {/* Header */}
          <View style={styles.header}>
            <TouchableOpacity
              onPress={() => router.back()}
              style={styles.backButton}
            >
              <Ionicons name="arrow-back" size={24} color={Colors.gray[700]} />
            </TouchableOpacity>
            <Animated.View
              style={[
                styles.iconContainer,
                {
                  transform: [
                    {
                      scale: fadeAnim.interpolate({
                        inputRange: [0, 1],
                        outputRange: [0.5, 1],
                      }),
                    },
                  ],
                },
              ]}
            >
              <Ionicons name="leaf" size={64} color={Colors.primary} />
            </Animated.View>
            <Text style={styles.title}>Join EcoChamp</Text>
            <Text style={styles.subtitle}>Start tracking your carbon footprint today</Text>
          </View>

          {/* Form */}
          <View style={styles.form}>
            {/* Supabase Configuration Section */}
            {showConfig && (
              <View style={styles.configSection}>
                <View style={styles.configHeader}>
                  <Ionicons name="settings-outline" size={20} color={Colors.primary} />
                  <Text style={styles.configTitle}>Supabase Configuration</Text>
                  <TouchableOpacity
                    onPress={() => setShowConfig(false)}
                    style={styles.closeButton}
                  >
                    <Ionicons name="close" size={20} color={Colors.gray[600]} />
                  </TouchableOpacity>
                </View>
                
                <View style={styles.inputContainer}>
                  <Ionicons name="link-outline" size={20} color={Colors.gray[400]} style={styles.inputIcon} />
                  <TextInput
                    style={styles.input}
                    placeholder="Supabase URL (e.g., https://xxxxx.supabase.co)"
                    placeholderTextColor={Colors.gray[400]}
                    value={supabaseUrl}
                    onChangeText={setSupabaseUrl}
                    autoCapitalize="none"
                    keyboardType="url"
                    autoComplete="off"
                  />
                </View>

                <View style={styles.inputContainer}>
                  <Ionicons name="key-outline" size={20} color={Colors.gray[400]} style={styles.inputIcon} />
                  <TextInput
                    style={styles.input}
                    placeholder="Supabase Anon Key"
                    placeholderTextColor={Colors.gray[400]}
                    value={supabaseAnonKey}
                    onChangeText={setSupabaseAnonKey}
                    autoCapitalize="none"
                    secureTextEntry={!showAnonKey}
                    autoComplete="off"
                  />
                  <TouchableOpacity
                    onPress={() => setShowAnonKey(!showAnonKey)}
                    style={styles.eyeIcon}
                  >
                    <Ionicons
                      name={showAnonKey ? 'eye-outline' : 'eye-off-outline'}
                      size={20}
                      color={Colors.gray[400]}
                    />
                  </TouchableOpacity>
                </View>

                <TouchableOpacity
                  style={[styles.configButton, configLoading && styles.buttonDisabled]}
                  onPress={handleSaveConfig}
                  disabled={configLoading}
                >
                  <Text style={styles.configButtonText}>
                    {configLoading ? 'Saving...' : 'Save Configuration'}
                  </Text>
                </TouchableOpacity>

                <View style={styles.configInfo}>
                  <Ionicons name="information-circle-outline" size={16} color={Colors.info} />
                  <Text style={styles.configInfoText}>
                    Get these from your Supabase project: Settings → API
                  </Text>
                </View>
              </View>
            )}

            {!showConfig && (
              <TouchableOpacity
                style={styles.configToggle}
                onPress={() => setShowConfig(true)}
              >
                <Ionicons name="settings-outline" size={16} color={Colors.primary} />
                <Text style={styles.configToggleText}>Configure Supabase</Text>
              </TouchableOpacity>
            )}

            <View style={styles.inputContainer}>
              <Ionicons name="person-outline" size={20} color={Colors.gray[400]} style={styles.inputIcon} />
              <TextInput
                style={styles.input}
                placeholder="Full Name"
                placeholderTextColor={Colors.gray[400]}
                value={name}
                onChangeText={setName}
                autoCapitalize="words"
              />
            </View>

            <View style={styles.inputContainer}>
              <Ionicons name="mail-outline" size={20} color={Colors.gray[400]} style={styles.inputIcon} />
              <TextInput
                style={styles.input}
                placeholder="Email"
                placeholderTextColor={Colors.gray[400]}
                value={email}
                onChangeText={setEmail}
                autoCapitalize="none"
                keyboardType="email-address"
                autoComplete="email"
              />
            </View>

            <View style={styles.infoBox}>
              <Ionicons name="information-circle-outline" size={20} color={Colors.info} />
              <Text style={styles.infoText}>
                We'll send a verification code to your email
              </Text>
            </View>

            <TouchableOpacity
              style={[styles.button, loading && styles.buttonDisabled]}
              onPress={handleSignup}
              disabled={loading}
            >
              <Text style={styles.buttonText}>
                {loading ? 'Sending Code...' : 'Send Verification Code'}
              </Text>
            </TouchableOpacity>

            <View style={styles.footer}>
              <Text style={styles.footerText}>Already have an account? </Text>
              <TouchableOpacity onPress={() => router.push('/login')}>
                <Text style={styles.footerLink}>Sign In</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Animated.View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.gray[50],
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: Spacing.lg,
  },
  content: {
    width: '100%',
  },
  header: {
    alignItems: 'center',
    marginBottom: Spacing.xl,
  },
  backButton: {
    position: 'absolute',
    left: 0,
    top: 0,
    padding: Spacing.sm,
  },
  iconContainer: {
    marginBottom: Spacing.lg,
    marginTop: Spacing.md,
  },
  title: {
    ...Typography.h1,
    color: Colors.gray[900],
    marginBottom: Spacing.sm,
  },
  subtitle: {
    ...Typography.body,
    color: Colors.gray[600],
    textAlign: 'center',
  },
  form: {
    width: '100%',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.lg,
    borderWidth: 1,
    borderColor: Colors.gray[200],
    marginBottom: Spacing.md,
    paddingHorizontal: Spacing.md,
    ...Shadow.sm,
  },
  inputIcon: {
    marginRight: Spacing.sm,
  },
  input: {
    flex: 1,
    ...Typography.body,
    color: Colors.gray[900],
    paddingVertical: Spacing.md,
  },
  eyeIcon: {
    padding: Spacing.xs,
  },
  button: {
    backgroundColor: Colors.primary,
    borderRadius: BorderRadius.lg,
    paddingVertical: Spacing.md,
    alignItems: 'center',
    marginTop: Spacing.md,
    ...Shadow.md,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  buttonText: {
    ...Typography.h3,
    color: Colors.white,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: Spacing.lg,
  },
  footerText: {
    ...Typography.body,
    color: Colors.gray[600],
  },
  footerLink: {
    ...Typography.body,
    color: Colors.primary,
    fontWeight: '600',
  },
  infoBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.info + '15',
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    marginBottom: Spacing.md,
    gap: Spacing.sm,
  },
  infoText: {
    ...Typography.caption,
    color: Colors.info,
    flex: 1,
  },
  configSection: {
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    marginBottom: Spacing.md,
    borderWidth: 2,
    borderColor: Colors.primary,
    ...Shadow.sm,
  },
  configHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.md,
    gap: Spacing.sm,
  },
  configTitle: {
    ...Typography.h3,
    color: Colors.gray[900],
    flex: 1,
  },
  closeButton: {
    padding: Spacing.xs,
  },
  configButton: {
    backgroundColor: Colors.primary,
    borderRadius: BorderRadius.md,
    paddingVertical: Spacing.sm,
    alignItems: 'center',
    marginTop: Spacing.sm,
    ...Shadow.sm,
  },
  configButtonText: {
    ...Typography.body,
    color: Colors.white,
    fontWeight: '600',
  },
  configInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: Spacing.sm,
    gap: Spacing.xs,
  },
  configInfoText: {
    ...Typography.caption,
    color: Colors.info,
    flex: 1,
  },
  configToggle: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.sm,
    marginBottom: Spacing.md,
    gap: Spacing.xs,
  },
  configToggleText: {
    ...Typography.body,
    color: Colors.primary,
    fontWeight: '500',
  },
});
