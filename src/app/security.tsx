import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  ScrollView,
  Pressable,
  Platform,
  StatusBar,
  TextInput,
  Switch,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export default function SecuritySettingsScreen() {
  const insets = useSafeAreaInsets();
  const theme = useTheme();
  const router = useRouter();

  // Mode settings
  const [fingerprintEnabled, setFingerprintEnabled] = useState(true);
  const [appLockEnabled, setAppLockEnabled] = useState(true);
  
  // Interactive UI flows
  const [showPinForm, setShowPinForm] = useState(false);
  const [oldPin, setOldPin] = useState('');
  const [newPin, setNewPin] = useState('');
  const [pinFeedback, setPinFeedback] = useState('');
  
  const [showTermsModal, setShowTermsModal] = useState(false);

  const handleChangePinSubmit = () => {
    if (oldPin.length !== 6 || newPin.length !== 6) {
      setPinFeedback('Both PINs must be exactly 6 digits.');
      return;
    }
    setPinFeedback('Security PIN updated successfully!');
    setOldPin('');
    setNewPin('');
    setTimeout(() => {
      setShowPinForm(false);
      setPinFeedback('');
    }, 1500);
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
            Security Locks
          </ThemedText>
          <View style={styles.placeholderBox} />
        </View>
      </View>

      {/* ⚪ Scrollable Content */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        style={styles.scrollView}
      >
        <View style={styles.contentPusher} />

        {/* 🔒 Locks Toggle Panel */}
        <ThemedView type="backgroundElement" style={styles.settingsCard}>
          <ThemedText style={styles.cardHeaderTitle}>Biometric Options</ThemedText>
          
          <View style={styles.toggleRow}>
            <View style={styles.toggleTextCol}>
              <ThemedText style={styles.toggleTitle}>App Lock Screen</ThemedText>
              <ThemedText style={styles.toggleSubtitle} themeColor="textSecondary">
                Require security passcode PIN upon opening
              </ThemedText>
            </View>
            <Switch
              value={appLockEnabled}
              onValueChange={setAppLockEnabled}
              trackColor={{ false: theme.border, true: theme.primary }}
              thumbColor={appLockEnabled ? '#ffffff' : '#f4f3f4'}
            />
          </View>

          <View style={[styles.switchDivider, { backgroundColor: theme.border }]} />

          <View style={styles.toggleRow}>
            <View style={styles.toggleTextCol}>
              <ThemedText style={styles.toggleTitle}>Use Fingerprint Biometrics</ThemedText>
              <ThemedText style={styles.toggleSubtitle} themeColor="textSecondary">
                Scan fingerprint key for faster unlocks
              </ThemedText>
            </View>
            <Switch
              value={fingerprintEnabled}
              onValueChange={setFingerprintEnabled}
              trackColor={{ false: theme.border, true: theme.primary }}
              thumbColor={fingerprintEnabled ? '#ffffff' : '#f4f3f4'}
            />
          </View>
        </ThemedView>

        {/* 🎛️ Interactive PIN modification form */}
        <ThemedView type="backgroundElement" style={styles.settingsCard}>
          <Pressable 
            onPress={() => setShowPinForm(!showPinForm)}
            style={styles.menuItemTrigger}
          >
            <View style={styles.menuLeftBlock}>
              <ThemedText style={styles.menuEmoji}>🔒</ThemedText>
              <View>
                <ThemedText style={styles.menuTitle}>Change Security PIN</ThemedText>
                <ThemedText style={styles.menuSubtitle} themeColor="textSecondary">
                  Modify your 6-digit biometric vault passcode
                </ThemedText>
              </View>
            </View>
            <ThemedText style={styles.chevronIcon} themeColor="textSecondary">{showPinForm ? '▼' : '▶'}</ThemedText>
          </Pressable>

          {showPinForm && (
            <View style={styles.pinFormContainer}>
              <TextInput
                placeholder="Enter Current 6-Digit PIN"
                value={oldPin}
                onChangeText={setOldPin}
                keyboardType="numeric"
                maxLength={6}
                secureTextEntry
                placeholderTextColor={theme.textSecondary}
                style={[styles.formInput, { backgroundColor: theme.background, color: theme.text, borderColor: theme.border }]}
              />

              <TextInput
                placeholder="Enter New 6-Digit PIN"
                value={newPin}
                onChangeText={setNewPin}
                keyboardType="numeric"
                maxLength={6}
                secureTextEntry
                placeholderTextColor={theme.textSecondary}
                style={[styles.formInput, { backgroundColor: theme.background, color: theme.text, borderColor: theme.border }]}
              />

              {pinFeedback ? (
                <ThemedText 
                  style={styles.feedbackText} 
                  themeColor={pinFeedback.includes('success') ? 'primaryDark' : 'danger'}
                >
                  {pinFeedback}
                </ThemedText>
              ) : null}

              <Pressable 
                onPress={handleChangePinSubmit}
                style={[styles.pinSubmitCTA, { backgroundColor: theme.primary }]}
              >
                <ThemedText style={styles.submitText} themeColor="backgroundElement">
                  Confirm Pin Change
                </ThemedText>
              </Pressable>
            </View>
          )}
        </ThemedView>

        {/* 📋 Legal Terms section trigger */}
        <ThemedView type="backgroundElement" style={styles.settingsCard}>
          <Pressable 
            onPress={() => setShowTermsModal(true)}
            style={styles.menuItemTrigger}
          >
            <View style={styles.menuLeftBlock}>
              <ThemedText style={styles.menuEmoji}>📜</ThemedText>
              <View>
                <ThemedText style={styles.menuTitle}>Terms & Conditions</ThemedText>
                <ThemedText style={styles.menuSubtitle} themeColor="textSecondary">
                  Data privacy vault legal compliances
                </ThemedText>
              </View>
            </View>
            <ThemedText style={styles.chevronIcon} themeColor="textSecondary">▶</ThemedText>
          </Pressable>
        </ThemedView>

        {/* 🖐️ Biometric Fingerprint eliminate card matching '9.5.2 - G - Fingerprint Eliminate.png' */}
        <ThemedView type="backgroundElement" style={styles.eliminateCard}>
          <View style={[styles.cautionIconBadge, { backgroundColor: '#FFECEC' }]}>
            <ThemedText style={styles.cautionEmoji}>⚠️</ThemedText>
          </View>
          <ThemedText style={styles.eliminateTitle} themeColor="danger">
            Eliminate Biometric History?
          </ThemedText>
          <ThemedText style={styles.eliminateDesc} themeColor="textSecondary">
            Wiping biometrics deletes all locally saved secure keychain hashes from this device. You will have to sign in with your email passcode only.
          </ThemedText>
          <Pressable style={[styles.eliminateCTA, { backgroundColor: theme.danger }]}>
            <ThemedText style={styles.eliminateCTAText} themeColor="backgroundElement">
              Purge Biometric Keychain Key
            </ThemedText>
          </Pressable>
        </ThemedView>

        <View style={{ height: Spacing.six }} />
      </ScrollView>

      {/* 📜 Legal Terms Modal Popup */}
      {showTermsModal && (
        <ThemedView type="backgroundElement" style={styles.termsModalOverlay}>
          <View style={styles.modalHeader}>
            <ThemedText style={styles.modalTitle}>Bachat Legal Compliances</ThemedText>
            <Pressable onPress={() => setShowTermsModal(false)}>
              <ThemedText style={styles.closeIcon}>✕</ThemedText>
            </Pressable>
          </View>
          <ScrollView showsVerticalScrollIndicator={false} style={styles.modalScroll}>
            <ThemedText style={styles.termsParagraph} themeColor="text">
              1. **Vault Encryption Policy**: All categorized savings accounts, budget triggers, and financial transaction parameters logged inside Bachat Vault are encrypted locally on-device. No balances are pushed to external clouds.
            </ThemedText>
            <ThemedText style={styles.termsParagraph} themeColor="text">
              2. **Pakistan Security Standards Compliance**: This vault container complies with State Bank local data guidelines and utilizes SHA-256 keychain locks to safeguard biometrics.
            </ThemedText>
            <ThemedText style={styles.termsParagraph} themeColor="text">
              3. **Liability Exclusions**: User is entirely liable for safeguarding their 6-digit passcode PIN. Password recovery requires access to the verified recovery email.
            </ThemedText>
          </ScrollView>
          <Pressable 
            onPress={() => setShowTermsModal(false)}
            style={[styles.modalCloseCTA, { backgroundColor: theme.primary }]}
          >
            <ThemedText style={styles.modalCloseText} themeColor="backgroundElement">
              Accept Terms & Exit
            </ThemedText>
          </Pressable>
        </ThemedView>
      )}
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
  settingsCard: {
    borderRadius: 24,
    padding: Spacing.four,
    shadowColor: '#1A3E36',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 10,
    elevation: 2,
    marginBottom: Spacing.three,
  },
  cardHeaderTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#1A3E36',
    marginBottom: Spacing.three,
  },
  toggleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  toggleTextCol: {
    flex: 1,
    marginRight: Spacing.four,
  },
  toggleTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1A3E36',
  },
  toggleSubtitle: {
    fontSize: 11,
    fontWeight: '500',
    marginTop: Spacing.half,
  },
  switchDivider: {
    height: 1,
    marginVertical: Spacing.three,
  },
  menuItemTrigger: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  menuLeftBlock: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
  },
  menuEmoji: {
    fontSize: 24,
  },
  menuTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1A3E36',
  },
  menuSubtitle: {
    fontSize: 11,
    fontWeight: '500',
    marginTop: Spacing.half,
  },
  chevronIcon: {
    fontSize: 12,
    fontWeight: 'bold',
  },
  pinFormContainer: {
    marginTop: Spacing.four,
    gap: Spacing.two,
  },
  formInput: {
    height: 44,
    borderRadius: 12,
    borderWidth: 1,
    paddingHorizontal: Spacing.three,
    fontSize: 13,
    fontWeight: '600',
  },
  feedbackText: {
    fontSize: 11,
    fontWeight: '700',
    textAlign: 'center',
    marginTop: Spacing.one,
  },
  pinSubmitCTA: {
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: Spacing.one,
  },
  submitText: {
    fontSize: 13,
    fontWeight: '800',
  },
  eliminateCard: {
    borderRadius: 24,
    padding: Spacing.five,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 16,
    elevation: 3,
    marginBottom: Spacing.four,
  },
  cautionIconBadge: {
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.three,
  },
  cautionEmoji: {
    fontSize: 26,
  },
  eliminateTitle: {
    fontSize: 16,
    fontWeight: '800',
    marginBottom: Spacing.one,
    textAlign: 'center',
  },
  eliminateDesc: {
    fontSize: 11,
    lineHeight: 16,
    textAlign: 'center',
    marginBottom: Spacing.four,
    paddingHorizontal: Spacing.two,
  },
  eliminateCTA: {
    height: 44,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },
  eliminateCTAText: {
    fontSize: 13,
    fontWeight: '800',
  },
  termsModalOverlay: {
    position: 'absolute',
    left: Spacing.four,
    right: Spacing.four,
    bottom: 50,
    top: 100,
    borderRadius: 24,
    padding: Spacing.five,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 16 },
    shadowOpacity: 0.2,
    shadowRadius: 32,
    elevation: 10,
    borderWidth: 1,
    borderColor: '#e8e8e8',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.four,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#1A3E36',
  },
  closeIcon: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  modalScroll: {
    flex: 1,
    marginBottom: Spacing.four,
  },
  termsParagraph: {
    fontSize: 12,
    lineHeight: 18,
    fontWeight: '500',
    marginBottom: Spacing.three,
  },
  modalCloseCTA: {
    height: 48,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalCloseText: {
    fontSize: 14,
    fontWeight: '800',
  },
});
