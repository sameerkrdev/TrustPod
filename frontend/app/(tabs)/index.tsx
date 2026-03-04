import { Link } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>TrustPod Basic Expo Router App</Text>
      <Text style={styles.subtitle}>
        This home page lives at <Text style={styles.code}>app/(tabs)/index.tsx</Text>.
      </Text>

      <View style={styles.links}>
        <Link href="/about" style={styles.link}>
          Go to About
        </Link>
        <Link href="/feed" style={styles.link}>
          Open Feed tab
        </Link>
        <Link href="/feed/42" withAnchor style={styles.link}>
          Open Feed Post 42 (withAnchor)
        </Link>
        <Link href="/user/sameer" style={styles.link}>
          Open dynamic user route
        </Link>
        <Link href="/modal" style={styles.link}>
          Open modal route
        </Link>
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
    fontSize: 15,
    color: '#4B5563',
  },
  code: {
    fontFamily: 'monospace',
  },
  links: {
    gap: 8,
    marginTop: 10,
  },
  link: {
    fontSize: 16,
    color: '#2563EB',
  },
});
