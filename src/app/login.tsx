import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  ScrollView,
  Pressable,
  Platform,
  StatusBar,
  TextInput,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export default function LoginScreen() {
  const insets = useSafeAreaInsets();
  const theme = useTheme();
  const router = useRouter();

  // Input states
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = () => {
    // Navigate straight to dashboard index
    router.replace('/');
  };

  const handleSignUpRedirect = () => {
    router.push('/signup');
  };

  return (
    <View style={[styles.mainContainer, { backgroundColor: theme.background }]}>
      <StatusBar barStyle="light-content" backgroundColor={theme.primary} />

      {/* 🟢 Top Green Branding Banner */}
      <View style={[styles.headerBlock, { backgroundColor: theme.primary, paddingTop: insets.top + Spacing.six }]}>
        <View style={styles.titleWrapper}>
          <ThemedText style={styles.appTitle} themeColor="backgroundElement">
            Bachat Vault
          </ThemedText>
          <ThemedText style={styles.appSubtitle} themeColor="backgroundElement">
            Spend smart, save smarter • Login
          </ThemedText>
        </View>
      </View>

      {/* ⚪ Login Container */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        style={styles.scrollView}
      >
        <View style={styles.contentPusher} />

        {/* 💳 Overlapping Login Card */}
        <ThemedView type="backgroundElement" style={styles.loginCard}>
          <ThemedText style={styles.cardHeaderTitle}>
            Welcome Back!
          </ThemedText>
          <ThemedText style={styles.cardHeaderDesc} themeColor="textSecondary">
            Sign in to check your balances, budgets, and savings goals.
          </ThemedText>

          {/* User ID / Email Input */}
          <View style={styles.inputContainer}>
            <TextInput
              placeholder="Email Address or ID"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              placeholderTextColor={theme.textSecondary}
              style={[styles.formInput, { backgroundColor: theme.background, color: theme.text }]}
            />
          </View>

          {/* Password Input with visibility toggle */}
          <View style={styles.inputContainer}>
            <View style={styles.passwordWrapper}>
              <TextInput
                placeholder="Password"
                value={password}
                onChangeText={setPassword}
                secureTextEntry={!showPassword}
                autoCapitalize="none"
                placeholderTextColor={theme.textSecondary}
                style={[styles.formInput, styles.passwordInput, { backgroundColor: theme.background, color: theme.text }]}
              />
              <Pressable 
                onPress={() => setShowPassword(!showPassword)}
                style={styles.eyeToggleBtn}
              >
                <ThemedText style={styles.eyeEmoji}>{showPassword ? '👁️' : '🙈'}</ThemedText>
              </Pressable>
            </View>
          </View>

          {/* Forgot Password action link */}
          <Pressable 
            onPress={() => router.push('/forgot-password')}
            style={styles.forgotPasswordPress}
          >
            <ThemedText style={styles.forgotText} themeColor="secondary">
              Forgot Password?
            </ThemedText>
          </Pressable>

          {/* Login Action CTA */}
          <Pressable 
            onPress={handleLogin} 
            style={[styles.loginCTA, { backgroundColor: theme.primary }]}
          >
            <ThemedText style={styles.loginCTAText} themeColor="backgroundElement">
              Login to Account
            </ThemedText>
          </Pressable>

          {/* Biometrics divider */}
          <View style={styles.biometricDividerRow}>
            <View style={[styles.divLine, { backgroundColor: theme.border }]} />
            <ThemedText style={styles.divText} themeColor="textSecondary">Or Quick Login</ThemedText>
            <View style={[styles.divLine, { backgroundColor: theme.border }]} />
          </View>

          {/* 🖐️ Biometric Fingerprint Button */}
          <Pressable style={styles.fingerprintPressContainer}>
            <View style={[styles.fingerprintCircle, { backgroundColor: theme.backgroundSelected }]}>
              <ThemedText style={styles.fingerprintEmoji}>🖐️</ThemedText>
            </View>
            <ThemedText style={styles.fingerprintLabel} themeColor="textSecondary">
              Use Biometric Fingerprint
            </ThemedText>
          </Pressable>
        </ThemedView>

        {/* 🆕 Signup Link row */}
        <View style={styles.signUpRow}>
          <ThemedText style={styles.signUpMutedText} themeColor="textSecondary">
            Don't have an account? 
          </ThemedText>
          <Pressable onPress={handleSignUpRedirect}>
            <ThemedText style={styles.signUpActiveText} themeColor="secondary">
              {" "}Create Account
            </ThemedText>
          </Pressable>
        </View>

        {/* Padding offset */}
        <View style={{ height: Spacing.six }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
  },
  scrollContent: {
    paddingHorizontal: Spacing.four,
  },
  headerBlock: {
    height: 250,
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
    paddingHorizontal: Spacing.four,
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    justifyContent: 'center',
    alignItems: 'center',
  },
  titleWrapper: {
    alignItems: 'center',
    gap: Spacing.one,
  },
  appTitle: {
    fontSize: 32,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  appSubtitle: {
    fontSize: 14,
    opacity: 0.85,
    fontWeight: '500',
  },
  contentPusher: {
    height: 180,
  },
  loginCard: {
    borderRadius: 24,
    padding: Spacing.five,
    shadowColor: '#1A3E36',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.1,
    shadowRadius: 20,
    elevation: 4,
    marginBottom: Spacing.four,
  },
  cardHeaderTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#1A3E36',
    marginBottom: Spacing.one,
    textAlign: 'center',
  },
  cardHeaderDesc: {
    fontSize: 12,
    textAlign: 'center',
    lineHeight: 18,
    marginBottom: Spacing.four,
    paddingHorizontal: Spacing.two,
  },
  inputContainer: {
    marginBottom: Spacing.three,
  },
  formInput: {
    height: 48,
    borderRadius: 14,
    paddingHorizontal: Spacing.three,
    fontSize: 14,
    fontWeight: '600',
  },
  passwordWrapper: {
    position: 'relative',
    justifyContent: 'center',
  },
  passwordInput: {
    width: '100%',
    paddingRight: Spacing.six,
  },
  eyeToggleBtn: {
    position: 'absolute',
    right: Spacing.three,
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  eyeEmoji: {
    fontSize: 16,
  },
  forgotPasswordPress: {
    alignSelf: 'flex-end',
    marginBottom: Spacing.four,
  },
  forgotText: {
    fontSize: 12,
    fontWeight: '700',
  },
  loginCTA: {
    height: 48,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 2,
    marginBottom: Spacing.four,
  },
  loginCTAText: {
    fontSize: 14,
    fontWeight: '800',
  },
  biometricDividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
    marginBottom: Spacing.four,
  },
  divLine: {
    flex: 1,
    height: 1,
  },
  divText: {
    fontSize: 10,
    fontWeight: '700',
  },
  fingerprintPressContainer: {
    alignItems: 'center',
    gap: Spacing.two,
  },
  fingerprintCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 1,
  },
  fingerprintEmoji: {
    fontSize: 32,
  },
  fingerprintLabel: {
    fontSize: 11,
    fontWeight: '600',
  },
  signUpRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: Spacing.two,
  },
  signUpMutedText: {
    fontSize: 13,
    fontWeight: '500',
  },
  signUpActiveText: {
    fontSize: 13,
    fontWeight: '800',
  },
});
