import { Text } from '@/components/ui/text';
import { View } from 'react-native';

const ViewComponent = View as any;
const ReusableText = Text as any;

export default function SettingsScreen() {
  return (
    <ViewComponent className="flex-1 items-center justify-center gap-2 p-5">
      <ReusableText variant="h3">Settings</ReusableText>
      <ReusableText className="text-muted-foreground">Simple tab route example at /settings.</ReusableText>
    </ViewComponent>
  );
}
