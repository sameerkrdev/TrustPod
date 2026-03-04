import { Toggle, ToggleIcon } from '@/components/ui/toggle';
import { Text } from '@/components/ui/text';
import { useThemeStore } from '@/stores/theme-store';
import { Moon } from 'lucide-react-native';
import { View } from 'react-native';

const ViewComponent = View as any;
const ReusableText = Text as any;
const ReusableToggle = Toggle as any;

export default function SettingsScreen() {
  const isDark = useThemeStore((state) => state.theme === 'dark');
  const setTheme = useThemeStore((state) => state.setTheme);

  return (
    <ViewComponent className="flex-1 justify-center gap-4 bg-background p-5">
      <ReusableText variant="h3">Settings</ReusableText>
      <ReusableText className="text-muted-foreground">
        Choose how TrustPod looks across the app.
      </ReusableText>

      <ViewComponent className="flex-row items-center justify-between rounded-lg border border-border bg-card px-4 py-3">
        <ViewComponent className="gap-1">
          <ReusableText className="font-medium">Dark mode</ReusableText>
          <ReusableText className="text-sm text-muted-foreground">
            Turn on a darker color palette.
          </ReusableText>
        </ViewComponent>

        <ReusableToggle
          pressed={isDark}
          onPressedChange={(pressed: boolean) => setTheme(pressed ? 'dark' : 'light')}
          variant="outline"
          aria-label="Toggle dark mode">
          <ToggleIcon as={Moon} />
        </ReusableToggle>
      </ViewComponent>
    </ViewComponent>
  );
}
