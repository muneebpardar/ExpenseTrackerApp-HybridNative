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

export default function SignUpScreen() {
  const insets = useSafeAreaInsets();
  const theme = useTheme();
  const router = useRouter();

  // Inputs
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(true);

  const handleRegister = () => {
    // Navigate straight to dashboard index
    router.replace('/');
  };

  const handleLoginRedirect = () => {
    router.replace('/login');
  };

  return (
    <View style={[styles.mainContainer, { backgroundColor: theme.background }]}>
      <StatusBar barStyle="light-content" backgroundColor={theme.primary} />

      {/* 🟢 Top Green Branding Banner */}
      <View style={[styles.headerBlock, { backgroundColor: theme.primary, paddingTop: insets.top + Spacing.four }]}>
        <View style={styles.titleWrapper}>
          <ThemedText style={styles.appTitle} themeColor="backgroundElement">
            Create Account
          </ThemedText>
          <ThemedText style={styles.appSubtitle} themeColor="backgroundElement">
            Start saving with Bachat Vault today
          </ThemedText>
        </View>
      </View>

      {/* ⚪ Form Container */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        style={styles.scrollView}
      >
        <View style={styles.contentPusher} />

        {/* 💳 Overlapping Register Card */}
        <ThemedView type="backgroundElement" style={styles.registerCard}>
          <ThemedText style={styles.cardHeaderTitle}>
            Join Bachat Vault!
          </ThemedText>
          <ThemedText style={styles.cardHeaderDesc} themeColor="textSecondary">
            Set up your custom profile and start tracking your PKR metrics.
          </ThemedText>

          {/* Full Name Input */}
          <View style={styles.inputContainer}>
            <TextInput
              placeholder="Full Name (e.g. John Smith)"
              value={name}
              onChangeText={setName}
              autoCapitalize="words"
              placeholderTextColor={theme.textSecondary}
              style={[styles.formInput, { backgroundColor: theme.background, color: theme.text }]}
            />
          </View>

          {/* Email Address Input */}
          <View style={styles.inputContainer}>
            <TextInput
              placeholder="Email Address"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              placeholderTextColor={theme.textSecondary}
              style={[styles.formInput, { backgroundColor: theme.background, color: theme.text }]}
            />
          </View>

          {/* Password Input with eye toggle */}
          <View style={styles.inputContainer}>
            <View style={styles.passwordWrapper}>
              <TextInput
                placeholder="Secure Password"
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

          {/* Terms & Conditions Checkbox row */}
          <Pressable 
            onPress={() => setAgreeTerms(!agreeTerms)}
            style={styles.termsPressRow}
          >
            <View 
              style={[
                styles.checkboxCircle, 
                { backgroundColor: agreeTerms ? theme.primary : theme.backgroundSelected }
              ]}
            >
              {agreeTerms && <ThemedText style={styles.checkMarkSymbol}>✓</ThemedText>}
            </View>
            <ThemedText style={styles.termsText} themeColor="textSecondary">
              I agree to the Terms of Services & Privacy Policy
            </ThemedText>
          </Pressable>

          {/* Register Action CTA */}
          <Pressable 
            onPress={handleRegister} 
            style={[styles.signUpCTA, { backgroundColor: theme.primary }]}
          >
            <ThemedText style={styles.signUpCTAText} themeColor="backgroundElement">
              Create New Account
            </ThemedText>
          </Pressable>
        </ThemedView>

        {/* 🔙 Login Link row */}
        <View style={styles.loginRow}>
          <ThemedText style={styles.loginMutedText} themeColor="textSecondary">
            Already have an account? 
          </ThemedText>
          <Pressable onPress={handleLoginRedirect}>
            <ThemedText style={styles.loginActiveText} themeColor="secondary">
              {" "}Login Here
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
    height: 220,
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
    fontSize: 30,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  appSubtitle: {
    fontSize: 14,
    opacity: 0.85,
    fontWeight: '500',
  },
  contentPusher: {
    height: 160,
  },
  registerCard: {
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
  termsPressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
    marginBottom: Spacing.five,
    marginTop: Spacing.one,
  },
  checkboxCircle: {
    width: 20,
    height: 20,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkMarkSymbol: {
    color: '#ffffff',
    fontSize: 11,
    fontWeight: 'bold',
  },
  termsText: {
    fontSize: 11,
    fontWeight: '600',
  },
  signUpCTA: {
    height: 48,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 2,
  },
  signUpCTAText: {
    fontSize: 14,
    fontWeight: '800',
  },
  loginRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: Spacing.two,
  },
  loginMutedText: {
    fontSize: 13,
    fontWeight: '500',
  },
  loginActiveText: {
    fontSize: 13,
    fontWeight: '800',
  },
});
