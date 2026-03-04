import { Text } from '@/components/ui/text';
import { Stack } from 'expo-router';
import { View } from 'react-native';

const ViewComponent = View as any;
const ReusableText = Text as any;

export default function AboutScreen() {
  return (
    <ViewComponent className="flex-1 items-center justify-center gap-2 bg-background p-5">
      <Stack.Screen options={{ title: 'About' }} />
      <ReusableText variant="h3" className="text-xl">About</ReusableText>
      <ReusableText className="text-muted-foreground">Static route example at /about.</ReusableText>
    </ViewComponent>
  );
}
