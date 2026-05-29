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

export default function ForgotPasswordScreen() {
  const insets = useSafeAreaInsets();
  const theme = useTheme();
  const router = useRouter();

  // Reset steps: 'request' | 'verify' | 'newpass' | 'success'
  const [step, setStep] = useState<'request' | 'verify' | 'newpass' | 'success'>('request');
  const [email, setEmail] = useState('');
  const [verificationCode, setVerificationCode] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSendCode = () => {
    if (!email.trim() || !email.includes('@')) {
      setErrorMessage('Please enter a valid email address!');
      return;
    }
    setErrorMessage('');
    // Simulate sending SMS/Email validation code
    setStep('verify');
  };

  const handleVerifyCode = () => {
    if (verificationCode.length !== 4) {
      setErrorMessage('Please enter the 4-digit code sent to your email.');
      return;
    }
    setErrorMessage('');
    setStep('newpass');
  };

  const handleResetPassword = () => {
    if (newPassword.length < 6) {
      setErrorMessage('Password must be at least 6 characters long.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setErrorMessage('Passwords do not match!');
      return;
    }
    setErrorMessage('');
    setStep('success');
  };

  return (
    <View style={[styles.mainContainer, { backgroundColor: theme.background }]}>
      <StatusBar barStyle="light-content" backgroundColor={theme.primary} />

      {/* 🟢 Top Green Banner */}
      <View style={[styles.headerBlock, { backgroundColor: theme.primary, paddingTop: insets.top + Spacing.three }]}>
        <View style={styles.headerInfoRow}>
          <Pressable 
            onPress={() => router.back()}
            style={styles.backButtonCircle}
          >
            <ThemedText style={styles.headerEmoji}>←</ThemedText>
          </Pressable>
          <ThemedText style={styles.screenTitleText} themeColor="backgroundElement">
            Reset Password
          </ThemedText>
          <View style={styles.placeholderBox} />
        </View>
      </View>

      {/* ⚪ Scroll Container */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        style={styles.scrollView}
      >
        <View style={styles.contentPusher} />

        {/* STEP 1: Enter email to request reset code */}
        {step === 'request' && (
          <ThemedView type="backgroundElement" style={styles.formCard}>
            <ThemedText style={styles.cardTitle}>Forgot Password?</ThemedText>
            <ThemedText style={styles.cardDesc} themeColor="textSecondary">
              Enter your email address below. We'll send you a 4-digit verification code to securely reset your credentials.
            </ThemedText>

            <TextInput
              placeholder="Email Address"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              placeholderTextColor={theme.textSecondary}
              style={[styles.formInput, { backgroundColor: theme.background, color: theme.text, borderColor: theme.border }]}
            />

            {errorMessage ? <ThemedText style={styles.errorText} themeColor="danger">{errorMessage}</ThemedText> : null}

            <Pressable 
              onPress={handleSendCode} 
              style={[styles.actionCTA, { backgroundColor: theme.primary }]}
            >
              <ThemedText style={styles.ctaText} themeColor="backgroundElement">
                Send Verification Code
              </ThemedText>
            </Pressable>
          </ThemedView>
        )}

        {/* STEP 2: Enter 4-digit code */}
        {step === 'verify' && (
          <ThemedView type="backgroundElement" style={styles.formCard}>
            <ThemedText style={styles.cardTitle}>Verify Security Code</ThemedText>
            <ThemedText style={styles.cardDesc} themeColor="textSecondary">
              We've sent a 4-digit temporary verification key to your email address: {email}. Please enter it below.
            </ThemedText>

            <TextInput
              placeholder="4-Digit Code (e.g. 1982)"
              value={verificationCode}
              onChangeText={setVerificationCode}
              keyboardType="number-pad"
              maxLength={4}
              placeholderTextColor={theme.textSecondary}
              style={[styles.formInput, styles.codeInput, { backgroundColor: theme.background, color: theme.text, borderColor: theme.border }]}
            />

            {errorMessage ? <ThemedText style={styles.errorText} themeColor="danger">{errorMessage}</ThemedText> : null}

            <Pressable 
              onPress={handleVerifyCode} 
              style={[styles.actionCTA, { backgroundColor: theme.primary }]}
            >
              <ThemedText style={styles.ctaText} themeColor="backgroundElement">
                Confirm Code
              </ThemedText>
            </Pressable>

            <Pressable onPress={() => setStep('request')} style={styles.backLink}>
              <ThemedText style={styles.backLinkText} themeColor="secondary">
                Resend Code or Edit Email
              </ThemedText>
            </Pressable>
          </ThemedView>
        )}

        {/* STEP 3: Setup new password */}
        {step === 'newpass' && (
          <ThemedView type="backgroundElement" style={styles.formCard}>
            <ThemedText style={styles.cardTitle}>Create New Passcode</ThemedText>
            <ThemedText style={styles.cardDesc} themeColor="textSecondary">
              Set a strong, new password lock to secure your Bachat Vault assets.
            </ThemedText>

            <TextInput
              placeholder="New Password"
              value={newPassword}
              onChangeText={setNewPassword}
              secureTextEntry
              autoCapitalize="none"
              placeholderTextColor={theme.textSecondary}
              style={[styles.formInput, { backgroundColor: theme.background, color: theme.text, borderColor: theme.border }]}
            />

            <TextInput
              placeholder="Confirm New Password"
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              secureTextEntry
              autoCapitalize="none"
              placeholderTextColor={theme.textSecondary}
              style={[styles.formInput, { backgroundColor: theme.background, color: theme.text, borderColor: theme.border }]}
            />

            {errorMessage ? <ThemedText style={styles.errorText} themeColor="danger">{errorMessage}</ThemedText> : null}

            <Pressable 
              onPress={handleResetPassword} 
              style={[styles.actionCTA, { backgroundColor: theme.primary }]}
            >
              <ThemedText style={styles.ctaText} themeColor="backgroundElement">
                Save & Update Password
              </ThemedText>
            </Pressable>
          </ThemedView>
        )}

        {/* STEP 4: Reset success message */}
        {step === 'success' && (
          <ThemedView type="backgroundElement" style={[styles.formCard, styles.successCard]}>
            <View style={[styles.successIconBadge, { backgroundColor: '#E2F7F2' }]}>
              <ThemedText style={styles.successEmoji}>🎉</ThemedText>
            </View>
            <ThemedText style={styles.cardTitle}>Passwords Aligned!</ThemedText>
            <ThemedText style={styles.cardDesc} themeColor="textSecondary">
              Your security password credentials have been reset and encrypted successfully on your local device.
            </ThemedText>

            <Pressable 
              onPress={() => router.replace('/login')} 
              style={[styles.actionCTA, { backgroundColor: theme.primary, width: '100%' }]}
            >
              <ThemedText style={styles.ctaText} themeColor="backgroundElement">
                Back to Sign In
              </ThemedText>
            </Pressable>
          </ThemedView>
        )}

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
    height: 180,
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
    paddingHorizontal: Spacing.four,
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    zIndex: 1,
  },
  headerInfoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  backButtonCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.2)',
  },
  headerEmoji: {
    fontSize: 20,
    color: '#ffffff',
    fontWeight: 'bold',
  },
  screenTitleText: {
    fontSize: 20,
    fontWeight: '800',
  },
  placeholderBox: {
    width: 44,
  },
  contentPusher: {
    height: 125,
  },
  formCard: {
    borderRadius: 24,
    padding: Spacing.five,
    shadowColor: '#1A3E36',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 16,
    elevation: 4,
    marginBottom: Spacing.four,
  },
  cardTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#1A3E36',
    textAlign: 'center',
    marginBottom: Spacing.one,
  },
  cardDesc: {
    fontSize: 12,
    lineHeight: 18,
    textAlign: 'center',
    marginBottom: Spacing.four,
    paddingHorizontal: Spacing.two,
  },
  formInput: {
    height: 48,
    borderRadius: 14,
    borderWidth: 1,
    paddingHorizontal: Spacing.three,
    fontSize: 14,
    fontWeight: '600',
    marginBottom: Spacing.three,
  },
  codeInput: {
    textAlign: 'center',
    fontSize: 18,
    letterSpacing: 8,
  },
  actionCTA: {
    height: 48,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 2,
    marginTop: Spacing.one,
  },
  ctaText: {
    fontSize: 14,
    fontWeight: '800',
  },
  errorText: {
    fontSize: 12,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: Spacing.two,
  },
  backLink: {
    alignSelf: 'center',
    marginTop: Spacing.three,
  },
  backLinkText: {
    fontSize: 12,
    fontWeight: '700',
  },
  successCard: {
    alignItems: 'center',
  },
  successIconBadge: {
    width: 72,
    height: 72,
    borderRadius: 36,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.three,
  },
  successEmoji: {
    fontSize: 32,
  },
});
