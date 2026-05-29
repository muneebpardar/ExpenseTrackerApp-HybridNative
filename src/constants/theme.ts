// @ts-ignore
import '@/global.css';

import { Platform } from 'react-native';

export const Colors = {
  light: {
    primary: '#0ED3A3', // Teal/Mint green
    primaryDark: '#0B9C78',
    secondary: '#4A90E2', // Accent Blue
    danger: '#FF8C8C', // Accent Red
    text: '#1A3E36', // Charcoal Deep Teal
    textSecondary: '#708A83', // Muted Gray-Teal
    background: '#F5FBF9', // Soft pastel mint canvas
    backgroundHeader: '#0ED3A3', // Header block color
    backgroundElement: '#ffffff', // Card white blocks
    backgroundSelected: '#E2F7F2', // Soft capsule tab bar bg
    border: '#E2ECE9',
  },
  dark: {
    primary: '#0ED3A3',
    primaryDark: '#0B9C78',
    secondary: '#4A90E2',
    danger: '#FF8C8C',
    text: '#FFFFFF',
    textSecondary: '#A0B8B2',
    background: '#0D1412',
    backgroundHeader: '#121F1C',
    backgroundElement: '#1A2925',
    backgroundSelected: '#243A34',
    border: '#2A3F39',
  },
} as const;

export type ThemeColor = keyof typeof Colors.light & keyof typeof Colors.dark;

export const Fonts = Platform.select({
  ios: {
    sans: 'system-ui',
    serif: 'ui-serif',
    rounded: 'ui-rounded',
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: 'var(--font-display)',
    serif: 'var(--font-serif)',
    rounded: 'var(--font-rounded)',
    mono: 'var(--font-mono)',
  },
});

export const Spacing = {
  half: 2,
  one: 4,
  two: 8,
  three: 16,
  four: 24,
  five: 32,
  six: 64,
} as const;

export const BottomTabInset = Platform.select({ ios: 60, android: 80 }) ?? 0;
export const MaxContentWidth = 800;

