import React, { useEffect, useState } from 'react';
import {
  Platform,
  SafeAreaView,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  KeyboardAvoidingView,
  ScrollView,
  StyleSheet,
  Alert,
} from 'react-native';
import { useRoute } from '@react-navigation/native';
import useAppNavigate from '../navigation/useAppNavigate';
import { getPet, updatePet } from '../utils/api';

export default function PetEditScreen() {
  // Resolve id platform-aware:
  // - web: use react-router's useParams via require so native bundlers won't try to import it
  // - native: use react-navigation useRoute
  let id;
  if (Platform.OS === 'web') {
    try {
      // eslint-disable-next-line global-require
      const useParams = require('react-router-dom').useParams;
      const params = useParams();
      id = params?.id;
    } catch (e) {
      console.warn('[PetEdit] useParams failed', e);
      id = undefined;
    }
  } else {
    try {
      const rnRoute = useRoute();
      id = rnRoute?.params?.id;
    } catch (e) {
      console.warn('[PetEdit] useRoute unavailable', e);
      id = undefined;
    }
  }

  const navigate = useAppNavigate();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [name, setName] = useState('');
  const [type, setType] = useState('');
  const [breed, setBreed] = useState('');
  const [notes, setNotes] = useState('');

  useEffect(() => {
    let mounted = true;
    async function load() {
      setLoading(true);
      try {
        if (!id) {
          Alert.alert('Error', 'No pet id provided');
          return;
        }
        const pet = await getPet(id);
        if (!mounted) return;
        setName(pet?.name || '');
        setType(pet?.type || '');
        setBreed(pet?.breed || '');
        setNotes(pet?.notes || '');
      } catch (err) {
        console.error('Failed to load pet for edit:', err);
        Alert.alert('Error', err?.message || 'Failed to load pet');
      } finally {
        if (mounted) setLoading(false);
      }
    }
    load();
    return () => {
      mounted = false;
    };
  }, [id]);

  const validate = () => {
    if (!name.trim()) return 'Please enter a name for the pet';
    return null;
  };

  async function handleSave() {
    const validationError = validate();
    if (validationError) {
      Alert.alert('Validation', validationError);
      return;
    }

    setSaving(true);
    try {
      await updatePet(id, {
        name: name.trim(),
        type: type.trim(),
        breed: breed.trim(),
        notes: notes.trim(),
      });

      Alert.alert('Saved', 'Pet updated successfully');

      // navigate back to detail
      if (Platform.OS === 'web') navigate(`/pets/${id}`);
      else navigate('PetDetail', { id });
    } catch (err) {
      console.error('Update failed', err);
      Alert.alert('Error', err?.message || 'Could not save');
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#2563eb" />
      </View>
    );
  }

  if (!id) {
    return (
      <View style={styles.center}>
        <Text style={styles.notFound}>No pet selected for editing.</Text>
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
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.wrapper}>
        <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
          <View style={styles.card}>
            <Text style={styles.heading}>Edit Pet</Text>
            <Text style={styles.sub}>Update details for your pet. Changes will be saved to your account.</Text>

            <View style={styles.field}>
              <Text style={styles.label}>Name *</Text>
              <TextInput
                value={name}
                onChangeText={setName}
                placeholder="Pet name"
                placeholderTextColor="#9ca3af"
                style={styles.input}
                editable={!saving}
                returnKeyType="next"
              />
            </View>

            <View style={styles.field}>
              <Text style={styles.label}>Type</Text>
              <TextInput
                value={type}
                onChangeText={setType}
                placeholder="e.g. Dog, Cat"
                placeholderTextColor="#9ca3af"
                style={styles.input}
                editable={!saving}
              />
            </View>

            <View style={styles.field}>
              <Text style={styles.label}>Breed</Text>
              <TextInput
                value={breed}
                onChangeText={setBreed}
                placeholder="e.g. Labrador"
                placeholderTextColor="#9ca3af"
                style={styles.input}
                editable={!saving}
              />
            </View>

            <View style={styles.field}>
              <Text style={styles.label}>Notes</Text>
              <TextInput
                value={notes}
                onChangeText={setNotes}
                placeholder="Any notes (diet, meds, personality...)"
                placeholderTextColor="#9ca3af"
                style={[styles.input, styles.textArea]}
                editable={!saving}
                multiline
                numberOfLines={4}
                textAlignVertical="top"
              />
            </View>

            <View style={styles.actions}>
              <TouchableOpacity
                onPress={handleSave}
                disabled={saving}
                style={[styles.primaryButton, saving && styles.disabled]}
                accessibilityRole="button"
              >
                {saving ? <ActivityIndicator color="#fff" /> : <Text style={styles.primaryText}>Save</Text>}
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => {
                  if (saving) return;
                  if (Platform.OS === 'web') navigate(`/pets/${id}`); else navigate('PetDetail', { id });
                }}
                style={styles.ghostButton}
                accessibilityRole="button"
                disabled={saving}
              >
                <Text style={styles.ghostText}>Cancel</Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#f6f8fb' },
  wrapper: { flex: 1 },
  container: { padding: 20, alignItems: 'center' },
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
  heading: { fontSize: 20, fontWeight: '700', color: '#0f172a', marginBottom: 6, textAlign: 'left' },
  sub: { fontSize: 13, color: '#6b7280', marginBottom: 14 },

  field: { marginBottom: 12 },
  label: { fontSize: 12, color: '#374151', marginBottom: 6 },
  input: {
    backgroundColor: '#f8fafc',
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: '#e6edf6',
    color: '#0f172a',
  },
  textArea: { height: 110 },

  actions: { marginTop: 12, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  primaryButton: {
    flex: 1,
    backgroundColor: '#2563eb',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
    marginRight: 10,
  },
  primaryText: { color: '#fff', fontWeight: '700', fontSize: 16 },
  disabled: { opacity: 0.7 },

  ghostButton: {
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#e6edf6',
    backgroundColor: '#fff',
  },
  ghostText: { color: '#374151', fontWeight: '600' },

  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 20 },
  notFound: { fontSize: 16, color: '#475569', marginBottom: 12 },
});