import React, { useEffect, useState } from 'react';
import {
  Platform,
  View,
  Text,
  ActivityIndicator,
  TouchableOpacity,
  Alert,
  StyleSheet,
  ScrollView,
  SafeAreaView,
} from 'react-native';
import { useRoute } from '@react-navigation/native'; // native route params
import useAppNavigate from '../navigation/useAppNavigate';
import { getPet, deletePet } from '../utils/api';

export default function PetDetailScreen() {
  // Resolve id platform-aware:
  // - web: use react-router's useParams via require so native bundles don't import the module
  // - native: use react-navigation's useRoute hook
  let id;
  if (Platform.OS === 'web') {
    try {
      // useParams is a hook — require it and call only on web so native bundlers won't fail
      // eslint-disable-next-line global-require
      const useParams = require('react-router-dom').useParams;
      const params = useParams();
      id = params?.id;
    } catch (e) {
      console.warn('[PetDetail] useParams failed', e);
      id = undefined;
    }
  } else {
    try {
      const rnRoute = useRoute();
      id = rnRoute?.params?.id;
    } catch (e) {
      console.warn('[PetDetail] useRoute unavailable', e);
      id = undefined;
    }
  }

  const [pet, setPet] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useAppNavigate();

  useEffect(() => {
    let mounted = true;

    async function load() {
      setLoading(true);
      try {
        if (!id) {
          console.warn('[PetDetail] no id provided');
          setPet(null);
          return;
        }
        const data = await getPet(id);
        if (!mounted) return;
        setPet(data || null);
      } catch (err) {
        console.error('Failed to load pet:', err);
        Alert.alert('Error', err?.message || 'Failed to load pet');
      } finally {
        if (mounted) setLoading(false);
      }
    }

    load();
    return () => { mounted = false; };
  }, [id]);

  async function confirmAndDelete() {
    const proceed = Platform.OS === 'web'
      ? window.confirm('Delete this pet? This action cannot be undone.')
      : await new Promise((resolve) => {
          Alert.alert(
            'Delete pet',
            'Are you sure you want to delete this pet? This action cannot be undone.',
            [
              { text: 'Cancel', style: 'cancel', onPress: () => resolve(false) },
              { text: 'Delete', style: 'destructive', onPress: () => resolve(true) },
            ],
            { cancelable: true }
          );
        });

    if (!proceed) return;

    try {
      await deletePet(id);
      if (Platform.OS === 'web') {
        // navigate to pets list path
        navigate('/pets');
      } else {
        navigate('PetList');
      }
    } catch (err) {
      console.error('Delete failed', err);
      Alert.alert('Error', err?.message || 'Could not delete pet');
    }
  }

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#2563eb" />
      </View>
    );
  }

  if (!pet) {
    return (
      <View style={styles.center}>
        <Text style={styles.notFound}>Pet not found</Text>
        <TouchableOpacity
          onPress={() => (Platform.OS === 'web' ? navigate('/pets') : navigate('PetList'))}
          style={styles.primaryButton}
        >
          <Text style={styles.primaryText}>Back to Pets</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.card}>
          <Text style={styles.name}>{pet.name}</Text>
          <View style={styles.row}>
            <Text style={styles.label}>Type</Text>
            <Text style={styles.value}>{pet.type || '—'}</Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>Breed</Text>
            <Text style={styles.value}>{pet.breed || '—'}</Text>
          </View>

          <View style={styles.section}>
            <Text style={styles.label}>Notes</Text>
            <Text style={styles.notes}>{pet.notes || 'No notes added.'}</Text>
          </View>

          <View style={styles.actions}>
            <TouchableOpacity
              onPress={() => {
                // use normalized edit path
                if (Platform.OS === 'web') navigate(`/pets/${id}/edit`);
                else navigate('PetEdit', { id });
              }}
              style={[styles.button, styles.editButton]}
              accessibilityRole="button"
            >
              <Text style={styles.buttonText}>Edit</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={confirmAndDelete}
              style={[styles.button, styles.deleteButton]}
              accessibilityRole="button"
            >
              <Text style={[styles.buttonText, styles.deleteText]}>Delete</Text>
            </TouchableOpacity>
          </View>
        </View>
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
    borderRadius: 12,
    padding: 20,
    // subtle shadow
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.04,
    shadowRadius: 12,
    elevation: 3,
  },
  name: { fontSize: 24, fontWeight: '800', color: '#0f172a', marginBottom: 8 },
  row: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 8 },
  label: { fontSize: 13, color: '#6b7280' },
  value: { fontSize: 13, color: '#0f172a', fontWeight: '600' },
  section: { marginTop: 12 },
  notes: { marginTop: 6, fontSize: 14, color: '#475569', lineHeight: 20 },

  actions: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 18 },
  button: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  editButton: {
    backgroundColor: '#2563eb',
    marginRight: 10,
  },
  deleteButton: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#fee2e2',
  },
  buttonText: { color: '#fff', fontWeight: '700' },
  deleteText: { color: '#d9534f' },

  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 20 },
  notFound: { fontSize: 16, color: '#475569', marginBottom: 12 },
  primaryButton: {
    backgroundColor: '#2563eb',
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 8,
  },
  primaryText: { color: '#fff', fontWeight: '700' },
});