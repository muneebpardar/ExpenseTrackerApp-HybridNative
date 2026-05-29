import { DarkTheme, DefaultTheme, ThemeProvider } from 'expo-router/react-navigation';
import { useColorScheme, View, StyleSheet, Pressable } from 'react-native';
import { Stack, useRouter, usePathname } from 'expo-router';
import { Image } from 'expo-image';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Colors } from '@/constants/theme';
import { AnimatedSplashOverlay } from '@/components/animated-icon';
import { ThemedText } from '@/components/themed-text';

export default function RootLayout() {
  const scheme = useColorScheme();
  const theme = scheme === 'dark' ? 'dark' : 'light';
  const colors = Colors[theme];
  const router = useRouter();
  const pathname = usePathname();
  const insets = useSafeAreaInsets();

  // Paths where we want the floating bottom navigation bar overlay to appear
  const tabPaths = ['/', '/explore', '/transactions', '/categories', '/profile'];
  const showTabBar = tabPaths.includes(pathname);

  // Tab definitions matching Figma Bottom Navigation Specs
  const tabs = [
    {
      name: 'Home',
      route: '/',
      icon: require('@/assets/images/tabIcons/home.png'),
    },
    {
      name: 'Analysis',
      route: '/explore',
      icon: require('@/assets/images/tabIcons/explore.png'),
    },
    {
      name: 'History',
      route: '/transactions',
      icon: require('@/assets/images/tabIcons/transactions.png'),
    },
    {
      name: 'Budgets',
      route: '/categories',
      icon: require('@/assets/images/tabIcons/categories.png'),
    },
    {
      name: 'Profile',
      route: '/profile',
      icon: require('@/assets/images/tabIcons/profile.png'),
    },
  ];

  return (
    <ThemeProvider value={scheme === 'dark' ? DarkTheme : DefaultTheme}>
      <AnimatedSplashOverlay />
      
      <View style={{ flex: 1, backgroundColor: colors.background }}>
        <Stack
          screenOptions={{
            headerShown: false,
            animation: 'fade',
          }}
        >
          <Stack.Screen name="index" />
          <Stack.Screen name="explore" />
          <Stack.Screen name="transactions" />
          <Stack.Screen name="categories" />
          <Stack.Screen name="profile" />
          <Stack.Screen name="login" />
          <Stack.Screen name="signup" />
          <Stack.Screen name="lock" />
          <Stack.Screen name="notifications" />
          <Stack.Screen name="edit-profile" />
          <Stack.Screen name="support" />
          <Stack.Screen name="onboarding" />
          <Stack.Screen name="forgot-password" />
          <Stack.Screen name="security" />
          <Stack.Screen name="settings" />
        </Stack>

        {showTabBar && (
          <View 
            style={[
              styles.tabBarContainer, 
              { 
                backgroundColor: colors.backgroundElement,
                borderTopColor: colors.border,
                paddingBottom: Math.max(insets.bottom, 12),
              }
            ]}
          >
            {tabs.map((tab) => {
              const isActive = pathname === tab.route;
              const activeColor = colors.primaryDark;
              const inactiveColor = colors.textSecondary;

              return (
                <Pressable
                  key={tab.name}
                  onPress={() => router.replace(tab.route as any)}
                  style={styles.tabItem}
                >
                  <Image
                    source={tab.icon}
                    style={{
                      width: 24,
                      height: 24,
                      tintColor: isActive ? activeColor : inactiveColor,
                    }}
                  />
                  <ThemedText
                    style={[
                      styles.tabLabel,
                      {
                        color: isActive ? activeColor : inactiveColor,
                        fontWeight: isActive ? '800' : '600',
                      }
                    ]}
                  >
                    {tab.name}
                  </ThemedText>
                </Pressable>
              );
            })}
          </View>
        )}
      </View>
    </ThemeProvider>
  );
}

const styles = StyleSheet.create({
  tabBarContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 75,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    borderTopWidth: 1,
    shadowColor: '#1A3E36',
    shadowOffset: { width: 0, height: -6 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 8,
    paddingTop: 8,
  },
  tabItem: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  tabLabel: {
    fontSize: 10,
    marginTop: 4,
  },
});
