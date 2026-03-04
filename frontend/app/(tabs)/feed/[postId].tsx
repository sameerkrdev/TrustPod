import { Link, useLocalSearchParams } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

export default function FeedPostScreen() {
  const { postId } = useLocalSearchParams<{ postId: string }>();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Feed Post</Text>
      <Text style={styles.subtitle}>Dynamic route param: {postId}</Text>
      <Link href="/feed" style={styles.link}>
        Back to feed index
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
  },
  subtitle: {
    color: '#4B5563',
  },
  link: {
    color: '#2563EB',
    fontSize: 16,
  },
});
