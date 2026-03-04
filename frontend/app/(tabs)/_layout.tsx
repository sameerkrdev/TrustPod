import { Tabs } from 'expo-router';
import { NAV_THEME } from '@/lib/theme';
import { useThemeStore } from '@/stores/theme-store';

export default function TabsLayout() {
  const theme = useThemeStore((state) => state.theme);
  const navTheme = NAV_THEME[theme];

  return (
    <Tabs
      screenOptions={{
        headerStyle: { backgroundColor: navTheme.colors.card },
        headerTintColor: navTheme.colors.text,
        headerShadowVisible: false,
        tabBarStyle: { backgroundColor: navTheme.colors.card, borderTopColor: navTheme.colors.border },
        tabBarActiveTintColor: navTheme.colors.primary,
        tabBarInactiveTintColor: navTheme.colors.text,
        sceneStyle: { backgroundColor: navTheme.colors.background },
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
        }}
      />
      <Tabs.Screen
        name="feed"
        options={{
          title: 'Feed',
          headerShown: false,
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          title: 'Settings',
        }}
      />
    </Tabs>
  );
}
