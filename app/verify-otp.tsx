import React, { useState, useEffect, useRef } from 'react';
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
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Spacing, Typography, BorderRadius, Shadow } from '../constants/Theme';
import { authService } from '../services/auth';
import { useStore } from '../store/useStore';
import { configService } from '../services/config';
import { refreshSupabaseClient } from '../services/supabase';

export default function VerifyOTPScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const { setUser } = useStore();
  const email = (params.email as string) || '';
  const name = (params.name as string) || '';
  
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [loading, setLoading] = useState(false);
  const [resendLoading, setResendLoading] = useState(false);
  const [countdown, setCountdown] = useState(60);
  const [showAnonKey, setShowAnonKey] = useState(false);
  const [fadeAnim] = useState(new Animated.Value(0));
  const [slideAnim] = useState(new Animated.Value(50));
  const inputRefs = useRef<(TextInput | null)[]>([]);
  
  // Supabase configuration state
  const [supabaseUrl, setSupabaseUrl] = useState('');
  const [supabaseAnonKey, setSupabaseAnonKey] = useState('');
  const [showConfig, setShowConfig] = useState(false);
  const [configLoading, setConfigLoading] = useState(false);

  useEffect(() => {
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

    // Start countdown timer
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleOtpChange = (value: string, index: number) => {
    if (value.length > 1) return; // Only allow single digit

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Auto-focus next input
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }

    // Auto-submit when all 6 digits are entered
    if (newOtp.every((digit) => digit !== '') && newOtp.length === 6) {
      handleVerify(newOtp.join(''));
    }
  };

  const handleKeyPress = (key: string, index: number) => {
    if (key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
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

  const handleVerify = async (otpCode?: string) => {
    const otpCodeToVerify = otpCode || otp.join('');
    
    if (otpCodeToVerify.length !== 6) {
      Alert.alert('Error', 'Please enter the complete 6-digit code');
      return;
    }

    if (!email) {
      Alert.alert('Error', 'Email not found. Please try again.');
      router.replace('/signup');
      return;
    }

    // Check if Supabase is configured
    const isConfigured = await authService.isConfigured();
    if (!isConfigured) {
      setShowConfig(true);
      Alert.alert(
        'Configuration Required',
        'Please enter your Supabase URL and Anon Key to continue.',
        [{ text: 'OK' }]
      );
      return;
    }

    setLoading(true);
    const { user, error } = await authService.verifyOTP(email, otpCodeToVerify, name || undefined);

    setLoading(false);

    if (error || !user) {
      // Check if it's a configuration error
      if (error?.message?.includes('not configured') || error?.message?.includes('Supabase')) {
        setShowConfig(true);
        return;
      }
      Alert.alert('Verification Failed', error?.message || 'Invalid OTP code. Please try again.');
      // Clear OTP on error
      setOtp(['', '', '', '', '', '']);
      inputRefs.current[0]?.focus();
      return;
    }

    setUser(user);
    
    if (name) {
      // Signup flow
      Alert.alert('Success', 'Email verified successfully!', [
        {
          text: 'OK',
          onPress: () => router.replace('/(tabs)'),
        },
      ]);
    } else {
      // Login flow - go directly to tabs
      router.replace('/(tabs)');
    }
  };

  const handleResendOTP = async () => {
    if (countdown > 0) {
      Alert.alert('Please Wait', `You can resend OTP in ${countdown} seconds`);
      return;
    }

    if (!email) {
      Alert.alert('Error', 'Email not found. Please sign up again.');
      router.replace('/signup');
      return;
    }

    // Check if Supabase is configured
    const isConfigured = await authService.isConfigured();
    if (!isConfigured) {
      setShowConfig(true);
      return;
    }

    setResendLoading(true);
    // Use 'signup' type for both signup and login flows (Supabase uses 'signup' for email OTP)
    const otpType: 'signup' | 'email_change' = 'signup';
    const { error } = await authService.resendOTP(email, otpType);

    setResendLoading(false);

    if (error) {
      // Check if it's a configuration error
      if (error?.message?.includes('not configured') || error?.message?.includes('Supabase')) {
        setShowConfig(true);
        return;
      }
      Alert.alert('Error', error.message || 'Failed to resend OTP. Please try again.');
      return;
    }

    Alert.alert('Success', 'OTP code has been resent to your email');
    setCountdown(60);
    setOtp(['', '', '', '', '', '']);
    inputRefs.current[0]?.focus();

    // Restart countdown
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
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
              <Ionicons name="mail" size={64} color={Colors.primary} />
            </Animated.View>
            <Text style={styles.title}>Verify Your Email</Text>
            <Text style={styles.subtitle}>
              We've sent a 6-digit code to{'\n'}
              <Text style={styles.emailText}>{email}</Text>
            </Text>
          </View>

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

          {/* OTP Input */}
          <View style={styles.otpContainer}>
            {otp.map((digit, index) => (
              <TextInput
                key={index}
                ref={(ref) => { inputRefs.current[index] = ref; }}
                style={[
                  styles.otpInput,
                  digit && styles.otpInputFilled,
                ]}
                value={digit}
                onChangeText={(value) => handleOtpChange(value, index)}
                onKeyPress={({ nativeEvent }) => handleKeyPress(nativeEvent.key, index)}
                keyboardType="number-pad"
                maxLength={1}
                selectTextOnFocus
                autoFocus={index === 0}
              />
            ))}
          </View>

          {/* Verify Button */}
          <TouchableOpacity
            style={[styles.button, loading && styles.buttonDisabled]}
            onPress={() => handleVerify()}
            disabled={loading || otp.some((digit) => !digit)}
          >
            <Text style={styles.buttonText}>
              {loading ? 'Verifying...' : 'Verify Email'}
            </Text>
          </TouchableOpacity>

          {/* Resend OTP */}
          <View style={styles.resendContainer}>
            <Text style={styles.resendText}>Didn't receive the code? </Text>
            {countdown > 0 ? (
              <Text style={styles.countdownText}>
                Resend in {countdown}s
              </Text>
            ) : (
              <TouchableOpacity
                onPress={handleResendOTP}
                disabled={resendLoading}
              >
                <Text style={styles.resendLink}>
                  {resendLoading ? 'Sending...' : 'Resend Code'}
                </Text>
              </TouchableOpacity>
            )}
          </View>

          {/* Change Email */}
          <TouchableOpacity
            style={styles.changeEmailButton}
            onPress={() => router.replace('/signup')}
          >
            <Text style={styles.changeEmailText}>Change Email Address</Text>
          </TouchableOpacity>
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
    lineHeight: 24,
  },
  emailText: {
    fontWeight: '600',
    color: Colors.primary,
  },
  otpContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: Spacing.xl,
    gap: Spacing.sm,
  },
  otpInput: {
    flex: 1,
    height: 60,
    borderWidth: 2,
    borderColor: Colors.gray[300],
    borderRadius: BorderRadius.lg,
    backgroundColor: Colors.white,
    textAlign: 'center',
    ...Typography.h2,
    color: Colors.gray[900],
    ...Shadow.sm,
  },
  otpInputFilled: {
    borderColor: Colors.primary,
    backgroundColor: Colors.primary + '10',
  },
  button: {
    backgroundColor: Colors.primary,
    borderRadius: BorderRadius.lg,
    paddingVertical: Spacing.md,
    alignItems: 'center',
    marginBottom: Spacing.md,
    ...Shadow.md,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  buttonText: {
    ...Typography.h3,
    color: Colors.white,
  },
  resendContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  resendText: {
    ...Typography.body,
    color: Colors.gray[600],
  },
  resendLink: {
    ...Typography.body,
    color: Colors.primary,
    fontWeight: '600',
  },
  countdownText: {
    ...Typography.body,
    color: Colors.gray[500],
    fontWeight: '600',
  },
  changeEmailButton: {
    alignItems: 'center',
    padding: Spacing.md,
  },
  changeEmailText: {
    ...Typography.caption,
    color: Colors.gray[500],
    textDecorationLine: 'underline',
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
});
