import React, { useEffect, useState } from 'react';
import {
  Platform,
  SafeAreaView,
  View,
  Text,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
  Alert,
  ScrollView,
} from 'react-native';
import { getItem, setItem, removeItem } from '../utils/storage';
import useAppNavigate from '../navigation/useAppNavigate';

const SETTINGS_KEY = 'settings';
const FONT_SIZES = {
  small: 14,
  medium: 16,
  large: 20,
};

export default function SettingsScreen() {
  const navigate = useAppNavigate();
  const [fontSizeKey, setFontSizeKey] = useState('medium');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let mounted = true;
    async function load() {
      try {
        const settings = await getItem(SETTINGS_KEY);
        if (!mounted) return;
        if (settings && settings.fontSize && FONT_SIZES[settings.fontSize]) {
          setFontSizeKey(settings.fontSize);
        }
      } catch (err) {
        console.warn('Failed to load settings', err);
      } finally {
        if (mounted) setLoading(false);
      }
    }
    load();
    return () => { mounted = false; };
  }, []);

  const showAlert = (title, message) => {
    if (Platform.OS === 'web') {
      window.alert((title ? `${title}\n\n` : '') + (message || ''));
    } else {
      Alert.alert(title || '', message || '');
    }
  };

  async function persist() {
    setSaving(true);
    try {
      await setItem(SETTINGS_KEY, { fontSize: fontSizeKey });
      showAlert('Saved', 'Your settings were saved.');
    } catch (err) {
      console.error('Failed to save settings', err);
      showAlert('Error', 'Could not save settings.');
    } finally {
      setSaving(false);
    }
  }

  async function resetSettings() {
    try {
      await removeItem(SETTINGS_KEY);
      setFontSizeKey('medium');
      showAlert('Reset', 'Settings have been reset to defaults.');
    } catch (err) {
      console.error('Failed to reset settings', err);
      showAlert('Error', 'Could not reset settings.');
    }
  }

  if (loading) {
    return (
      <SafeAreaView style={styles.safe}>
        <View style={styles.center}>
          <ActivityIndicator size="large" color="#2563eb" />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <View style={styles.card}>
          <Text style={styles.title}>Accessibility Settings</Text>
          <Text style={styles.subtitle}>Adjust the app font size to improve readability.</Text>

          <View style={styles.section}>
            <Text style={styles.label}>Font size</Text>
            <View style={styles.segment}>
              {Object.keys(FONT_SIZES).map((k) => {
                const active = fontSizeKey === k;
                return (
                  <TouchableOpacity
                    key={k}
                    onPress={() => setFontSizeKey(k)}
                    activeOpacity={0.8}
                    style={[styles.segmentItem, active && styles.segmentItemActive]}
                    accessibilityRole="button"
                    accessibilityState={{ selected: active }}
                  >
                    <Text style={[styles.segmentText, active && styles.segmentTextActive]}>
                      {k[0].toUpperCase() + k.slice(1)}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.label}>Preview</Text>
            <View style={styles.previewCard}>
              <Text style={{ fontSize: FONT_SIZES[fontSizeKey], color: '#0f172a', lineHeight: FONT_SIZES[fontSizeKey] + 6 }}>
                This is a preview of the app text using the selected font size. Adjust until it feels comfortable.
              </Text>
            </View>
          </View>

          <View style={styles.actions}>
            <TouchableOpacity
              onPress={persist}
              style={[styles.primaryButton, saving && styles.buttonDisabled]}
              disabled={saving}
              accessibilityRole="button"
            >
              {saving ? <ActivityIndicator color="#fff" /> : <Text style={styles.primaryText}>Save Settings</Text>}
            </TouchableOpacity>

            <TouchableOpacity
              onPress={resetSettings}
              style={styles.ghostButton}
              accessibilityRole="button"
            >
              <Text style={styles.ghostText}>Reset to defaults</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            onPress={() => {
              // go back to home; useAppNavigate handles web/native mapping
              if (Platform.OS === 'web') navigate('/home'); else navigate('Home');
            }}
            style={styles.backButton}
            accessibilityRole="button"
          >
            <Text style={styles.backText}>Back to Home</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.footer}>© {new Date().getFullYear()} PetCare</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#f6f8fb' },
  container: { padding: 20, alignItems: 'center' },

  card: {
    width: '100%',
    maxWidth: 720,
    backgroundColor: '#fff',
    borderRadius: 14,
    paddingVertical: 22,
    paddingHorizontal: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.04,
    shadowRadius: 12,
    elevation: 3,
  },

  title: { fontSize: 20, fontWeight: '700', color: '#0f172a', marginBottom: 6 },
  subtitle: { fontSize: 13, color: '#6b7280', marginBottom: 16 },

  section: { marginTop: 12 },
  label: { fontSize: 13, color: '#374151', marginBottom: 8 },

  segment: { flexDirection: 'row', backgroundColor: '#f8fafc', padding: 6, borderRadius: 10 },
  segmentItem: {
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 8,
    marginHorizontal: 4,
  },
  segmentItemActive: { backgroundColor: '#2563eb' },
  segmentText: { color: '#0f172a', fontWeight: '600' },
  segmentTextActive: { color: '#fff' },

  previewCard: {
    backgroundColor: '#f8fafc',
    borderRadius: 10,
    padding: 14,
    borderWidth: 1,
    borderColor: '#e6edf6',
  },

  actions: { marginTop: 18, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },

  primaryButton: {
    flex: 1,
    backgroundColor: '#2563eb',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
    marginRight: 12,
  },
  primaryText: { color: '#fff', fontWeight: '700' },
  buttonDisabled: { opacity: 0.7 },

  ghostButton: {
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#e6edf6',
    backgroundColor: '#fff',
  },
  ghostText: { color: '#2563eb', fontWeight: '700' },

  backButton: {
    marginTop: 16,
    alignSelf: 'stretch',
    backgroundColor: '#eef6ff',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  backText: { color: '#2563eb', fontWeight: '700' },

  footer: { marginTop: 18, color: '#94a3b8', fontSize: 12, textAlign: 'center' },

  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
});