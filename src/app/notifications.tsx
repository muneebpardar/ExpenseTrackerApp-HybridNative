import React from 'react';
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
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export default function NotificationsScreen() {
  const insets = useSafeAreaInsets();
  const theme = useTheme();
  const router = useRouter();

  // Custom notifications data matching the timeline from '5.1 - A - Notification.png'
  const timelineNotifications = [
    {
      group: 'Today',
      items: [
        {
          id: 'n1',
          title: 'Reminder!',
          body: 'Set up your automatic savings targets to secure your PKR 45,000 monthly goals.',
          time: '17:00 - April 24',
          emoji: '🔔',
          bg: '#E2F7F2',
        },
        {
          id: 'n2',
          title: 'New Update',
          body: 'Version 2.4 is now live. Check out the brand-new interactive side-by-side analysis charts!',
          time: '15:20 - April 24',
          emoji: '⭐',
          bg: '#FEF6E9',
        },
      ],
    },
    {
      group: 'Yesterday',
      items: [
        {
          id: 'n3',
          title: 'Transactions Alert',
          body: 'Your weekly groceries payment was logged successfully.',
          category: 'Groceries | Pantry | -PKR 10,000.00',
          time: '12:50 - April 23',
          emoji: '💰',
          bg: '#EBF4FE',
        },
        {
          id: 'n4',
          title: 'Monthly Limit Warning',
          body: 'Your spending in Food & Dining has reached 90% of your allocated budget caps.',
          time: '10:15 - April 23',
          emoji: '🔔',
          bg: '#FFECEC',
        },
      ],
    },
    {
      group: 'This Weekend',
      items: [
        {
          id: 'n5',
          title: 'Expense Record Pushed',
          body: 'A recurring rent transaction of PKR 25,000 has been paid automatically.',
          time: '17:00 - April 20',
          emoji: '↙️',
          bg: '#F3EAFE',
        },
        {
          id: 'n6',
          title: 'Transactions Alert',
          body: 'Weekend dine-out payment was processed.',
          category: 'Food | Dinner | -PKR 5,420.00',
          time: '17:00 - April 19',
          emoji: '💰',
          bg: '#E2F7F2',
        },
      ],
    },
  ];

  return (
    <View style={[styles.mainContainer, { backgroundColor: theme.background }]}>
      <StatusBar barStyle="light-content" backgroundColor={theme.primary} />

      {/* 🟢 Top Green Header Banner */}
      <View style={[styles.headerBlock, { backgroundColor: theme.primary, paddingTop: insets.top + Spacing.three }]}>
        <View style={styles.headerInfoRow}>
          <Pressable 
            onPress={() => router.back()}
            style={styles.backButtonCircle}
          >
            <ThemedText style={styles.headerEmoji}>←</ThemedText>
          </Pressable>
          <ThemedText style={styles.screenTitleText} themeColor="backgroundElement">
            Notification
          </ThemedText>
          <View style={styles.bellPlaceholder}>
            <ThemedText style={styles.bellPlaceholderIcon}>🔔</ThemedText>
          </View>
        </View>
      </View>

      {/* ⚪ Scroll Container */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        style={styles.scrollView}
      >
        <View style={styles.contentPusher} />

        {/* 📋 Timeline Notifications Feed */}
        <View style={styles.timelineFeed}>
          {timelineNotifications.map((section) => (
            <View key={section.group} style={styles.timelineGroup}>
              {/* Group Timeline Tag */}
              <ThemedText style={styles.groupHeaderTag} themeColor="primaryDark">
                {section.group}
              </ThemedText>

              {/* Group Feed Items */}
              <View style={styles.groupItemsWrapper}>
                {section.items.map((item) => (
                  <ThemedView key={item.id} type="backgroundElement" style={styles.notificationRow}>
                    <View style={[styles.iconCircleBadge, { backgroundColor: item.bg }]}>
                      <ThemedText style={styles.badgeEmoji}>{item.emoji}</ThemedText>
                    </View>

                    <View style={styles.textDetailsCol}>
                      <View style={styles.rowTitleHeader}>
                        <ThemedText style={styles.rowTitleText}>
                          {item.title}
                        </ThemedText>
                        <ThemedText style={styles.rowTimeText} themeColor="textSecondary">
                          {item.time}
                        </ThemedText>
                      </View>
                      
                      <ThemedText style={styles.rowBodyText} themeColor="textSecondary">
                        {item.body}
                      </ThemedText>

                      {/* Display custom subcategory tagging if available */}
                      {item.category && (
                        <ThemedView type="backgroundSelected" style={styles.categoryBadgeTag}>
                          <ThemedText style={styles.categoryBadgeText} themeColor="secondary">
                            {item.category}
                          </ThemedText>
                        </ThemedView>
                      )}
                    </View>
                  </ThemedView>
                ))}
              </View>
            </View>
          ))}
        </View>

        {/* Bottom padding offset */}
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
  bellPlaceholder: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bellPlaceholderIcon: {
    fontSize: 20,
  },
  contentPusher: {
    height: 125,
  },
  timelineFeed: {
    gap: Spacing.four,
  },
  timelineGroup: {
    gap: Spacing.two,
  },
  groupHeaderTag: {
    fontSize: 13,
    fontWeight: '800',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginLeft: Spacing.one,
  },
  groupItemsWrapper: {
    gap: Spacing.two,
  },
  notificationRow: {
    flexDirection: 'row',
    padding: Spacing.three,
    borderRadius: 18,
    shadowColor: '#1A3E36',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.03,
    shadowRadius: 4,
    elevation: 1,
  },
  iconCircleBadge: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'flex-start',
  },
  badgeEmoji: {
    fontSize: 20,
  },
  textDetailsCol: {
    flex: 1,
    marginLeft: Spacing.three,
  },
  rowTitleHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.half,
  },
  rowTitleText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1A3E36',
  },
  rowTimeText: {
    fontSize: 10,
    fontWeight: '600',
  },
  rowBodyText: {
    fontSize: 12,
    lineHeight: 18,
    fontWeight: '500',
  },
  categoryBadgeTag: {
    marginTop: Spacing.two,
    paddingVertical: Spacing.half,
    paddingHorizontal: Spacing.two,
    borderRadius: 8,
    alignSelf: 'flex-start',
  },
  categoryBadgeText: {
    fontSize: 10,
    fontWeight: '700',
  },
});
