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

export default function AnalysisScreen() {
  const insets = useSafeAreaInsets();
  const theme = useTheme();
  const router = useRouter();

  // Active filter state matching Figma (Daily, Weekly, Monthly, Yearly)
  const [activeChartFilter, setActiveChartFilter] = useState<'Daily' | 'Weekly' | 'Monthly' | 'Yearly'>('Daily');

  // Chart data for daily side-by-side bars (Income in teal, Expense in blue)
  const weeklyChartData = [
    { day: 'Mon', income: 75, expense: 45, incomeVal: 4500, expenseVal: 2700 },
    { day: 'Tue', income: 45, expense: 80, incomeVal: 2700, expenseVal: 4800 },
    { day: 'Wed', income: 90, expense: 35, incomeVal: 5400, expenseVal: 2100 },
    { day: 'Thu', income: 35, expense: 50, incomeVal: 2100, expenseVal: 3000 },
    { day: 'Fri', income: 85, expense: 65, incomeVal: 5100, expenseVal: 3900 },
    { day: 'Sat', income: 25, expense: 20, incomeVal: 1500, expenseVal: 1200 },
    { day: 'Sun', income: 60, expense: 70, incomeVal: 3600, expenseVal: 4200 },
  ];

  // Quick stat analysis rows
  const categoryStats = [
    {
      id: 'c1',
      title: 'Food & Groceries',
      amount: -12450.00,
      percent: 42,
      emoji: '🍔',
      color: theme.danger,
      bg: '#FFECEC',
    },
    {
      id: 'c2',
      title: 'Transport & Fuel',
      amount: -6800.00,
      percent: 23,
      emoji: '🚗',
      color: theme.secondary,
      bg: '#E6F0FA',
    },
    {
      id: 'c3',
      title: 'Monthly Rent',
      amount: -25000.00,
      percent: 35,
      emoji: '🏠',
      color: '#F5A623',
      bg: '#FEF6E9',
    },
  ];

  const formatCurrency = (val: number) => {
    const isNegative = val < 0;
    const absVal = Math.abs(val);
    return `${isNegative ? '-' : ''}PKR ${absVal.toLocaleString('en-PK', {
      minimumFractionDigits: 2,
    })}`;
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
            Quickly Analysis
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

      {/* ⚪ Scroll Container */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        style={styles.scrollView}
      >
        <View style={styles.contentPusher} />

        {/* 📉 Analysis Stats Overview Card */}
        <ThemedView type="backgroundElement" style={styles.analysisCard}>
          <View style={styles.cardHeader}>
            <ThemedText style={styles.cardTitle} themeColor="textSecondary">
              Net Outflow Balance
            </ThemedText>
            <View style={styles.trendingBadge}>
              <ThemedText style={styles.trendingText} themeColor="primaryDark">
                ↑ 12% Last Week
              </ThemedText>
            </View>
          </View>
          
          <ThemedText style={styles.totalBalanceAmt}>
            {formatCurrency(135152.60)}
          </ThemedText>

          {/* Side-by-side positive/negative metrics */}
          <View style={styles.subStatsRow}>
            <View style={styles.subStatItem}>
              <ThemedText style={styles.subStatLabel} themeColor="textSecondary">
                Total Revenue
              </ThemedText>
              <ThemedText style={styles.subStatValue} themeColor="primaryDark">
                +PKR 97,500.00
              </ThemedText>
            </View>

            <View style={[styles.subDivider, { backgroundColor: theme.border }]} />

            <View style={styles.subStatItem}>
              <ThemedText style={styles.subStatLabel} themeColor="textSecondary">
                Total Expenses
              </ThemedText>
              <ThemedText style={styles.subStatValue} themeColor="danger">
                -PKR 36,870.40
              </ThemedText>
            </View>
          </View>
        </ThemedView>

        {/* 📊 Segment Filters & Custom Double Bar Chart */}
        <ThemedView type="backgroundElement" style={styles.chartCard}>
          <View style={styles.chartHeaderRow}>
            <ThemedText style={styles.chartTitle}>
              Weekly Spending Flow
            </ThemedText>
            
            {/* Quick magnify / calendar icon actions */}
            <View style={styles.headerActionPills}>
              <Pressable style={[styles.actionCircle, { backgroundColor: theme.backgroundSelected }]}>
                <ThemedText style={styles.actionEmoji}>🔍</ThemedText>
              </Pressable>
              <Pressable style={[styles.actionCircle, { backgroundColor: theme.backgroundSelected }]}>
                <ThemedText style={styles.actionEmoji}>📅</ThemedText>
              </Pressable>
            </View>
          </View>

          {/* Chart time filter pills */}
          <View style={styles.chartFilterRow}>
            {(['Daily', 'Weekly', 'Monthly', 'Yearly'] as const).map((filter) => {
              const isActive = activeChartFilter === filter;
              return (
                <Pressable
                  key={filter}
                  onPress={() => setActiveChartFilter(filter)}
                  style={[
                    styles.chartPillButton,
                    isActive 
                      ? { backgroundColor: theme.primary } 
                      : { backgroundColor: theme.backgroundSelected }
                  ]}
                >
                  <ThemedText
                    style={styles.chartPillText}
                    themeColor={isActive ? 'backgroundElement' : 'text'}
                  >
                    {filter}
                  </ThemedText>
                </Pressable>
              );
            })}
          </View>

          {/* 📊 High Fidelity Side-by-side Dual Bar Chart Component */}
          <View style={styles.chartVisualContainer}>
            <View style={styles.barsGrid}>
              {weeklyChartData.map((item) => (
                <View key={item.day} style={styles.chartBarGroup}>
                  <View style={styles.barPairWrapper}>
                    {/* Teal Income Bar */}
                    <View 
                      style={[
                        styles.barSingleFill, 
                        { height: `${item.income}%`, backgroundColor: theme.primary }
                      ]} 
                    />
                    
                    {/* Blue Expense Bar */}
                    <View 
                      style={[
                        styles.barSingleFill, 
                        { height: `${item.expense}%`, backgroundColor: theme.secondary }
                      ]} 
                    />
                  </View>
                  <ThemedText style={styles.barLabel} themeColor="textSecondary">
                    {item.day}
                  </ThemedText>
                </View>
              ))}
            </View>
          </View>

          {/* Color Key Legend */}
          <View style={styles.legendRow}>
            <View style={styles.legendItem}>
              <View style={[styles.legendIndicator, { backgroundColor: theme.primary }]} />
              <ThemedText style={styles.legendText} themeColor="textSecondary">Income</ThemedText>
            </View>
            <View style={styles.legendItem}>
              <View style={[styles.legendIndicator, { backgroundColor: theme.secondary }]} />
              <ThemedText style={styles.legendText} themeColor="textSecondary">Expenses</ThemedText>
            </View>
          </View>
        </ThemedView>

        {/* 📂 Categorized Expenditure Insights */}
        <View style={styles.insightsHeader}>
          <ThemedText style={styles.sectionHeading}>
            Expenses Categories
          </ThemedText>
          <Pressable>
            <ThemedText style={styles.seeAllText} themeColor="secondary">
              See All
            </ThemedText>
          </Pressable>
        </View>

        <View style={styles.categoriesStatsList}>
          {categoryStats.map((item) => (
            <ThemedView key={item.id} type="backgroundElement" style={styles.categoryItemRow}>
              <View style={[styles.miniBadgeCircle, { backgroundColor: item.bg }]}>
                <ThemedText style={styles.badgeEmoji}>{item.emoji}</ThemedText>
              </View>

              <View style={styles.categoryInfoCol}>
                <View style={styles.categoryTitleRow}>
                  <ThemedText style={styles.categoryTitleText}>
                    {item.title}
                  </ThemedText>
                  <ThemedText style={styles.categoryValueText} themeColor="danger">
                    {formatCurrency(item.amount).replace('PKR ', '')}
                  </ThemedText>
                </View>

                {/* Progress ratio tracker */}
                <View style={styles.percentageIndicatorContainer}>
                  <View style={[styles.ratioTrackBar, { backgroundColor: theme.backgroundSelected }]}>
                    <View style={[styles.ratioFillBar, { width: `${item.percent}%`, backgroundColor: item.color }]} />
                  </View>
                  <ThemedText style={styles.percentText} themeColor="textSecondary">
                    {item.percent}%
                  </ThemedText>
                </View>
              </View>
            </ThemedView>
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
  analysisCard: {
    borderRadius: 24,
    padding: Spacing.four,
    shadowColor: '#1A3E36',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 16,
    elevation: 4,
    marginBottom: Spacing.four,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cardTitle: {
    fontSize: 14,
    fontWeight: '600',
  },
  trendingBadge: {
    backgroundColor: '#EBFBF7',
    paddingVertical: Spacing.half,
    paddingHorizontal: Spacing.two,
    borderRadius: 8,
  },
  trendingText: {
    fontSize: 11,
    fontWeight: '700',
  },
  totalBalanceAmt: {
    fontSize: 32,
    fontWeight: '800',
    color: '#1A3E36',
    marginTop: Spacing.one,
  },
  subStatsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: Spacing.four,
  },
  subStatItem: {
    flex: 1,
  },
  subStatLabel: {
    fontSize: 11,
    fontWeight: '600',
    marginBottom: Spacing.half,
  },
  subStatValue: {
    fontSize: 14,
    fontWeight: '800',
  },
  subDivider: {
    width: 1,
    height: 30,
    marginHorizontal: Spacing.three,
  },
  chartCard: {
    borderRadius: 24,
    padding: Spacing.four,
    shadowColor: '#1A3E36',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 16,
    elevation: 4,
    marginBottom: Spacing.four,
  },
  chartHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.three,
  },
  chartTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#1A3E36',
  },
  headerActionPills: {
    flexDirection: 'row',
    gap: Spacing.two,
  },
  actionCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionEmoji: {
    fontSize: 14,
  },
  chartFilterRow: {
    flexDirection: 'row',
    gap: Spacing.two,
    marginBottom: Spacing.five,
  },
  chartPillButton: {
    flex: 1,
    paddingVertical: Spacing.one + Spacing.half,
    borderRadius: 12,
    alignItems: 'center',
  },
  chartPillText: {
    fontSize: 11,
    fontWeight: '700',
  },
  chartVisualContainer: {
    height: 190,
    justifyContent: 'flex-end',
    borderBottomWidth: 1,
    borderBottomColor: '#E2ECE9',
    paddingBottom: Spacing.one,
  },
  barsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    height: '100%',
  },
  chartBarGroup: {
    alignItems: 'center',
    flex: 1,
  },
  barPairWrapper: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'flex-end',
    gap: 3,
    height: '100%',
    width: '100%',
    paddingBottom: Spacing.one,
  },
  barSingleFill: {
    width: 8,
    borderRadius: 4,
    minHeight: 4,
  },
  barLabel: {
    fontSize: 11,
    fontWeight: '600',
    marginTop: Spacing.one,
  },
  legendRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: Spacing.four,
    marginTop: Spacing.three,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.one + Spacing.half,
  },
  legendIndicator: {
    width: 12,
    height: 6,
    borderRadius: 3,
  },
  legendText: {
    fontSize: 11,
    fontWeight: '600',
  },
  insightsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.three,
    marginTop: Spacing.one,
  },
  sectionHeading: {
    fontSize: 18,
    fontWeight: '800',
    color: '#1A3E36',
  },
  seeAllText: {
    fontSize: 13,
    fontWeight: '700',
  },
  categoriesStatsList: {
    gap: Spacing.two,
  },
  categoryItemRow: {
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
  miniBadgeCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeEmoji: {
    fontSize: 20,
  },
  categoryInfoCol: {
    flex: 1,
    marginLeft: Spacing.three,
    justifyContent: 'center',
  },
  categoryTitleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.one + Spacing.half,
  },
  categoryTitleText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1A3E36',
  },
  categoryValueText: {
    fontSize: 14,
    fontWeight: '800',
  },
  percentageIndicatorContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
  },
  ratioTrackBar: {
    flex: 1,
    height: 6,
    borderRadius: 3,
    overflow: 'hidden',
  },
  ratioFillBar: {
    height: '100%',
    borderRadius: 3,
  },
  percentText: {
    fontSize: 11,
    fontWeight: '700',
    minWidth: 28,
    textAlign: 'right',
  },
});
