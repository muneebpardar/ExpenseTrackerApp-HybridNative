import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  ScrollView,
  Pressable,
  Platform,
  StatusBar,
  TextInput,
  FlatList,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { BottomTabInset, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export default function TransactionsScreen() {
  const insets = useSafeAreaInsets();
  const theme = useTheme();
  const router = useRouter();

  // Transactions active type filter (All, Income, Expense)
  const [activeTab, setActiveTab] = useState<'All' | 'Income' | 'Expense'>('All');
  // Search query
  const [searchQuery, setSearchQuery] = useState('');
  // Show/Hide Quick Add Drawer Form
  const [showAddForm, setShowAddForm] = useState(false);

  // New Transaction Form inputs
  const [newTitle, setNewTitle] = useState('');
  const [newAmount, setNewAmount] = useState('');
  const [newCategory, setNewCategory] = useState('Shopping');
  const [newType, setNewType] = useState<'income' | 'expense'>('expense');

  // Initial mock list
  const [transactionsList, setTransactionsList] = useState([
    {
      id: 't1',
      title: 'Business Salary',
      category: 'Business',
      date: 'April 30, 2026',
      amount: 85000.00,
      type: 'income',
      emoji: '💰',
      bg: '#E2F7F2',
    },
    {
      id: 't2',
      title: 'Mega Groceries Store',
      category: 'Shopping',
      date: 'April 29, 2026',
      amount: -4320.00,
      type: 'expense',
      emoji: '🛍️',
      bg: '#FFECEC',
    },
    {
      id: 't3',
      title: 'Hi-Octane Fuel',
      category: 'Transport',
      date: 'April 28, 2026',
      amount: -2500.00,
      type: 'expense',
      emoji: '⛽',
      bg: '#E6F0FA',
    },
    {
      id: 't4',
      title: 'Apartment Monthly Rent',
      category: 'Home',
      date: 'April 01, 2026',
      amount: -25000.00,
      type: 'expense',
      emoji: '🏠',
      bg: '#FAF0E6',
    },
    {
      id: 't5',
      title: 'Freelance UI/UX Work',
      category: 'Design Work',
      date: 'April 25, 2026',
      amount: 12500.00,
      type: 'income',
      emoji: '💻',
      bg: '#F5E6FF',
    },
    {
      id: 't6',
      title: 'Pharmaplus Medicine',
      category: 'Medicine',
      date: 'April 24, 2026',
      amount: -1250.00,
      type: 'expense',
      emoji: '💊',
      bg: '#EBF4FE',
    },
  ]);

  const categories = [
    { label: 'Shopping', emoji: '🛍️', bg: '#FFECEC' },
    { label: 'Business', emoji: '💰', bg: '#E2F7F2' },
    { label: 'Transport', emoji: '⛽', bg: '#E6F0FA' },
    { label: 'Home', emoji: '🏠', bg: '#FAF0E6' },
    { label: 'Medicine', emoji: '💊', bg: '#EBF4FE' },
  ];

  // Add Transaction execution
  const handleAddTransaction = () => {
    if (!newTitle || !newAmount) return;
    const numAmt = parseFloat(newAmount);
    if (isNaN(numAmt)) return;

    const selectedCatObj = categories.find(c => c.label === newCategory) || categories[0];
    
    const newTx = {
      id: `t_${Date.now()}`,
      title: newTitle,
      category: newCategory,
      date: 'Today',
      amount: newType === 'expense' ? -numAmt : numAmt,
      type: newType,
      emoji: selectedCatObj.emoji,
      bg: selectedCatObj.bg,
    };

    setTransactionsList([newTx, ...transactionsList]);
    
    // Reset Form
    setNewTitle('');
    setNewAmount('');
    setShowAddForm(false);
  };

  // Filter logic
  const filteredTransactions = transactionsList.filter(item => {
    // 1. Filter by Tab
    if (activeTab === 'Income' && item.type !== 'income') return false;
    if (activeTab === 'Expense' && item.type !== 'expense') return false;
    
    // 2. Filter by Search Query
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      return (
        item.title.toLowerCase().includes(query) || 
        item.category.toLowerCase().includes(query)
      );
    }
    return true;
  });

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
            Transactions History
          </ThemedText>
          <Pressable 
            onPress={() => setShowAddForm(!showAddForm)}
            style={styles.notificationBadgeContainer}
          >
            <View style={[styles.addBtnCircle, { backgroundColor: '#ffffff' }]}>
              <ThemedText style={styles.addBtnIcon} themeColor="primaryDark">＋</ThemedText>
            </View>
          </Pressable>
        </View>
      </View>

      {/* ⚪ Content container */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        style={styles.scrollView}
      >
        <View style={styles.contentPusher} />

        {/* 📝 Search & Filters bar */}
        <ThemedView type="backgroundElement" style={styles.filterCard}>
          <TextInput
            placeholder="Search transactions..."
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholderTextColor={theme.textSecondary}
            style={[
              styles.searchInput, 
              { 
                backgroundColor: theme.background, 
                color: theme.text,
                borderColor: theme.border
              }
            ]}
          />

          {/* Type segmented pills */}
          <View style={styles.tabButtonsContainer}>
            {(['All', 'Income', 'Expense'] as const).map((tab) => {
              const isSelected = activeTab === tab;
              return (
                <Pressable
                  key={tab}
                  onPress={() => setActiveTab(tab)}
                  style={[
                    styles.tabPill,
                    isSelected 
                      ? { backgroundColor: theme.primary } 
                      : { backgroundColor: theme.backgroundSelected }
                  ]}
                >
                  <ThemedText 
                    style={styles.tabPillText}
                    themeColor={isSelected ? 'backgroundElement' : 'text'}
                  >
                    {tab}
                  </ThemedText>
                </Pressable>
              );
            })}
          </View>
        </ThemedView>

        {/* ➕ Quick Add Form Drawer (If active) */}
        {showAddForm && (
          <ThemedView type="backgroundElement" style={styles.drawerContainer}>
            <View style={styles.drawerHeader}>
              <ThemedText style={styles.drawerTitle}>Quick Transaction Entry</ThemedText>
              <Pressable onPress={() => setShowAddForm(false)}>
                <ThemedText style={styles.closeEmoji}>✕</ThemedText>
              </Pressable>
            </View>

            {/* Type selector */}
            <View style={styles.typeSwitchRow}>
              <Pressable
                onPress={() => setNewType('income')}
                style={[
                  styles.switchHalf,
                  newType === 'income' 
                    ? { backgroundColor: theme.primary } 
                    : { backgroundColor: theme.background }
                ]}
              >
                <ThemedText 
                  style={styles.switchText}
                  themeColor={newType === 'income' ? 'backgroundElement' : 'textSecondary'}
                >
                  Income
                </ThemedText>
              </Pressable>

              <Pressable
                onPress={() => setNewType('expense')}
                style={[
                  styles.switchHalf,
                  newType === 'expense' 
                    ? { backgroundColor: theme.danger } 
                    : { backgroundColor: theme.background }
                ]}
              >
                <ThemedText 
                  style={styles.switchText}
                  themeColor={newType === 'expense' ? 'backgroundElement' : 'textSecondary'}
                >
                  Expense
                </ThemedText>
              </Pressable>
            </View>

            {/* Title Input */}
            <TextInput
              placeholder="Transaction Title (e.g. Shell Petrol)"
              value={newTitle}
              onChangeText={setNewTitle}
              placeholderTextColor={theme.textSecondary}
              style={[styles.formInput, { backgroundColor: theme.background, color: theme.text }]}
            />

            {/* Amount Input */}
            <TextInput
              placeholder="Amount in PKR"
              value={newAmount}
              onChangeText={setNewAmount}
              keyboardType="numeric"
              placeholderTextColor={theme.textSecondary}
              style={[styles.formInput, { backgroundColor: theme.background, color: theme.text }]}
            />

            {/* Category Select Pills */}
            <ThemedText style={styles.inputHeading} themeColor="textSecondary">
              Choose Category
            </ThemedText>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.catPillScrollView}>
              {categories.map((c) => {
                const isSelected = newCategory === c.label;
                return (
                  <Pressable
                    key={c.label}
                    onPress={() => setNewCategory(c.label)}
                    style={[
                      styles.catSelectPill,
                      { backgroundColor: isSelected ? theme.primary : theme.background }
                    ]}
                  >
                    <ThemedText style={styles.catPillLabel} themeColor={isSelected ? 'backgroundElement' : 'text'}>
                      {c.emoji} {c.label}
                    </ThemedText>
                  </Pressable>
                );
              })}
            </ScrollView>

            <Pressable 
              onPress={handleAddTransaction} 
              style={[styles.submitButton, { backgroundColor: newType === 'expense' ? theme.danger : theme.primary }]}
            >
              <ThemedText style={styles.submitText} themeColor="backgroundElement">
                Confirm Transaction Entry
              </ThemedText>
            </Pressable>
          </ThemedView>
        )}

        {/* 📋 Transactions List Feed */}
        <View style={styles.txFeedList}>
          {filteredTransactions.length === 0 ? (
            <View style={styles.emptyStateContainer}>
              <ThemedText style={styles.emptyStateEmoji}>🔍</ThemedText>
              <ThemedText style={styles.emptyStateTitle}>No Records Found</ThemedText>
              <ThemedText style={styles.emptyStateDesc} themeColor="textSecondary">
                We couldn't find any transaction matches. Try modifying your filter or queries.
              </ThemedText>
            </View>
          ) : (
            <FlatList
              data={filteredTransactions}
              keyExtractor={(item) => item.id}
              scrollEnabled={false}
              renderItem={({ item }) => {
                const isNegative = item.amount < 0;
                return (
                  <ThemedView type="backgroundElement" style={styles.txRow}>
                    <View style={[styles.txIconCircle, { backgroundColor: item.bg }]}>
                      <ThemedText style={styles.txEmoji}>{item.emoji}</ThemedText>
                    </View>

                    <View style={styles.txDetailsCol}>
                      <ThemedText style={styles.txTitleText}>
                        {item.title}
                      </ThemedText>
                      <ThemedText style={styles.txMetaText} themeColor="textSecondary">
                        {item.category} • {item.date}
                      </ThemedText>
                    </View>

                    <ThemedText 
                      style={styles.txAmountText} 
                      themeColor={isNegative ? 'danger' : 'primaryDark'}
                    >
                      {isNegative ? '-' : '+'}{formatCurrency(Math.abs(item.amount)).replace('PKR ', '')}
                    </ThemedText>
                  </ThemedView>
                );
              }}
              ItemSeparatorComponent={() => <View style={{ height: Spacing.two }} />}
            />
          )}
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
  addBtnCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  addBtnIcon: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  contentPusher: {
    height: 125,
  },
  filterCard: {
    borderRadius: 24,
    padding: Spacing.three,
    shadowColor: '#1A3E36',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
    marginBottom: Spacing.four,
    gap: Spacing.two,
  },
  searchInput: {
    height: 46,
    borderRadius: 14,
    paddingHorizontal: Spacing.three,
    fontSize: 14,
    fontWeight: '600',
    borderWidth: 1,
  },
  tabButtonsContainer: {
    flexDirection: 'row',
    gap: Spacing.two,
    marginTop: Spacing.one,
  },
  tabPill: {
    flex: 1,
    height: 38,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabPillText: {
    fontSize: 12,
    fontWeight: '700',
  },
  drawerContainer: {
    borderRadius: 24,
    padding: Spacing.four,
    marginBottom: Spacing.four,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 20,
    elevation: 6,
  },
  drawerHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.three,
  },
  drawerTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#1A3E36',
  },
  closeEmoji: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  typeSwitchRow: {
    flexDirection: 'row',
    gap: Spacing.two,
    marginBottom: Spacing.three,
  },
  switchHalf: {
    flex: 1,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  switchText: {
    fontSize: 12,
    fontWeight: '700',
  },
  formInput: {
    height: 46,
    borderRadius: 14,
    paddingHorizontal: Spacing.three,
    fontSize: 14,
    marginBottom: Spacing.two,
    fontWeight: '600',
  },
  inputHeading: {
    fontSize: 12,
    fontWeight: '700',
    marginBottom: Spacing.two,
    marginTop: Spacing.one,
  },
  catPillScrollView: {
    flexDirection: 'row',
    marginBottom: Spacing.four,
  },
  catSelectPill: {
    paddingVertical: Spacing.one + Spacing.half,
    paddingHorizontal: Spacing.three,
    borderRadius: 12,
    marginRight: Spacing.two,
  },
  catPillLabel: {
    fontSize: 12,
    fontWeight: '600',
  },
  submitButton: {
    height: 48,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: Spacing.one,
  },
  submitText: {
    fontSize: 14,
    fontWeight: '800',
  },
  txFeedList: {
    gap: Spacing.two,
  },
  txRow: {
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
  txIconCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  txEmoji: {
    fontSize: 20,
  },
  txDetailsCol: {
    flex: 1,
    marginLeft: Spacing.three,
  },
  txTitleText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1A3E36',
  },
  txMetaText: {
    fontSize: 11,
    marginTop: Spacing.half,
    fontWeight: '500',
  },
  txAmountText: {
    fontSize: 15,
    fontWeight: '800',
  },
  emptyStateContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.six,
  },
  emptyStateEmoji: {
    fontSize: 48,
    marginBottom: Spacing.two,
  },
  emptyStateTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#1A3E36',
    marginBottom: Spacing.one,
  },
  emptyStateDesc: {
    fontSize: 12,
    textAlign: 'center',
    paddingHorizontal: Spacing.six,
    lineHeight: 18,
  },
});
