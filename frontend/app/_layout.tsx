import '@/global.css';

import { NAV_THEME } from '@/lib/theme';
import { useThemeStore } from '@/stores/theme-store';
import { ThemeProvider } from '@react-navigation/native';
import * as NavigationBar from 'expo-navigation-bar';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useColorScheme } from 'nativewind';
import { useEffect } from 'react';
import { Platform } from 'react-native';

export default function RootLayout() {
  const { setColorScheme } = useColorScheme();
  const theme = useThemeStore((state) => state.theme);
  const navTheme = NAV_THEME[theme];

  useEffect(() => {
    setColorScheme(theme);
  }, [setColorScheme, theme]);

  useEffect(() => {
    if (Platform.OS !== 'android') {
      return;
    }

    void NavigationBar.setBackgroundColorAsync(navTheme.colors.card);
    void NavigationBar.setButtonStyleAsync(theme === 'dark' ? 'light' : 'dark');
  }, [navTheme.colors.card, theme]);

  return (
    <ThemeProvider value={navTheme}>
      <StatusBar
        style={theme === 'dark' ? 'light' : 'dark'}
        backgroundColor={navTheme.colors.card}
      />
      <Stack
        screenOptions={{
          contentStyle: { backgroundColor: navTheme.colors.background },
          headerStyle: { backgroundColor: navTheme.colors.card },
          headerTintColor: navTheme.colors.text,
          headerShadowVisible: false,
        }}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="modal" options={{ presentation: 'modal', title: 'Modal' }} />
      </Stack>
    </ThemeProvider>
  );
}
