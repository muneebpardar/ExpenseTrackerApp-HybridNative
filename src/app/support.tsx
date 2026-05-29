import React, { useState, useRef } from 'react';
import {
  StyleSheet,
  View,
  ScrollView,
  Pressable,
  Platform,
  StatusBar,
  TextInput,
  KeyboardAvoidingView,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export default function SupportScreen() {
  const insets = useSafeAreaInsets();
  const theme = useTheme();
  const router = useRouter();

  // Active sub-tab (Support Assistant vs Help Center FAQs)
  const [activeTab, setActiveTab] = useState<'Chat' | 'FAQ'>('Chat');
  // Message input state
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  // Initial Chat log
  const [messages, setMessages] = useState([
    {
      id: 'm1',
      sender: 'assistant',
      text: 'Hello! I am your Bachat Vault Support Assistant. How can I help you optimize your wealth tracking today?',
      time: '10:00 AM',
    },
    {
      id: 'm2',
      sender: 'user',
      text: 'How do I add a recurring goal balance?',
      time: '10:01 AM',
    },
    {
      id: 'm3',
      sender: 'assistant',
      text: 'You can tap on the "Budgets" tab below, or use the quick action menu on the Home dashboard to configure savings goals! PKR values will auto-adjust as you allocate transactions.',
      time: '10:02 AM',
    },
  ]);

  const scrollViewRef = useRef<ScrollView>(null);

  // FAQ List matching Figma '9.5.4.1 - A - Help Center.png'
  const faqList = [
    {
      q: 'How do I create a custom budget limit?',
      a: 'Go to the Budgets tab, click the "+" button in the top right, specify your category name and PKR threshold, then select an emoji badge.',
    },
    {
      q: 'Is my financial data stored securely?',
      a: 'Yes, Bachat Vault uses a local encrypted vault container and biometric security keys to lock your account access on-device.',
    },
    {
      q: 'Can I export transaction logs to CSV?',
      a: 'This feature is coming soon! You will be able to export timeline statements directly to your email in PDF or Excel sheets.',
    },
    {
      q: 'How is the visual daily double chart calculated?',
      a: 'The chart on the Analysis tab balances your total recorded income entries against custom categorized spending caps dynamically.',
    },
  ];

  // Send message handler with simulated typing auto-response
  const handleSendMessage = () => {
    if (!inputText.trim()) return;

    const userMsg = {
      id: `msg_${Date.now()}`,
      sender: 'user',
      text: inputText,
      time: 'Now',
    };

    setMessages((prev) => [...prev, userMsg]);
    const query = inputText.toLowerCase();
    setInputText('');

    // Trigger Typing reply
    setIsTyping(true);
    setTimeout(() => {
      let botReplyText = "I've received your query! Let me connect you with a Bachat support agent, or check the 'Help Center' FAQ tab in the top toggle for immediate answers.";
      
      if (query.includes('expense') || query.includes('spend')) {
        botReplyText = "To log a new expense, tap the '+' button inside the 'History' tab drawer, type the amount, select an expense category (like Food or Fuel), and confirm it.";
      } else if (query.includes('dark') || query.includes('theme') || query.includes('color')) {
        botReplyText = "You can toggle Dark Mode by clicking 'Edit Profile' on your Profile tab, scrolling to the bottom, and flipping the 'Turn Dark Theme' switch.";
      } else if (query.includes('pkr') || query.includes('currency') || query.includes('rupee')) {
        botReplyText = "All balances in Bachat Vault are locked in Pakistan Rupees (PKR) by default to keep your local analytics completely simple and consistent.";
      }

      const botMsg = {
        id: `msg_${Date.now() + 1}`,
        sender: 'assistant',
        text: botReplyText,
        time: 'Now',
      };

      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);

      // Auto scroll to bottom
      setTimeout(() => {
        scrollViewRef.current?.scrollToEnd({ animated: true });
      }, 50);
    }, 1500);
  };

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={[styles.mainContainer, { backgroundColor: theme.background }]}
    >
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
          <View style={styles.titleInfoCol}>
            <ThemedText style={styles.screenTitleText} themeColor="backgroundElement">
              Support Center
            </ThemedText>
            <View style={styles.onlineBadgeRow}>
              <View style={styles.badgeIndicatorDot} />
              <ThemedText style={styles.onlineText} themeColor="backgroundElement">Active Support</ThemedText>
            </View>
          </View>
          <View style={styles.bellPlaceholder} />
        </View>
      </View>

      {/* Toggle Segment Tabs (Assistant Chat vs FAQs List) */}
      <View style={styles.tabTogglesWrapper}>
        <ThemedView type="backgroundElement" style={styles.tabsContainer}>
          <Pressable
            onPress={() => setActiveTab('Chat')}
            style={[
              styles.tabPill,
              activeTab === 'Chat' 
                ? { backgroundColor: theme.primary } 
                : { backgroundColor: 'transparent' }
            ]}
          >
            <ThemedText 
              style={styles.tabText}
              themeColor={activeTab === 'Chat' ? 'backgroundElement' : 'text'}
            >
              💬 Support Assistant
            </ThemedText>
          </Pressable>

          <Pressable
            onPress={() => setActiveTab('FAQ')}
            style={[
              styles.tabPill,
              activeTab === 'FAQ' 
                ? { backgroundColor: theme.primary } 
                : { backgroundColor: 'transparent' }
            ]}
          >
            <ThemedText 
              style={styles.tabText}
              themeColor={activeTab === 'FAQ' ? 'backgroundElement' : 'text'}
            >
              ℹ️ Help Center FAQs
            </ThemedText>
          </Pressable>
        </ThemedView>
      </View>

      {/* ⚪ Conversational Messaging Area */}
      {activeTab === 'Chat' ? (
        <View style={styles.chatAreaContainer}>
          <ScrollView
            ref={scrollViewRef}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.chatScrollContent}
            onContentSizeChange={() => scrollViewRef.current?.scrollToEnd({ animated: true })}
          >
            {messages.map((item) => {
              const isAssistant = item.sender === 'assistant';
              return (
                <View 
                  key={item.id} 
                  style={[
                    styles.messageRow,
                    isAssistant ? styles.assistantRow : styles.userRow
                  ]}
                >
                  <ThemedView 
                    type={isAssistant ? 'backgroundSelected' : 'primary'} 
                    style={[
                      styles.bubbleCard,
                      isAssistant 
                        ? styles.assistantBubble 
                        : [styles.userBubble, { backgroundColor: theme.primary }]
                    ]}
                  >
                    <ThemedText 
                      style={styles.bubbleText}
                      themeColor={isAssistant ? 'text' : 'backgroundElement'}
                    >
                      {item.text}
                    </ThemedText>
                    <ThemedText 
                      style={styles.bubbleTime}
                      themeColor={isAssistant ? 'textSecondary' : 'backgroundSelected'}
                    >
                      {item.time}
                    </ThemedText>
                  </ThemedView>
                </View>
              );
            })}

            {/* Typing Indicator bubble */}
            {isTyping && (
              <View style={[styles.messageRow, styles.assistantRow]}>
                <ThemedView type="backgroundSelected" style={[styles.bubbleCard, styles.assistantBubble]}>
                  <ThemedText style={styles.typingIndicatorText} themeColor="textSecondary">
                    Typing assistance message... ⚡
                  </ThemedText>
                </ThemedView>
              </View>
            )}
          </ScrollView>

          {/* ⌨️ Bottom Message Input Capsule Bar */}
          <ThemedView type="backgroundElement" style={[styles.bottomInputBar, { paddingBottom: Math.max(insets.bottom, Spacing.three) }]}>
            <View style={styles.inputCapsuleContainer}>
              <Pressable style={styles.attachmentButtonCircle}>
                <ThemedText style={styles.attachmentIcon}>📷</ThemedText>
              </Pressable>

              <TextInput
                placeholder="Write Here..."
                value={inputText}
                onChangeText={setInputText}
                onSubmitEditing={handleSendMessage}
                placeholderTextColor={theme.textSecondary}
                style={[
                  styles.chatTextInput, 
                  { 
                    backgroundColor: theme.background, 
                    color: theme.text,
                    borderColor: theme.border
                  }
                ]}
              />

              <Pressable style={styles.voiceButtonCircle}>
                <ThemedText style={styles.micIcon}>🎙️</ThemedText>
              </Pressable>

              <Pressable 
                onPress={handleSendMessage}
                style={[styles.sendButtonCircle, { backgroundColor: theme.primary }]}
              >
                <ThemedText style={styles.sendIcon}>➔</ThemedText>
              </Pressable>
            </View>
          </ThemedView>
        </View>
      ) : (
        /* 📋 Help Center FAQs View */
        <ScrollView 
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.faqScrollContent}
        >
          <View style={styles.faqListWrapper}>
            <ThemedText style={styles.faqHeaderHeading} themeColor="primaryDark">
              Frequently Asked Questions
            </ThemedText>
            {faqList.map((faq, idx) => (
              <ThemedView key={idx} type="backgroundElement" style={styles.faqCard}>
                <ThemedText style={styles.faqQuestionText}>
                  ❓ {faq.q}
                </ThemedText>
                <ThemedText style={styles.faqAnswerText} themeColor="textSecondary">
                  {faq.a}
                </ThemedText>
              </ThemedView>
            ))}
          </View>
        </ScrollView>
      )}
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
  },
  headerBlock: {
    height: 140,
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
    paddingHorizontal: Spacing.four,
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
  titleInfoCol: {
    alignItems: 'center',
  },
  screenTitleText: {
    fontSize: 18,
    fontWeight: '800',
  },
  onlineBadgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.one,
    marginTop: Spacing.half,
  },
  badgeIndicatorDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#39D353',
  },
  onlineText: {
    fontSize: 10,
    fontWeight: '600',
    opacity: 0.9,
  },
  bellPlaceholder: {
    width: 44,
  },
  tabTogglesWrapper: {
    paddingHorizontal: Spacing.four,
    marginTop: -25,
    marginBottom: Spacing.two,
  },
  tabsContainer: {
    flexDirection: 'row',
    borderRadius: 16,
    padding: Spacing.one,
    shadowColor: '#1A3E36',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  tabPill: {
    flex: 1,
    height: 38,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabText: {
    fontSize: 12,
    fontWeight: '700',
  },
  chatAreaContainer: {
    flex: 1,
  },
  chatScrollContent: {
    padding: Spacing.four,
    paddingBottom: Spacing.six,
    gap: Spacing.three,
  },
  messageRow: {
    flexDirection: 'row',
    width: '100%',
  },
  assistantRow: {
    justifyContent: 'flex-start',
  },
  userRow: {
    justifyContent: 'flex-end',
  },
  bubbleCard: {
    maxWidth: '82%',
    padding: Spacing.three,
    borderRadius: 18,
    shadowColor: '#1A3E36',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.02,
    shadowRadius: 4,
    elevation: 1,
  },
  assistantBubble: {
    borderBottomLeftRadius: 4,
  },
  userBubble: {
    borderBottomRightRadius: 4,
  },
  bubbleText: {
    fontSize: 13,
    lineHeight: 18,
    fontWeight: '500',
  },
  bubbleTime: {
    fontSize: 9,
    alignSelf: 'flex-end',
    marginTop: Spacing.half,
    fontWeight: '600',
  },
  typingIndicatorText: {
    fontSize: 11,
    fontWeight: '600',
    fontStyle: 'italic',
  },
  bottomInputBar: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: Spacing.three,
    paddingTop: Spacing.three,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.03,
    shadowRadius: 8,
    elevation: 4,
  },
  inputCapsuleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
  },
  attachmentButtonCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
  },
  attachmentIcon: {
    fontSize: 16,
  },
  chatTextInput: {
    flex: 1,
    height: 38,
    borderRadius: 19,
    paddingHorizontal: Spacing.three,
    fontSize: 13,
    fontWeight: '600',
    borderWidth: 1,
  },
  voiceButtonCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
  },
  micIcon: {
    fontSize: 16,
  },
  sendButtonCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  sendIcon: {
    fontSize: 14,
    color: '#ffffff',
    fontWeight: 'bold',
  },
  faqScrollContent: {
    padding: Spacing.four,
    paddingBottom: Spacing.six,
  },
  faqListWrapper: {
    gap: Spacing.three,
  },
  faqHeaderHeading: {
    fontSize: 14,
    fontWeight: '800',
    marginLeft: Spacing.one,
  },
  faqCard: {
    borderRadius: 18,
    padding: Spacing.four,
    shadowColor: '#1A3E36',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.03,
    shadowRadius: 6,
    elevation: 1,
  },
  faqQuestionText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1A3E36',
    marginBottom: Spacing.one,
  },
  faqAnswerText: {
    fontSize: 12,
    lineHeight: 18,
    fontWeight: '500',
  },
});
