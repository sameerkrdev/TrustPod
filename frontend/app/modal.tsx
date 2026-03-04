import { Button } from '@/components/ui/button';
import { Text } from '@/components/ui/text';
import Link from 'expo-router/link';
import { View } from 'react-native';

const ViewComponent = View as any;
const ReusableText = Text as any;
const ReusableButton = Button as any;

export default function ModalScreen() {
  return (
    <ViewComponent className="flex-1 items-center justify-center gap-3 bg-background p-6">
      <ReusableText variant="h3">Modal Screen</ReusableText>
      <ReusableText className="text-center text-muted-foreground">
        Presented by Stack screen option in root layout.
      </ReusableText>
      <Link href="/" asChild>
        <ReusableButton variant="outline">
          <ReusableText>Dismiss to home</ReusableText>
        </ReusableButton>
      </Link>
    </ViewComponent>
  );
}
