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

export default function EditProfileScreen() {
  const insets = useSafeAreaInsets();
  const theme = useTheme();
  const router = useRouter();

  // Profile Form States matching Figma '9.5.1 - A - Edit Profile.png'
  const [username, setUsername] = useState('John Smith');
  const [phone, setPhone] = useState('+92 3456789');
  const [email, setEmail] = useState('example@example.com');
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [darkThemeEnabled, setDarkThemeEnabled] = useState(false);

  const handleUpdateProfile = () => {
    // Navigate back to profile
    router.back();
  };

  return (
    <View style={[styles.mainContainer, { backgroundColor: theme.background }]}>
      <StatusBar barStyle="light-content" backgroundColor={theme.primary} />

      {/* 🟢 Top Green Header Notch Banner */}
      <View style={[styles.headerBlock, { backgroundColor: theme.primary, paddingTop: insets.top + Spacing.three }]}>
        <View style={styles.headerInfoRow}>
          <Pressable 
            onPress={() => router.back()}
            style={styles.backButtonCircle}
          >
            <ThemedText style={styles.headerEmoji}>←</ThemedText>
          </Pressable>
          <ThemedText style={styles.screenTitleText} themeColor="backgroundElement">
            Edit Profile
          </ThemedText>
          <Pressable 
            onPress={() => router.push('/notifications')}
            style={styles.notificationBadgeContainer}
          >
            <View style={[styles.bellCircle, { backgroundColor: 'rgba(255,255,255,0.25)' }]}>
              <ThemedText style={styles.bellEmoji}>🔔</ThemedText>
            </View>
          </Pressable>
        </View>
      </View>

      {/* ⚪ Scrollable Content */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        style={styles.scrollView}
      >
        <View style={styles.contentPusher} />

        {/* 👤 User Card with Overlapping Avatar */}
        <ThemedView type="backgroundElement" style={styles.profileCard}>
          <View style={styles.avatarWrapper}>
            <View style={[styles.avatarBorder, { borderColor: theme.backgroundElement }]}>
              <View style={[styles.avatarPlaceholder, { backgroundColor: theme.backgroundSelected }]}>
                <ThemedText style={styles.avatarEmoji}>👨‍💻</ThemedText>
              </View>

              {/* 📷 Green Camera badge overlay in the bottom right corner */}
              <View style={[styles.cameraBadgeOverlay, { backgroundColor: theme.primary }]}>
                <ThemedText style={styles.cameraIcon}>📷</ThemedText>
              </View>
            </View>
          </View>

          <View style={styles.userInfoWrapper}>
            <ThemedText style={styles.profileNameText}>
              {username}
            </ThemedText>
            <ThemedText style={styles.profileIdText} themeColor="textSecondary">
              ID: 25030024
            </ThemedText>
          </View>
        </ThemedView>

        {/* 📋 Form Inputs Placed on background */}
        <View style={styles.formContainer}>
          <ThemedText style={styles.fieldLabel} themeColor="textSecondary">
            Username
          </ThemedText>
          <ThemedView type="backgroundElement" style={styles.inputWrapper}>
            <TextInput
              placeholder="Username"
              value={username}
              onChangeText={setUsername}
              placeholderTextColor={theme.textSecondary}
              style={[styles.textInputField, { color: theme.text }]}
            />
          </ThemedView>

          <ThemedText style={styles.fieldLabel} themeColor="textSecondary">
            Phone Number
          </ThemedText>
          <ThemedView type="backgroundElement" style={styles.inputWrapper}>
            <TextInput
              placeholder="Phone Number"
              value={phone}
              onChangeText={setPhone}
              keyboardType="phone-pad"
              placeholderTextColor={theme.textSecondary}
              style={[styles.textInputField, { color: theme.text }]}
            />
          </ThemedView>

          <ThemedText style={styles.fieldLabel} themeColor="textSecondary">
            Email Address
          </ThemedText>
          <ThemedView type="backgroundElement" style={styles.inputWrapper}>
            <TextInput
              placeholder="Email Address"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              placeholderTextColor={theme.textSecondary}
              style={[styles.textInputField, { color: theme.text }]}
            />
          </ThemedView>

          {/* 🔘 Switch Preferences Toggles */}
          <ThemedView type="backgroundElement" style={styles.switchPreferenceCard}>
            <View style={styles.switchRow}>
              <View style={styles.switchTextCol}>
                <ThemedText style={styles.switchTitleText}>
                  Push Notifications
                </ThemedText>
                <ThemedText style={styles.switchSubtitleText} themeColor="textSecondary">
                  Receive budget updates & warnings
                </ThemedText>
              </View>
              <Switch
                value={notificationsEnabled}
                onValueChange={setNotificationsEnabled}
                trackColor={{ false: theme.border, true: theme.primary }}
                thumbColor={notificationsEnabled ? '#ffffff' : '#f4f3f4'}
              />
            </View>

            <View style={[styles.switchDivider, { backgroundColor: theme.border }]} />

            <View style={styles.switchRow}>
              <View style={styles.switchTextCol}>
                <ThemedText style={styles.switchTitleText}>
                  Turn Dark Theme
                </ThemedText>
                <ThemedText style={styles.switchSubtitleText} themeColor="textSecondary">
                  Toggle application canvas scheme
                </ThemedText>
              </View>
              <Switch
                value={darkThemeEnabled}
                onValueChange={setDarkThemeEnabled}
                trackColor={{ false: theme.border, true: theme.primary }}
                thumbColor={darkThemeEnabled ? '#ffffff' : '#f4f3f4'}
              />
            </View>
          </ThemedView>

          {/* 🟢 Update CTA Action */}
          <Pressable 
            onPress={handleUpdateProfile} 
            style={[styles.updateCTA, { backgroundColor: theme.primary }]}
          >
            <ThemedText style={styles.updateCTAText} themeColor="backgroundElement">
              Update Profile
            </ThemedText>
          </Pressable>
        </View>

        {/* Extra spacing */}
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
  notificationBadgeContainer: {
    position: 'relative',
  },
  bellCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bellEmoji: {
    fontSize: 20,
  },
  contentPusher: {
    height: 125,
  },
  profileCard: {
    borderRadius: 24,
    padding: Spacing.four,
    shadowColor: '#1A3E36',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 16,
    elevation: 4,
    alignItems: 'center',
    marginBottom: Spacing.four,
  },
  avatarWrapper: {
    marginTop: -Spacing.six - Spacing.two,
    marginBottom: Spacing.two,
  },
  avatarBorder: {
    borderWidth: 5,
    borderRadius: 50,
    position: 'relative',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  avatarPlaceholder: {
    width: 90,
    height: 90,
    borderRadius: 45,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarEmoji: {
    fontSize: 44,
  },
  cameraBadgeOverlay: {
    position: 'absolute',
    right: -2,
    bottom: -2,
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 3,
    borderColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 3,
    elevation: 2,
  },
  cameraIcon: {
    fontSize: 12,
    color: '#000000',
  },
  userInfoWrapper: {
    alignItems: 'center',
  },
  profileNameText: {
    fontSize: 20,
    fontWeight: '800',
    color: '#1A3E36',
  },
  profileIdText: {
    fontSize: 12,
    fontWeight: '600',
    marginTop: Spacing.half,
  },
  formContainer: {
    gap: Spacing.one,
  },
  fieldLabel: {
    fontSize: 12,
    fontWeight: '700',
    marginLeft: Spacing.one,
    marginTop: Spacing.two,
    marginBottom: Spacing.one,
  },
  inputWrapper: {
    borderRadius: 16,
    paddingHorizontal: Spacing.three,
    height: 48,
    justifyContent: 'center',
    shadowColor: '#1A3E36',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.02,
    shadowRadius: 4,
    elevation: 1,
  },
  textInputField: {
    fontSize: 14,
    fontWeight: '700',
    width: '100%',
  },
  switchPreferenceCard: {
    borderRadius: 20,
    padding: Spacing.four,
    shadowColor: '#1A3E36',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.03,
    shadowRadius: 8,
    elevation: 2,
    marginTop: Spacing.four,
    marginBottom: Spacing.four,
  },
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  switchTextCol: {
    flex: 1,
    marginRight: Spacing.four,
  },
  switchTitleText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1A3E36',
  },
  switchSubtitleText: {
    fontSize: 11,
    fontWeight: '500',
    marginTop: Spacing.half,
  },
  switchDivider: {
    height: 1,
    marginVertical: Spacing.three,
  },
  updateCTA: {
    height: 48,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 2,
    marginTop: Spacing.two,
  },
  updateCTAText: {
    fontSize: 14,
    fontWeight: '800',
  },
});
