import { Button } from '@/components/ui/button';
import { Text } from '@/components/ui/text';
import Link from 'expo-router/link';
import { View } from 'react-native';

const POSTS = ['101', '202', '303'];
const ViewComponent = View as any;
const ReusableText = Text as any;
const ReusableButton = Button as any;

export default function FeedIndexScreen() {
  return (
    <ViewComponent className="flex-1 justify-center gap-3 bg-background p-5">
      <ReusableText variant="h3">Feed</ReusableText>
      <ReusableText className="text-muted-foreground">Nested stack index route at /feed.</ReusableText>

      <ViewComponent className="mt-2 gap-2">
        {POSTS.map((postId) => (
          <Link key={postId} href={`/feed/${postId}`} asChild>
            <ReusableButton variant="outline">
              <ReusableText>Open post {postId}</ReusableText>
            </ReusableButton>
          </Link>
        ))}
      </ViewComponent>
    </ViewComponent>
  );
}
