import { Button } from '@/components/ui/button';
import { Text } from '@/components/ui/text';
import { useLocalSearchParams } from 'expo-router/build/hooks';
import Link from 'expo-router/link';
import { View } from 'react-native';

const ViewComponent = View as any;
const ReusableText = Text as any;
const ReusableButton = Button as any;

export default function FeedPostScreen() {
  const { postId } = useLocalSearchParams<{ postId: string }>();

  return (
    <ViewComponent className="flex-1 items-center justify-center gap-3 bg-background p-6">
      <ReusableText variant="h3">Feed Post</ReusableText>
      <ReusableText className="text-muted-foreground">Dynamic route param: {postId}</ReusableText>
      <Link href="/feed" asChild>
        <ReusableButton variant="outline">
          <ReusableText>Back to feed index</ReusableText>
        </ReusableButton>
      </Link>
    </ViewComponent>
  );
}
