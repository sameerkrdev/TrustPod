import { Button } from '@/components/ui/button';
import { Text } from '@/components/ui/text';
import { useLocalSearchParams } from 'expo-router/build/hooks';
import Link from 'expo-router/link';
import { View } from 'react-native';

const ViewComponent = View as any;
const ReusableText = Text as any;
const ReusableButton = Button as any;

export default function UserScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  return (
    <ViewComponent className="flex-1 items-center justify-center gap-3 bg-background p-6">
      <ReusableText variant="h3">User Profile</ReusableText>
      <ReusableText className="text-muted-foreground">Dynamic user id: {id}</ReusableText>
      <Link href="/" asChild>
        <ReusableButton variant="outline">
          <ReusableText>Back to home</ReusableText>
        </ReusableButton>
      </Link>
    </ViewComponent>
  );
}
