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

export default function SettingsScreen() {
  const insets = useSafeAreaInsets();
  const theme = useTheme();
  const router = useRouter();

  // Notification states
  const [budgetAlerts, setBudgetAlerts] = useState(true);
  const [weeklyDigest, setWeeklyDigest] = useState(false);
  const [systemUpdates, setSystemUpdates] = useState(true);

  // Accordion triggers
  const [showPasswordForm, setShowPasswordForm] = useState(false);
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [passwordFeedback, setPasswordFeedback] = useState('');

  // Account Purge state matching 'Delete account.png'
  const [showDeleteCard, setShowDeleteCard] = useState(false);
  const [confirmDeleteText, setConfirmDeleteText] = useState('');
  const [deleteFeedback, setDeleteFeedback] = useState('');

  const handleUpdatePassword = () => {
    if (oldPassword.length < 6 || newPassword.length < 6) {
      setPasswordFeedback('Passwords must be at least 6 characters long.');
      return;
    }
    setPasswordFeedback('Account password updated successfully!');
    setOldPassword('');
    setNewPassword('');
    setTimeout(() => {
      setShowPasswordForm(false);
      setPasswordFeedback('');
    }, 1500);
  };

  const handleDeleteAccountConfirm = () => {
    if (confirmDeleteText.toLowerCase() !== 'delete') {
      setDeleteFeedback('Please type "DELETE" to confirm.');
      return;
    }
    setDeleteFeedback('Vault account purged permanently. Wiping all local data...');
    setTimeout(() => {
      router.replace('/signup');
    }, 2000);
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
            Settings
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

        {/* 🔔 Notification Preferences Accordion */}
        <ThemedView type="backgroundElement" style={styles.settingsCard}>
          <ThemedText style={styles.cardHeaderTitle}>Alert Preferences</ThemedText>
          
          <View style={styles.toggleRow}>
            <View style={styles.toggleTextCol}>
              <ThemedText style={styles.toggleTitle}>Budget Warnings</ThemedText>
              <ThemedText style={styles.toggleSubtitle} themeColor="textSecondary">
                Send push alerts when reaching 90% of category spending limits
              </ThemedText>
            </View>
            <Switch
              value={budgetAlerts}
              onValueChange={setBudgetAlerts}
              trackColor={{ false: theme.border, true: theme.primary }}
              thumbColor={budgetAlerts ? '#ffffff' : '#f4f3f4'}
            />
          </View>

          <View style={[styles.switchDivider, { backgroundColor: theme.border }]} />

          <View style={styles.toggleRow}>
            <View style={styles.toggleTextCol}>
              <ThemedText style={styles.toggleTitle}>Weekly Wealth Digests</ThemedText>
              <ThemedText style={styles.toggleSubtitle} themeColor="textSecondary">
                Receive weekly automated balance progress timeline sheets
              </ThemedText>
            </View>
            <Switch
              value={weeklyDigest}
              onValueChange={setWeeklyDigest}
              trackColor={{ false: theme.border, true: theme.primary }}
              thumbColor={weeklyDigest ? '#ffffff' : '#f4f3f4'}
            />
          </View>
        </ThemedView>

        {/* 🔑 Password Updates Accordion */}
        <ThemedView type="backgroundElement" style={styles.settingsCard}>
          <Pressable 
            onPress={() => setShowPasswordForm(!showPasswordForm)}
            style={styles.menuItemTrigger}
          >
            <View style={styles.menuLeftBlock}>
              <ThemedText style={styles.menuEmoji}>⚙️</ThemedText>
              <View>
                <ThemedText style={styles.menuTitle}>Password Preferences</ThemedText>
                <ThemedText style={styles.menuSubtitle} themeColor="textSecondary">
                  Change account logins & security codes
                </ThemedText>
              </View>
            </View>
            <ThemedText style={styles.chevronIcon} themeColor="textSecondary">{showPasswordForm ? '▼' : '▶'}</ThemedText>
          </Pressable>

          {showPasswordForm && (
            <View style={styles.passwordFormContainer}>
              <TextInput
                placeholder="Current Login Password"
                value={oldPassword}
                onChangeText={setOldPassword}
                secureTextEntry
                placeholderTextColor={theme.textSecondary}
                style={[styles.formInput, { backgroundColor: theme.background, color: theme.text, borderColor: theme.border }]}
              />

              <TextInput
                placeholder="New Login Password"
                value={newPassword}
                onChangeText={setNewPassword}
                secureTextEntry
                placeholderTextColor={theme.textSecondary}
                style={[styles.formInput, { backgroundColor: theme.background, color: theme.text, borderColor: theme.border }]}
              />

              {passwordFeedback ? (
                <ThemedText 
                  style={styles.feedbackText} 
                  themeColor={passwordFeedback.includes('success') ? 'primaryDark' : 'danger'}
                >
                  {passwordFeedback}
                </ThemedText>
              ) : null}

              <Pressable 
                onPress={handleUpdatePassword}
                style={[styles.passwordSubmitCTA, { backgroundColor: theme.primary }]}
              >
                <ThemedText style={styles.submitText} themeColor="backgroundElement">
                  Confirm Password Change
                </ThemedText>
              </Pressable>
            </View>
          )}
        </ThemedView>

        {/* ❌ Destructive Account Deletion modal trigger matching '9.5.3 - E - Delete Account.png' */}
        <ThemedView type="backgroundElement" style={styles.destructiveTriggerCard}>
          <Pressable 
            onPress={() => setShowDeleteCard(!showDeleteCard)}
            style={styles.menuItemTrigger}
          >
            <View style={styles.menuLeftBlock}>
              <ThemedText style={styles.menuEmoji}>🗑️</ThemedText>
              <View>
                <ThemedText style={styles.menuTitle} themeColor="danger">Delete Bachat Account</ThemedText>
                <ThemedText style={styles.menuSubtitle} themeColor="textSecondary">
                  Securely wipe all records & eliminate profile
                </ThemedText>
              </View>
            </View>
            <ThemedText style={styles.chevronIcon} themeColor="danger">{showDeleteCard ? '▼' : '▶'}</ThemedText>
          </Pressable>

          {showDeleteCard && (
            <View style={styles.deleteConfirmContainer}>
              <View style={[styles.alertDotBadge, { backgroundColor: '#FFECEC' }]}>
                <ThemedText style={styles.alertEmoji}>💥</ThemedText>
              </View>
              <ThemedText style={styles.deleteWarningTitle} themeColor="danger">
                Warning: IRREVERSIBLE ACTION!
              </ThemedText>
              <ThemedText style={styles.deleteWarningDesc} themeColor="textSecondary">
                Deleting your account purges your encrypted local database keys, deletes active savings goals Piggybanks, and wipes recent timeline entries permanently.
              </ThemedText>
              
              <TextInput
                placeholder="Type 'DELETE' to confirm account purge"
                value={confirmDeleteText}
                onChangeText={setConfirmDeleteText}
                autoCapitalize="characters"
                placeholderTextColor={theme.textSecondary}
                style={[styles.formInput, { backgroundColor: theme.background, color: theme.text, borderColor: theme.danger }]}
              />

              {deleteFeedback ? (
                <ThemedText style={styles.feedbackText} themeColor="danger">
                  {deleteFeedback}
                </ThemedText>
              ) : null}

              <Pressable 
                onPress={handleDeleteAccountConfirm}
                style={[styles.deleteSubmitCTA, { backgroundColor: theme.danger }]}
              >
                <ThemedText style={styles.submitText} themeColor="backgroundElement">
                  Confirm Destroy Account
                </ThemedText>
              </Pressable>
            </View>
          )}
        </ThemedView>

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
  destructiveTriggerCard: {
    borderRadius: 24,
    padding: Spacing.four,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 3,
    marginBottom: Spacing.three,
    borderWidth: 1,
    borderColor: 'rgba(255, 100, 100, 0.1)',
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
  passwordFormContainer: {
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
  passwordSubmitCTA: {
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
  deleteConfirmContainer: {
    marginTop: Spacing.five,
    alignItems: 'center',
    gap: Spacing.two,
  },
  alertDotBadge: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.two,
  },
  alertEmoji: {
    fontSize: 24,
  },
  deleteWarningTitle: {
    fontSize: 15,
    fontWeight: '800',
    textAlign: 'center',
  },
  deleteWarningDesc: {
    fontSize: 11,
    lineHeight: 16,
    textAlign: 'center',
    paddingHorizontal: Spacing.two,
    marginBottom: Spacing.three,
  },
  deleteSubmitCTA: {
    height: 44,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    marginTop: Spacing.one,
  },
});
