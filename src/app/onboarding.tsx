import React from 'react';
import {
  StyleSheet,
  View,
  Pressable,
  StatusBar,
  Dimensions,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

const { width } = Dimensions.get('window');

export default function OnboardingScreen() {
  const insets = useSafeAreaInsets();
  const theme = useTheme();
  const router = useRouter();

  return (
    <View style={[styles.mainContainer, { backgroundColor: theme.background }]}>
      <StatusBar barStyle="light-content" backgroundColor={theme.primary} />

      {/* 🟢 Large Premium Emerald Logo Banner */}
      <View style={[styles.headerBanner, { backgroundColor: theme.primary, paddingTop: insets.top + Spacing.six }]}>
        <View style={styles.logoBadge}>
          <ThemedText style={styles.logoEmoji}>💎</ThemedText>
        </View>
        <ThemedText style={styles.brandTitle} themeColor="backgroundElement">
          Bachat Vault
        </ThemedText>
        <ThemedText style={styles.brandTagline} themeColor="backgroundElement">
          Secure Personal Finance • Pakistan
        </ThemedText>
      </View>

      {/* ⚪ Lower Carousel Intro Info Cards */}
      <View style={styles.contentContainer}>
        <ThemedView type="backgroundElement" style={styles.introCard}>
          <View style={[styles.piggyCircle, { backgroundColor: theme.backgroundSelected }]}>
            <ThemedText style={styles.piggyEmoji}>📈</ThemedText>
          </View>
          <ThemedText style={styles.introTitle}>
            Optimize Smart Spending
          </ThemedText>
          <ThemedText style={styles.introDesc} themeColor="textSecondary">
            Set custom categorized budget ceilings, track daily micro-expenses, and secure wealth growth metrics dynamically.
          </ThemedText>
          
          {/* Custom page indicator dots */}
          <View style={styles.indicatorRow}>
            <View style={[styles.activeDot, { backgroundColor: theme.primary }]} />
            <View style={[styles.inactiveDot, { backgroundColor: theme.border }]} />
            <View style={[styles.inactiveDot, { backgroundColor: theme.border }]} />
          </View>
        </ThemedView>

        {/* 🛠️ Action Buttons */}
        <View style={styles.actionsContainer}>
          <Pressable
            onPress={() => router.push('/signup')}
            style={[styles.primaryCTA, { backgroundColor: theme.primary }]}
          >
            <ThemedText style={styles.primaryText} themeColor="backgroundElement">
              Create New Account
            </ThemedText>
          </Pressable>

          <Pressable
            onPress={() => router.push('/login')}
            style={[styles.secondaryCTA, { borderColor: theme.primary }]}
          >
            <ThemedText style={styles.secondaryText} themeColor="primaryDark">
              Sign In to Vault
            </ThemedText>
          </Pressable>
        </View>

        <Pressable 
          onPress={() => router.replace('/')}
          style={styles.skipPress}
        >
          <ThemedText style={styles.skipText} themeColor="textSecondary">
            Explore Dashboard as Demo Guest
          </ThemedText>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
  },
  headerBanner: {
    height: '42%',
    borderBottomLeftRadius: 50,
    borderBottomRightRadius: 50,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#1A3E36',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 20,
    elevation: 6,
  },
  logoBadge: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.three,
  },
  logoEmoji: {
    fontSize: 38,
  },
  brandTitle: {
    fontSize: 32,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  brandTagline: {
    fontSize: 12,
    fontWeight: '600',
    opacity: 0.85,
    marginTop: Spacing.half,
  },
  contentContainer: {
    flex: 1,
    paddingHorizontal: Spacing.five,
    justifyContent: 'center',
    marginTop: -Spacing.six,
  },
  introCard: {
    borderRadius: 24,
    padding: Spacing.five,
    alignItems: 'center',
    shadowColor: '#1A3E36',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.05,
    shadowRadius: 16,
    elevation: 3,
    marginBottom: Spacing.five,
  },
  piggyCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.three,
  },
  piggyEmoji: {
    fontSize: 28,
  },
  introTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#1A3E36',
    marginBottom: Spacing.two,
    textAlign: 'center',
  },
  introDesc: {
    fontSize: 12,
    lineHeight: 18,
    textAlign: 'center',
    paddingHorizontal: Spacing.one,
    marginBottom: Spacing.three,
  },
  indicatorRow: {
    flexDirection: 'row',
    gap: Spacing.one,
  },
  activeDot: {
    width: 16,
    height: 6,
    borderRadius: 3,
  },
  inactiveDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  actionsContainer: {
    gap: Spacing.two,
  },
  primaryCTA: {
    height: 48,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 2,
  },
  primaryText: {
    fontSize: 14,
    fontWeight: '800',
  },
  secondaryCTA: {
    height: 48,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
  },
  secondaryText: {
    fontSize: 14,
    fontWeight: '800',
  },
  skipPress: {
    alignSelf: 'center',
    marginTop: Spacing.four,
  },
  skipText: {
    fontSize: 12,
    fontWeight: '700',
  },
});
