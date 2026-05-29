import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  ScrollView,
  Pressable,
  Platform,
  StatusBar,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { BottomTabInset, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const theme = useTheme();
  const router = useRouter();
  
  // State for hiding/showing balance values
  const [hideBalance, setHideBalance] = useState(false);
  // State for active transaction feed filter
  const [activeFilter, setActiveFilter] = useState<'Daily' | 'Weekly' | 'Monthly'>('Monthly');

  // Custom mock data representing transactions matching Figma
  const transactions = [
    {
      id: '1',
      title: 'Monthly Salary',
      category: 'Business',
      date: '18:27 - April 30',
      amount: 85000.00,
      type: 'income',
      emoji: '💰',
      bg: '#E2F7F2',
    },
    {
      id: '2',
      title: 'Groceries Store',
      category: 'Shopping',
      date: '14:15 - April 29',
      amount: -4320.00,
      type: 'expense',
      emoji: '🛍️',
      bg: '#FFECEC',
    },
    {
      id: '3',
      title: 'Fuel Station',
      category: 'Transport',
      date: '09:30 - April 28',
      amount: -2500.00,
      type: 'expense',
      emoji: '⛽',
      bg: '#E6F0FA',
    },
    {
      id: '4',
      title: 'Apartment Rent',
      category: 'Home',
      date: '10:00 - April 01',
      amount: -25000.00,
      type: 'expense',
      emoji: '🏠',
      bg: '#FAF0E6',
    },
    {
      id: '5',
      title: 'Freelance Design',
      category: 'Design Work',
      date: '19:40 - April 25',
      amount: 12500.00,
      type: 'income',
      emoji: '💻',
      bg: '#F5E6FF',
    },
  ];

  // Helper to format currency
  const formatCurrency = (val: number) => {
    if (hideBalance) return '••••••';
    const isNegative = val < 0;
    const absVal = Math.abs(val);
    const formatted = absVal.toLocaleString('en-PK', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
    return `${isNegative ? '-' : ''}PKR ${formatted}`;
  };

  return (
    <View style={[styles.mainContainer, { backgroundColor: theme.background }]}>
      <StatusBar barStyle="light-content" backgroundColor={theme.primary} />
      
      {/* 🟢 Top Green Panel */}
      <View style={[styles.headerBlock, { backgroundColor: theme.primary, paddingTop: insets.top + Spacing.three }]}>
        <View style={styles.headerInfoRow}>
          <View>
            <ThemedText style={styles.goodMorningText} themeColor="backgroundElement">
              Good Morning
            </ThemedText>
            <ThemedText style={styles.userNameText} themeColor="backgroundElement">
              Hi, Welcome Back!
            </ThemedText>
          </View>
          
          <Pressable 
            onPress={() => router.push('/notifications')}
            style={styles.notificationBadgeContainer}
          >
            <View style={[styles.bellCircle, { backgroundColor: 'rgba(255,255,255,0.25)' }]}>
              <ThemedText style={styles.bellEmoji}>🔔</ThemedText>
            </View>
            <View style={[styles.notificationDot, { backgroundColor: theme.danger }]} />
          </Pressable>
        </View>
      </View>

      {/* ⚪ Content Container overlapping the split-screen */}
      <ScrollView 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        style={styles.scrollView}
      >
        <View style={styles.contentPusher} />
        
        {/* 💳 Balance Tracker Card */}
        <ThemedView type="backgroundElement" style={styles.balanceCard}>
          <View style={styles.balanceHeaderRow}>
            <Pressable 
              onPress={() => setHideBalance(!hideBalance)}
              style={styles.balanceLabelPressable}
            >
              <View style={[styles.checkboxCircle, { backgroundColor: theme.backgroundSelected }]}>
                <ThemedText style={styles.checkIcon}>{hideBalance ? '👁️' : '✓'}</ThemedText>
              </View>
              <ThemedText style={styles.balanceLabel} themeColor="textSecondary">
                Total Balance
              </ThemedText>
            </Pressable>

            <ThemedText style={styles.cardExpenseText} themeColor="secondary">
              {formatCurrency(-11870.40)}
            </ThemedText>
          </View>

          <ThemedText style={styles.balanceAmountText}>
            {formatCurrency(147023.00)}
          </ThemedText>

          {/* Budget progress bar */}
          <View style={styles.progressSection}>
            <View style={styles.progressLabelsRow}>
              <ThemedText style={styles.progressLabel} themeColor="textSecondary">
                Spending Limit Limit (30% Spent)
              </ThemedText>
              <ThemedText style={styles.progressValue} themeColor="text">
                PKR 20,000 / 66,000
              </ThemedText>
            </View>
            <View style={[styles.progressTrack, { backgroundColor: theme.backgroundSelected }]}>
              <View style={[styles.progressFill, { width: '30%', backgroundColor: theme.primary }]} />
            </View>
          </View>

          {/* Budget reminder alert row */}
          <View style={[styles.budgetReminderPill, { backgroundColor: '#EBFBF7' }]}>
            <View style={[styles.smallCheck, { backgroundColor: theme.primary }]}>
              <ThemedText style={styles.smallCheckText}>✓</ThemedText>
            </View>
            <ThemedText style={styles.reminderText} themeColor="primaryDark">
              30% Of Your Expenses, Looks Good.
            </ThemedText>
          </View>
        </ThemedView>

        {/* 📊 Savings On Goals & Stats Panel */}
        <View style={styles.statsCardRow}>
          {/* Left panel: Savings Goals */}
          <ThemedView type="backgroundElement" style={[styles.statsCard, styles.goalsCard]}>
            <View style={[styles.iconCircle, { backgroundColor: theme.backgroundSelected }]}>
              <ThemedText style={styles.cardEmoji}>🐷</ThemedText>
            </View>
            <ThemedText style={styles.statsLabel} themeColor="textSecondary">
              Savings Goals
            </ThemedText>
            <ThemedText style={styles.statsValue}>
              {formatCurrency(45000.00)}
            </ThemedText>
            <ThemedText style={styles.statsSubtitle} themeColor="primaryDark">
              75% Target Achieved
            </ThemedText>
          </ThemedView>

          {/* Right panel: Revenue / Food last week */}
          <View style={styles.doubleStatsColumn}>
            {/* Revenue card */}
            <ThemedView type="backgroundElement" style={styles.miniStatsCard}>
              <View style={styles.miniHeader}>
                <View style={[styles.miniDot, { backgroundColor: theme.primary }]} />
                <ThemedText style={styles.miniLabel} themeColor="textSecondary">
                  Revenue Last Week
                </ThemedText>
              </View>
              <ThemedText style={styles.miniValue} themeColor="primaryDark">
                {formatCurrency(12500.00)}
              </ThemedText>
            </ThemedView>

            {/* Food Expense card */}
            <ThemedView type="backgroundElement" style={styles.miniStatsCard}>
              <View style={styles.miniHeader}>
                <View style={[styles.miniDot, { backgroundColor: theme.danger }]} />
                <ThemedText style={styles.miniLabel} themeColor="textSecondary">
                  Food Last Week
                </ThemedText>
              </View>
              <ThemedText style={styles.miniValue} themeColor="danger">
                {formatCurrency(-5420.00)}
              </ThemedText>
            </ThemedView>
          </View>
        </View>

        {/* 📑 Filters & Transactions Segment */}
        <View style={styles.transactionsHeader}>
          <ThemedText style={styles.sectionTitle}>
            Recent Transactions
          </ThemedText>
          
          {/* Filter Pills */}
          <View style={styles.pillsContainer}>
            {(['Daily', 'Weekly', 'Monthly'] as const).map((filter) => {
              const isActive = activeFilter === filter;
              return (
                <Pressable
                  key={filter}
                  onPress={() => setActiveFilter(filter)}
                  style={[
                    styles.pillButton,
                    isActive 
                      ? { backgroundColor: theme.primary } 
                      : { backgroundColor: theme.backgroundElement }
                  ]}
                >
                  <ThemedText
                    style={styles.pillText}
                    themeColor={isActive ? 'backgroundElement' : 'textSecondary'}
                  >
                    {filter}
                  </ThemedText>
                </Pressable>
              );
            })}
          </View>
        </View>

        {/* 📋 Transactions Feed List */}
        <View style={styles.transactionsContainer}>
          {transactions.map((item) => {
            const isNegative = item.amount < 0;
            return (
              <ThemedView key={item.id} type="backgroundElement" style={styles.transactionRow}>
                <View style={[styles.categoryIconCircle, { backgroundColor: item.bg }]}>
                  <ThemedText style={styles.transactionEmoji}>{item.emoji}</ThemedText>
                </View>
                
                <View style={styles.transactionTextCol}>
                  <ThemedText style={styles.transactionTitle}>
                    {item.title}
                  </ThemedText>
                  <ThemedText style={styles.transactionMeta} themeColor="textSecondary">
                    {item.category} • {item.date}
                  </ThemedText>
                </View>

                <ThemedText 
                  style={styles.transactionAmount} 
                  themeColor={isNegative ? 'danger' : 'primaryDark'}
                >
                  {isNegative ? '-' : '+'}{formatCurrency(Math.abs(item.amount)).replace('PKR ', '')}
                </ThemedText>
              </ThemedView>
            );
          })}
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
  goodMorningText: {
    fontSize: 14,
    opacity: 0.85,
    fontWeight: '400',
  },
  userNameText: {
    fontSize: 22,
    fontWeight: '700',
    marginTop: Spacing.half,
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
  notificationDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    position: 'absolute',
    right: 2,
    top: 2,
    borderWidth: 2,
    borderColor: '#ffffff',
  },
  contentPusher: {
    height: 125, // Forces the scroll view content to sit perfectly overlapping the header card
  },
  balanceCard: {
    borderRadius: 24,
    padding: Spacing.four,
    shadowColor: '#1A3E36',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 16,
    elevation: 4,
    marginBottom: Spacing.four,
  },
  balanceHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  balanceLabelPressable: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
  },
  checkboxCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkIcon: {
    fontSize: 12,
    fontWeight: 'bold',
  },
  balanceLabel: {
    fontSize: 14,
    fontWeight: '600',
  },
  cardExpenseText: {
    fontSize: 13,
    fontWeight: '700',
  },
  balanceAmountText: {
    fontSize: 34,
    fontWeight: '800',
    marginTop: Spacing.two,
    color: '#1A3E36',
  },
  progressSection: {
    marginTop: Spacing.three,
  },
  progressLabelsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: Spacing.one,
  },
  progressLabel: {
    fontSize: 11,
    fontWeight: '600',
  },
  progressValue: {
    fontSize: 11,
    fontWeight: '700',
  },
  progressTrack: {
    height: 6,
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 3,
  },
  budgetReminderPill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.two,
    paddingHorizontal: Spacing.three,
    borderRadius: 12,
    marginTop: Spacing.three,
    gap: Spacing.two,
  },
  smallCheck: {
    width: 16,
    height: 16,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  smallCheckText: {
    color: '#ffffff',
    fontSize: 10,
    fontWeight: 'bold',
  },
  reminderText: {
    fontSize: 12,
    fontWeight: '700',
  },
  statsCardRow: {
    flexDirection: 'row',
    gap: Spacing.three,
    marginBottom: Spacing.four,
  },
  statsCard: {
    flex: 1.1,
    borderRadius: 20,
    padding: Spacing.three,
    shadowColor: '#1A3E36',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  goalsCard: {
    justifyContent: 'space-between',
    minHeight: 130,
  },
  iconCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'flex-start',
  },
  cardEmoji: {
    fontSize: 18,
  },
  statsLabel: {
    fontSize: 12,
    fontWeight: '600',
    marginTop: Spacing.one,
  },
  statsValue: {
    fontSize: 18,
    fontWeight: '800',
    color: '#1A3E36',
    marginVertical: Spacing.half,
  },
  statsSubtitle: {
    fontSize: 11,
    fontWeight: '700',
  },
  doubleStatsColumn: {
    flex: 1,
    gap: Spacing.two,
  },
  miniStatsCard: {
    flex: 1,
    borderRadius: 16,
    padding: Spacing.two + Spacing.half,
    justifyContent: 'center',
    shadowColor: '#1A3E36',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 1,
  },
  miniHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.one,
    marginBottom: Spacing.one,
  },
  miniDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  miniLabel: {
    fontSize: 10,
    fontWeight: '600',
  },
  miniValue: {
    fontSize: 14,
    fontWeight: '800',
  },
  transactionsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.three,
    marginTop: Spacing.one,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#1A3E36',
  },
  pillsContainer: {
    flexDirection: 'row',
    gap: Spacing.one,
  },
  pillButton: {
    paddingVertical: Spacing.one,
    paddingHorizontal: Spacing.three,
    borderRadius: 12,
  },
  pillText: {
    fontSize: 11,
    fontWeight: '700',
  },
  transactionsContainer: {
    gap: Spacing.two,
  },
  transactionRow: {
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
  categoryIconCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  transactionEmoji: {
    fontSize: 20,
  },
  transactionTextCol: {
    flex: 1,
    marginLeft: Spacing.three,
  },
  transactionTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1A3E36',
  },
  transactionMeta: {
    fontSize: 11,
    marginTop: Spacing.half,
    fontWeight: '500',
  },
  transactionAmount: {
    fontSize: 15,
    fontWeight: '800',
  },
});
