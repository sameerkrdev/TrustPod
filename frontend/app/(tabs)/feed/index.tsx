import { Link } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

const POSTS = ['101', '202', '303'];

export default function FeedIndexScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Feed</Text>
      <Text style={styles.subtitle}>Nested stack index route at /feed.</Text>

      <View style={styles.links}>
        {POSTS.map((postId) => (
          <Link key={postId} href={`/feed/${postId}`} style={styles.link}>
            Open post {postId}
          </Link>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
    gap: 12,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
  },
  subtitle: {
    color: '#4B5563',
  },
  links: {
    gap: 8,
    marginTop: 8,
  },
  link: {
    color: '#2563EB',
    fontSize: 16,
  },
});
