import React from 'react';
import {
  Platform,
  SafeAreaView,
  ScrollView,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Linking,
} from 'react-native';
import useAppNavigate from '../navigation/useAppNavigate';

const REPO_URL = 'https://github.com/your-org/your-repo'; // adjust to your repo
const LICENSE_URL = 'https://opensource.org/licenses/MIT'; // adjust if needed

export default function AboutScreen() {
  const navigate = useAppNavigate();

  const openUrl = async (url) => {
    try {
      if (Platform.OS === 'web') {
        window.open(url, '_blank', 'noopener,noreferrer');
      } else {
        await Linking.openURL(url);
      }
    } catch (e) {
      console.warn('Failed to open URL', url, e);
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.card}>
          <Text style={styles.title}>About PetCare</Text>
          <Text style={styles.subtitle}>
            A simple app to manage pet profiles, notes and care tasks — built with React Native and a Node.js backend.
          </Text>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>What it does</Text>
            <Text style={styles.text}>
              • Create and edit pet profiles{'\n'}
              • View pet details and notes{'\n'}
              • Authentication and secure API access{'\n'}
              • Works on native (iOS/Android) and web
            </Text>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Open source</Text>
            <Text style={styles.text}>
              The project uses open-source libraries. View the source, issues and contribution guidelines on GitHub.
            </Text>

            <TouchableOpacity
              onPress={() => openUrl(REPO_URL)}
              style={styles.linkButton}
              accessibilityRole="link"
            >
              <Text style={styles.linkText}>View repository</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>License</Text>
            <Text style={styles.text}>This project is released under the MIT license.</Text>

            <TouchableOpacity
              onPress={() => openUrl(LICENSE_URL)}
              style={[styles.linkButton, { marginTop: 8 }]}
              accessibilityRole="link"
            >
              <Text style={styles.linkText}>View license</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Version</Text>
            <Text style={styles.text}>v1.0.0</Text>
          </View>

          <TouchableOpacity
            onPress={() => {
              if (Platform.OS === 'web') navigate('/home');
              else navigate('Home');
            }}
            style={styles.primaryButton}
            accessibilityRole="button"
          >
            <Text style={styles.primaryText}>Back to Home</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.footer}>© {new Date().getFullYear()} PetCare — Built with ♥</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#f6f8fb' },
  container: {
    padding: 20,
    alignItems: 'center',
  },
  card: {
    width: '100%',
    maxWidth: 720,
    backgroundColor: '#fff',
    borderRadius: 14,
    paddingVertical: 22,
    paddingHorizontal: 20,
    // subtle shadow
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.04,
    shadowRadius: 12,
    elevation: 3,
  },
  title: { fontSize: 22, fontWeight: '700', color: '#0f172a', marginBottom: 6 },
  subtitle: { fontSize: 14, color: '#6b7280', marginBottom: 14 },

  section: { marginTop: 12 },
  sectionTitle: { fontSize: 15, fontWeight: '700', color: '#0f172a', marginBottom: 6 },
  text: { fontSize: 13, color: '#475569', lineHeight: 20 },

  linkButton: {
    marginTop: 10,
    alignSelf: 'flex-start',
    backgroundColor: '#eef6ff',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
  },
  linkText: { color: '#2563eb', fontWeight: '700' },

  primaryButton: {
    marginTop: 18,
    alignSelf: 'stretch',
    backgroundColor: '#2563eb',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  primaryText: { color: '#fff', fontWeight: '700', fontSize: 16 },

  footer: { marginTop: 18, color: '#94a3b8', fontSize: 12, textAlign: 'center' },
});