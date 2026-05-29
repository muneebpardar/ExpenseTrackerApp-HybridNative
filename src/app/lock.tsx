import React, { useState } from 'react';
import {
  StyleSheet,
  View,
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

export default function SecurityPinScreen() {
  const insets = useSafeAreaInsets();
  const theme = useTheme();
  const router = useRouter();

  // State to hold the entered PIN (6 digits matching '3.2 - Security Pin.png')
  const [pin, setPin] = useState<string>('');
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [showBiometrics, setShowBiometrics] = useState<boolean>(false);

  // Hardcoded passcode for demo
  const CORRECT_PASSCODE = '123456';

  const handleKeyPress = (num: string) => {
    setErrorMessage('');
    if (pin.length < 6) {
      const nextPin = pin + num;
      setPin(nextPin);
      
      // Auto-unlock when reaching 6 digits
      if (nextPin === CORRECT_PASSCODE) {
        setTimeout(() => {
          router.replace('/');
        }, 300);
      } else if (nextPin.length === 6) {
        setTimeout(() => {
          setErrorMessage('Invalid security PIN code! Please try again.');
          setPin('');
        }, 500);
      }
    }
  };

  const handleDelete = () => {
    if (pin.length > 0) {
      setPin(pin.slice(0, -1));
    }
  };

  const handleBiometricPress = () => {
    setShowBiometrics(true);
    // Simulate successful fingerprint authorization after 1.5 seconds
    setTimeout(() => {
      setShowBiometrics(false);
      router.replace('/');
    }, 1500);
  };

  return (
    <View style={[styles.mainContainer, { backgroundColor: theme.background }]}>
      <StatusBar barStyle="light-content" backgroundColor={theme.primary} />

      {/* 🟢 Top Emerald notch panel */}
      <View style={[styles.headerBlock, { backgroundColor: theme.primary, paddingTop: insets.top + Spacing.six }]}>
        <View style={styles.headerTitleContainer}>
          <ThemedText style={styles.headerTitleText} themeColor="backgroundElement">
            Security PIN
          </ThemedText>
          <ThemedText style={styles.headerSubtitleText} themeColor="backgroundElement">
            Enter 6-digit PIN to access Bachat Vault
          </ThemedText>
        </View>
      </View>

      {/* ⚪ Unlock Pad Container */}
      <View style={styles.contentContainer}>
        {/* Passcode dots row */}
        <View style={styles.dotsWrapper}>
          {[0, 1, 2, 3, 4, 5].map((index) => {
            const isFilled = pin.length > index;
            return (
              <View 
                key={index} 
                style={[
                  styles.pinDotCircle,
                  { borderColor: theme.border },
                  isFilled 
                    ? { backgroundColor: theme.primary, borderColor: theme.primary } 
                    : { backgroundColor: theme.backgroundSelected }
                ]}
              >
                {isFilled && (
                  <ThemedText style={styles.dotDigitChar} themeColor="backgroundElement">
                    {pin[index]}
                  </ThemedText>
                )}
              </View>
            );
          })}
        </View>

        {/* Warning Error Message */}
        {errorMessage ? (
          <ThemedText style={styles.warningText} themeColor="danger">
            {errorMessage}
          </ThemedText>
        ) : (
          <ThemedText style={styles.demoTipText} themeColor="textSecondary">
            Tip: Type demo passcode "123456" to unlock
          </ThemedText>
        )}

        {/* 🔢 Custom Numeric Keypad Grid */}
        <View style={styles.keypadGrid}>
          {[['1', '2', '3'], ['4', '5', '6'], ['7', '8', '9']].map((row, rIdx) => (
            <View key={rIdx} style={styles.keypadRow}>
              {row.map((num) => (
                <Pressable
                  key={num}
                  onPress={() => handleKeyPress(num)}
                  style={({ pressed }) => [
                    styles.keypadButton,
                    { backgroundColor: theme.backgroundSelected },
                    pressed && styles.keyPressed
                  ]}
                >
                  <ThemedText style={styles.keyText}>{num}</ThemedText>
                </Pressable>
              ))}
            </View>
          ))}

          {/* Bottom row: Delete Cross, Zero, and Biometric Fingerprint option */}
          <View style={styles.keypadRow}>
            <Pressable
              onPress={handleBiometricPress}
              style={({ pressed }) => [
                styles.keypadButton,
                { backgroundColor: 'transparent' },
                pressed && styles.keyPressed
              ]}
            >
              <ThemedText style={styles.actionKeyText}>🖐️</ThemedText>
            </Pressable>

            <Pressable
              onPress={() => handleKeyPress('0')}
              style={({ pressed }) => [
                styles.keypadButton,
                { backgroundColor: theme.backgroundSelected },
                pressed && styles.keyPressed
              ]}
            >
              <ThemedText style={styles.keyText}>0</ThemedText>
            </Pressable>

            <Pressable
              onPress={handleDelete}
              style={({ pressed }) => [
                styles.keypadButton,
                { backgroundColor: 'transparent' },
                pressed && styles.keyPressed
              ]}
            >
              <ThemedText style={styles.actionKeyText}>✕</ThemedText>
            </Pressable>
          </View>
        </View>

        {/* 🖐️ Fingerprint Scanning overlay Modal */}
        {showBiometrics && (
          <ThemedView type="backgroundElement" style={styles.biometricModalOverlay}>
            <View style={[styles.fingerprintBadge, { backgroundColor: theme.backgroundSelected }]}>
              <ThemedText style={styles.fingerprintEmoji}>🖐️</ThemedText>
            </View>
            <ThemedText style={styles.scanningTitleText}>
              Verifying Fingerprint...
            </ThemedText>
            <ThemedText style={styles.scanningDescText} themeColor="textSecondary">
              Place your thumb on the screen scanner to authorize access instantly.
            </ThemedText>
          </ThemedView>
        )}

        <Pressable 
          onPress={() => router.replace('/login')}
          style={styles.forgotPinPress}
        >
          <ThemedText style={styles.forgotPinText} themeColor="secondary">
            Switch Accounts or Sign In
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
  headerBlock: {
    height: 190,
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
    paddingHorizontal: Spacing.four,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitleContainer: {
    alignItems: 'center',
    gap: Spacing.one,
  },
  headerTitleText: {
    fontSize: 24,
    fontWeight: '800',
  },
  headerSubtitleText: {
    fontSize: 12,
    opacity: 0.9,
    fontWeight: '500',
  },
  contentContainer: {
    flex: 1,
    paddingHorizontal: Spacing.five,
    justifyContent: 'center',
    alignItems: 'center',
  },
  dotsWrapper: {
    flexDirection: 'row',
    gap: Spacing.three,
    marginBottom: Spacing.four,
  },
  pinDotCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 1,
  },
  dotDigitChar: {
    fontSize: 15,
    fontWeight: '800',
  },
  warningText: {
    fontSize: 12,
    fontWeight: '700',
    marginBottom: Spacing.five,
    textAlign: 'center',
  },
  demoTipText: {
    fontSize: 11,
    fontWeight: '600',
    marginBottom: Spacing.five,
    textAlign: 'center',
  },
  keypadGrid: {
    gap: Spacing.three,
    width: '100%',
    maxWidth: 290,
    alignItems: 'center',
    marginBottom: Spacing.five,
  },
  keypadRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },
  keypadButton: {
    width: 68,
    height: 68,
    borderRadius: 34,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 3,
    elevation: 1,
  },
  keyPressed: {
    opacity: 0.65,
  },
  keyText: {
    fontSize: 22,
    fontWeight: '700',
    color: '#1A3E36',
  },
  actionKeyText: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  forgotPinPress: {
    marginTop: Spacing.two,
  },
  forgotPinText: {
    fontSize: 12,
    fontWeight: '700',
  },
  biometricModalOverlay: {
    position: 'absolute',
    left: Spacing.three,
    right: Spacing.three,
    backgroundColor: '#ffffff',
    borderRadius: 24,
    padding: Spacing.five,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.16,
    shadowRadius: 24,
    elevation: 8,
    bottom: 90,
  },
  fingerprintBadge: {
    width: 72,
    height: 72,
    borderRadius: 36,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.three,
  },
  fingerprintEmoji: {
    fontSize: 36,
  },
  scanningTitleText: {
    fontSize: 16,
    fontWeight: '800',
    color: '#1A3E36',
    marginBottom: Spacing.one,
  },
  scanningDescText: {
    fontSize: 11,
    textAlign: 'center',
    lineHeight: 16,
    fontWeight: '500',
  },
});
