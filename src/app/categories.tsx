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
import { BottomTabInset, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export default function CategoriesScreen() {
  const insets = useSafeAreaInsets();
  const theme = useTheme();
  const router = useRouter();

  // Control category drawer visibility
  const [showAddCat, setShowAddCat] = useState(false);
  // Input states
  const [catName, setCatName] = useState('');
  const [catLimit, setCatLimit] = useState('');
  const [selectedEmoji, setSelectedEmoji] = useState('🍿');
  const [selectedBg, setSelectedBg] = useState('#FEF6E9');

  // Initial Category limits matching Figma
  const [categoriesList, setCategoriesList] = useState([
    {
      id: 'cat_1',
      name: 'Food & Dining',
      spent: 12450.00,
      limit: 25000.00,
      emoji: '🍔',
      color: theme.danger,
      bg: '#FFECEC',
    },
    {
      id: 'cat_2',
      name: 'Transport & Fuel',
      spent: 6800.00,
      limit: 15000.00,
      emoji: '🚗',
      color: theme.secondary,
      bg: '#E6F0FA',
    },
    {
      id: 'cat_3',
      name: 'Apartment Rent',
      spent: 25000.00,
      limit: 25000.00,
      emoji: '🏠',
      color: '#F5A623',
      bg: '#FEF6E9',
    },
    {
      id: 'cat_4',
      name: 'Gifts & Rewards',
      spent: 1500.00,
      limit: 10000.00,
      emoji: '🎁',
      color: '#9013FE',
      bg: '#F3EAFE',
    },
    {
      id: 'cat_5',
      name: 'Medical & Care',
      spent: 1250.00,
      limit: 8000.00,
      emoji: '💊',
      color: '#4A90E2',
      bg: '#EBF4FE',
    },
    {
      id: 'cat_6',
      name: 'Entertainments',
      spent: 5400.00,
      limit: 12000.00,
      emoji: '🍿',
      color: '#E040FB',
      bg: '#FEEBFF',
    },
  ]);

  const presetColors = [
    { bg: '#FFECEC', color: theme.danger, emoji: '🍔' },
    { bg: '#E6F0FA', color: theme.secondary, emoji: '🚗' },
    { bg: '#FEF6E9', color: '#F5A623', emoji: '🏠' },
    { bg: '#F3EAFE', color: '#9013FE', emoji: '🎁' },
    { bg: '#EBF4FE', color: '#4A90E2', emoji: '💊' },
    { bg: '#FEEBFF', color: '#E040FB', emoji: '🍿' },
  ];

  const handleAddCategory = () => {
    if (!catName || !catLimit) return;
    const limitNum = parseFloat(catLimit);
    if (isNaN(limitNum)) return;

    const matchedPreset = presetColors.find(p => p.emoji === selectedEmoji) || presetColors[0];

    const newCategoryObj = {
      id: `cat_${Date.now()}`,
      name: catName,
      spent: 0.00,
      limit: limitNum,
      emoji: selectedEmoji,
      color: matchedPreset.color,
      bg: matchedPreset.bg,
    };

    setCategoriesList([...categoriesList, newCategoryObj]);

    // Reset inputs
    setCatName('');
    setCatLimit('');
    setShowAddCat(false);
  };

  const formatCurrency = (val: number) => {
    return `PKR ${val.toLocaleString('en-PK', {
      maximumFractionDigits: 0,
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
            Bachat Categories
          </ThemedText>
          <Pressable 
            onPress={() => setShowAddCat(!showAddCat)}
            style={styles.notificationBadgeContainer}
          >
            <View style={[styles.addBtnCircle, { backgroundColor: '#ffffff' }]}>
              <ThemedText style={styles.addBtnIcon} themeColor="primaryDark">＋</ThemedText>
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

        {/* ➕ Add Category Form Drawer (If active) */}
        {showAddCat && (
          <ThemedView type="backgroundElement" style={styles.drawerCard}>
            <View style={styles.drawerHeader}>
              <ThemedText style={styles.drawerTitle}>Create Budget Category</ThemedText>
              <Pressable onPress={() => setShowAddCat(false)}>
                <ThemedText style={styles.closeEmoji}>✕</ThemedText>
              </Pressable>
            </View>

            {/* Category Name Input */}
            <TextInput
              placeholder="Category Name (e.g. Travel, Games)"
              value={catName}
              onChangeText={setCatName}
              placeholderTextColor={theme.textSecondary}
              style={[styles.formInput, { backgroundColor: theme.background, color: theme.text }]}
            />

            {/* Budget Limit Input */}
            <TextInput
              placeholder="Budget Spending Limit (PKR)"
              value={catLimit}
              onChangeText={setCatLimit}
              keyboardType="numeric"
              placeholderTextColor={theme.textSecondary}
              style={[styles.formInput, { backgroundColor: theme.background, color: theme.text }]}
            />

            {/* Emoji and Preset Selectors */}
            <ThemedText style={styles.inputHeading} themeColor="textSecondary">
              Select Preset Emoji Badge
            </ThemedText>
            <View style={styles.presetPillsRow}>
              {presetColors.map((p) => {
                const isSelected = selectedEmoji === p.emoji;
                return (
                  <Pressable
                    key={p.emoji}
                    onPress={() => {
                      setSelectedEmoji(p.emoji);
                      setSelectedBg(p.bg);
                    }}
                    style={[
                      styles.presetBadgeCircle,
                      { backgroundColor: p.bg },
                      isSelected && { borderWidth: 2, borderColor: theme.primary }
                    ]}
                  >
                    <ThemedText style={styles.presetEmojiText}>{p.emoji}</ThemedText>
                  </Pressable>
                );
              })}
            </View>

            <Pressable 
              onPress={handleAddCategory} 
              style={[styles.submitButton, { backgroundColor: theme.primary }]}
            >
              <ThemedText style={styles.submitText} themeColor="backgroundElement">
                Create & Add Budget Category
              </ThemedText>
            </Pressable>
          </ThemedView>
        )}

        {/* 📑 Categories Budget Grid */}
        <View style={styles.categoriesGrid}>
          {categoriesList.map((item) => {
            const percentVal = Math.min(Math.round((item.spent / item.limit) * 100), 100);
            return (
              <ThemedView key={item.id} type="backgroundElement" style={styles.gridCard}>
                <View style={[styles.cardIconCircle, { backgroundColor: item.bg }]}>
                  <ThemedText style={styles.cardEmojiText}>{item.emoji}</ThemedText>
                </View>

                <ThemedText style={styles.cardTitleText}>
                  {item.name}
                </ThemedText>

                <View style={styles.metricsBox}>
                  <View style={styles.metricRow}>
                    <ThemedText style={styles.metricLabel} themeColor="textSecondary">Spent:</ThemedText>
                    <ThemedText style={styles.spentVal} themeColor={percentVal >= 90 ? 'danger' : 'text'}>
                      {formatCurrency(item.spent)}
                    </ThemedText>
                  </View>
                  <View style={styles.metricRow}>
                    <ThemedText style={styles.metricLabel} themeColor="textSecondary">Budget:</ThemedText>
                    <ThemedText style={styles.limitVal} themeColor="textSecondary">
                      {formatCurrency(item.limit)}
                    </ThemedText>
                  </View>
                </View>

                {/* Progress bar with percentage tags */}
                <View style={styles.progressContainer}>
                  <View style={[styles.progressTrack, { backgroundColor: theme.backgroundSelected }]}>
                    <View 
                      style={[
                        styles.progressFill, 
                        { width: `${percentVal}%`, backgroundColor: item.color }
                      ]} 
                    />
                  </View>
                  <ThemedText 
                    style={styles.percentageLabelText} 
                    themeColor={percentVal >= 90 ? 'danger' : 'primaryDark'}
                  >
                    {percentVal}% Used
                  </ThemedText>
                </View>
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
  drawerCard: {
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
  presetPillsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: Spacing.four,
  },
  presetBadgeCircle: {
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: 'center',
    justifyContent: 'center',
  },
  presetEmojiText: {
    fontSize: 18,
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
  categoriesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: Spacing.three,
  },
  gridCard: {
    width: '47.5%',
    borderRadius: 20,
    padding: Spacing.three,
    shadowColor: '#1A3E36',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
    marginBottom: Spacing.one,
  },
  cardIconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.two,
  },
  cardEmojiText: {
    fontSize: 18,
  },
  cardTitleText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1A3E36',
    marginBottom: Spacing.two,
  },
  metricsBox: {
    gap: Spacing.half,
    marginBottom: Spacing.two,
  },
  metricRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  metricLabel: {
    fontSize: 10,
    fontWeight: '600',
  },
  spentVal: {
    fontSize: 11,
    fontWeight: '700',
  },
  limitVal: {
    fontSize: 11,
    fontWeight: '600',
  },
  progressContainer: {
    marginTop: Spacing.one,
    gap: Spacing.one,
  },
  progressTrack: {
    height: 5,
    borderRadius: 2.5,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 2.5,
  },
  percentageLabelText: {
    fontSize: 10,
    fontWeight: '700',
    alignSelf: 'flex-end',
  },
});
