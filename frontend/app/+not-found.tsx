import { Button } from '@/components/ui/button';
import { Text } from '@/components/ui/text';
import { Stack } from 'expo-router';
import Link from 'expo-router/link';
import { View } from 'react-native';

const ViewComponent = View as any;
const ReusableText = Text as any;
const ReusableButton = Button as any;

export default function NotFoundScreen() {
  return (
    <>
      <Stack.Screen options={{ title: 'Oops!' }} />
      <ViewComponent className="flex-1 items-center justify-center gap-3 bg-background p-6">
        <ReusableText variant="h4">This screen does not exist.</ReusableText>
        <Link href="/" asChild>
          <ReusableButton variant="link">
            <ReusableText>Go to home screen</ReusableText>
          </ReusableButton>
        </Link>
      </ViewComponent>
    </>
  );
}
