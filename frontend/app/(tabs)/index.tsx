import { Button } from '@/components/ui/button';
import { Text } from '@/components/ui/text';
import Link from 'expo-router/link';
import { View } from 'react-native';

const ViewComponent = View as any;
const ReusableText = Text as any;
const ReusableButton = Button as any;

export default function HomeScreen() {
  return (
    <ViewComponent className="flex-1 justify-center gap-3 bg-background p-5">
      <ReusableText variant="h3">TrustPod Basic Expo Router App</ReusableText>
      <ReusableText className="text-muted-foreground">
        This home page lives at app/(tabs)/index.tsx.
      </ReusableText>

      <ViewComponent className="mt-2 gap-2">
        <Link href="/about" asChild>
          <ReusableButton variant="outline">
            <ReusableText>Go to About</ReusableText>
          </ReusableButton>
        </Link>
        <Link href="/feed" asChild>
          <ReusableButton variant="outline">
            <ReusableText>Open Feed tab</ReusableText>
          </ReusableButton>
        </Link>
        <Link href="/feed/42" withAnchor asChild>
          <ReusableButton variant="outline">
            <ReusableText>Open Feed Post 42 (withAnchor)</ReusableText>
          </ReusableButton>
        </Link>
        <Link href="/user/sameer" asChild>
          <ReusableButton variant="outline">
            <ReusableText>Open dynamic user route</ReusableText>
          </ReusableButton>
        </Link>
        <Link href="/modal" asChild>
          <ReusableButton variant="outline">
            <ReusableText>Open modal route</ReusableText>
          </ReusableButton>
        </Link>
      </ViewComponent>
    </ViewComponent>
  );
}
