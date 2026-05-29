import { NativeTabs } from 'expo-router/unstable-native-tabs';
import { useColorScheme } from 'react-native';

import { Colors } from '@/constants/theme';

export default function AppTabs() {
  const scheme = useColorScheme();
  const theme = scheme === 'dark' ? 'dark' : 'light';
  const colors = Colors[theme];
  const Tabs = NativeTabs as any;

  return (
    <Tabs
      backgroundColor={colors.background}
      indicatorColor={colors.backgroundElement}
      labelStyle={{ selected: { color: colors.text } }}>
      <Tabs.Trigger name="index">
        <Tabs.Trigger.Label>Home</Tabs.Trigger.Label>
        <Tabs.Trigger.Icon
          src={require('@/assets/images/tabIcons/home.png')}
          renderingMode="template"
        />
      </Tabs.Trigger>

      <Tabs.Trigger name="explore">
        <Tabs.Trigger.Label>Analysis</Tabs.Trigger.Label>
        <Tabs.Trigger.Icon
          src={require('@/assets/images/tabIcons/explore.png')}
          renderingMode="template"
        />
      </Tabs.Trigger>

      <Tabs.Trigger name="transactions">
        <Tabs.Trigger.Label>History</Tabs.Trigger.Label>
        <Tabs.Trigger.Icon
          src={require('@/assets/images/tabIcons/transactions.png')}
          renderingMode="template"
        />
      </Tabs.Trigger>

      <Tabs.Trigger name="categories">
        <Tabs.Trigger.Label>Budgets</Tabs.Trigger.Label>
        <Tabs.Trigger.Icon
          src={require('@/assets/images/tabIcons/categories.png')}
          renderingMode="template"
        />
      </Tabs.Trigger>

      <Tabs.Trigger name="profile">
        <Tabs.Trigger.Label>Profile</Tabs.Trigger.Label>
        <Tabs.Trigger.Icon
          src={require('@/assets/images/tabIcons/profile.png')}
          renderingMode="template"
        />
      </Tabs.Trigger>
    </Tabs>
  );
}
