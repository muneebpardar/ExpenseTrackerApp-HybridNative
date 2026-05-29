import React from 'react';
import {
  StyleSheet,
  View,
  ScrollView,
  Pressable,
  Platform,
  StatusBar,
  Image,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { BottomTabInset, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { ClassStatsWidget } from '@/components/ClassStatsWidget';

export default function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const theme = useTheme();
  const router = useRouter();

  // Settings items matching the Figma specs
  const menuItems = [
    {
      id: 'm1',
      title: 'Edit Profile',
      subtitle: 'Manage your personal account info',
      emoji: '👤',
      color: theme.primary,
      bg: '#E2F7F2',
    },
    {
      id: 'm2',
      title: 'Security',
      subtitle: 'Change PIN, Fingerprint & security tools',
      emoji: '🔒',
      color: theme.secondary,
      bg: '#E6F0FA',
    },
    {
      id: 'm3',
      title: 'Setting',
      subtitle: 'Notification & password preferences',
      emoji: '⚙️',
      color: '#F5A623',
      bg: '#FEF6E9',
    },
    {
      id: 'm4',
      title: 'Help Center',
      subtitle: 'FAQ, online support & tutorials',
      emoji: 'ℹ️',
      color: '#9013FE',
      bg: '#F3EAFE',
    },
    {
      id: 'm5',
      title: 'About Us',
      subtitle: 'Terms of services & privacy policy',
      emoji: '🌐',
      color: '#4A90E2',
      bg: '#EBF4FE',
    },
    {
      id: 'm6',
      title: 'Log Out',
      subtitle: 'Sign out of this device securely',
      emoji: '🚪',
      color: theme.danger,
      bg: '#FFECEC',
      isDestructive: true,
    },
  ];

  const handleMenuPress = (id: string) => {
    if (id === 'm1') {
      router.push('/edit-profile');
    } else if (id === 'm2') {
      router.push('/security');
    } else if (id === 'm3') {
      router.push('/settings');
    } else if (id === 'm4') {
      router.push('/support');
    } else if (id === 'm6') {
      router.replace('/onboarding');
    }
  };

  return (
    <View style={[styles.mainContainer, { backgroundColor: theme.background }]}>
      <StatusBar barStyle="light-content" backgroundColor={theme.primary} />

      {/* 🟢 Top Green Panel */}
      <View style={[styles.headerBlock, { backgroundColor: theme.primary, paddingTop: insets.top + Spacing.three }]}>
        <View style={styles.headerInfoRow}>
          <Pressable 
            onPress={() => router.replace('/')}
            style={styles.backButtonCircle}
          >
            <ThemedText style={styles.headerEmoji}>←</ThemedText>
          </Pressable>
          <ThemedText style={styles.screenTitleText} themeColor="backgroundElement">
            Profile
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

        {/* 👤 User Card overlapping block */}
        <ThemedView type="backgroundElement" style={styles.profileCard}>
          <View style={styles.avatarWrapper}>
            <View style={[styles.avatarBorder, { borderColor: theme.backgroundElement }]}>
              {/* Profile Image with fallback indicator */}
              <View style={[styles.avatarPlaceholder, { backgroundColor: theme.backgroundSelected }]}>
                <ThemedText style={styles.avatarEmoji}>👨‍💻</ThemedText>
              </View>
            </View>
          </View>

          <View style={styles.userInfoWrapper}>
            <ThemedText style={styles.profileNameText}>
              John Smith
            </ThemedText>
            <View style={[styles.userIdBadge, { backgroundColor: theme.backgroundSelected }]}>
              <ThemedText style={styles.userIdText} themeColor="primaryDark">
                ID: 25030024
              </ThemedText>
            </View>
          </View>

          {/* Simple card metrics summary */}
          <View style={[styles.miniStatsRow, { borderTopColor: theme.border }]}>
            <View style={styles.miniStatCol}>
              <ThemedText style={styles.miniStatVal} themeColor="primaryDark">
                PKR 147,023
              </ThemedText>
              <ThemedText style={styles.miniStatLbl} themeColor="textSecondary">
                Total Wealth
              </ThemedText>
            </View>

            <View style={[styles.miniDivider, { backgroundColor: theme.border }]} />

            <View style={styles.miniStatCol}>
              <ThemedText style={styles.miniStatVal} themeColor="secondary">
                8 Goals
              </ThemedText>
              <ThemedText style={styles.miniStatLbl} themeColor="textSecondary">
                Active Targets
              </ThemedText>
            </View>
          </View>
        </ThemedView>

        {/* 📊 React Class Component Stats Widget */}
        <ClassStatsWidget 
          totalWealth={147023} 
          activeGoals={8} 
          theme={{
            primary: theme.primary,
            secondary: theme.secondary,
            border: theme.border,
            backgroundSelected: theme.backgroundSelected,
            textSecondary: theme.textSecondary,
            primaryDark: theme.primaryDark,
          }}
        />

        {/* 🛠️ Menu List */}
        <View style={styles.menuItemsList}>
          {menuItems.map((item) => (
            <Pressable 
              key={item.id} 
              onPress={() => handleMenuPress(item.id)}
              style={({ pressed }) => pressed && styles.pressed}
            >
              <ThemedView type="backgroundElement" style={styles.menuRow}>
                <View style={[styles.menuIconBadge, { backgroundColor: item.bg }]}>
                  <ThemedText style={styles.menuEmoji}>{item.emoji}</ThemedText>
                </View>

                <View style={styles.menuTextCol}>
                  <ThemedText 
                    style={styles.menuTitleText} 
                    themeColor={item.isDestructive ? 'danger' : 'text'}
                  >
                    {item.title}
                  </ThemedText>
                  <ThemedText style={styles.menuSubtitleText} themeColor="textSecondary">
                    {item.subtitle}
                  </ThemedText>
                </View>

                <ThemedText style={styles.arrowText} themeColor="textSecondary">
                  ➔
                </ThemedText>
              </ThemedView>
            </Pressable>
          ))}
        </View>

        {/* Extra spacing for Bottom Tab Bar overlap */}
        <View style={{ height: BottomTabInset + Spacing.six }} />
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
    marginTop: -Spacing.six - Spacing.two, // Shifts avatar image to pop out from cards top boundary
    marginBottom: Spacing.two,
  },
  avatarBorder: {
    borderWidth: 5,
    borderRadius: 50,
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
  userInfoWrapper: {
    alignItems: 'center',
    marginBottom: Spacing.four,
  },
  profileNameText: {
    fontSize: 22,
    fontWeight: '800',
    color: '#1A3E36',
  },
  userIdBadge: {
    paddingVertical: Spacing.half,
    paddingHorizontal: Spacing.three,
    borderRadius: 12,
    marginTop: Spacing.one,
  },
  userIdText: {
    fontSize: 11,
    fontWeight: '700',
  },
  miniStatsRow: {
    flexDirection: 'row',
    borderTopWidth: 1,
    paddingTop: Spacing.three,
    width: '100%',
  },
  miniStatCol: {
    flex: 1,
    alignItems: 'center',
  },
  miniStatVal: {
    fontSize: 15,
    fontWeight: '800',
  },
  miniStatLbl: {
    fontSize: 11,
    fontWeight: '600',
    marginTop: Spacing.half,
  },
  miniDivider: {
    width: 1,
    height: 32,
  },
  menuItemsList: {
    gap: Spacing.two,
  },
  menuRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.three,
    borderRadius: 18,
    shadowColor: '#1A3E36',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.03,
    shadowRadius: 4,
    elevation: 1,
  },
  menuIconBadge: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  menuEmoji: {
    fontSize: 20,
  },
  menuTextCol: {
    flex: 1,
    marginLeft: Spacing.three,
  },
  menuTitleText: {
    fontSize: 14,
    fontWeight: '700',
  },
  menuSubtitleText: {
    fontSize: 11,
    marginTop: Spacing.half,
    fontWeight: '500',
  },
  arrowText: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  pressed: {
    opacity: 0.8,
  },
});
