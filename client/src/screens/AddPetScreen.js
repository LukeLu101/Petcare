import React, { useState } from 'react';
import {
  Platform,
  SafeAreaView,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  KeyboardAvoidingView,
  StyleSheet,
  Alert,
  ScrollView,
} from 'react-native';
import useAppNavigate from '../navigation/useAppNavigate';
import { createPet } from '../utils/api';

export default function AddPetScreen() {
  const navigate = useAppNavigate();

  const [name, setName] = useState('');
  const [type, setType] = useState('');
  const [breed, setBreed] = useState('');
  const [notes, setNotes] = useState('');
  const [saving, setSaving] = useState(false);

  const showAlert = (title, message) => {
    if (Platform.OS === 'web') {
      // react-native-web Alert.alert may not always be visible in some setups; use window.alert for web
      window.alert((title ? `${title}\n\n` : '') + (message || ''));
    } else {
      Alert.alert(title || '', message || '');
    }
  };

  const validate = () => {
    if (!name.trim()) return 'Please enter a name for the pet';
    return null;
  };

  async function handleSave() {
    const validationError = validate();
    if (validationError) {
      showAlert('Validation', validationError);
      return;
    }

    setSaving(true);
    console.log('[AddPet] saving pet...', { name, type, breed, notes });
    try {
      // createPet should perform the POST and return the created pet object (or throw)
      const pet = await createPet({ name: name.trim(), type: type.trim(), breed: breed.trim(), notes: notes.trim() });

      console.log('[AddPet] createPet returned:', pet);
      showAlert('Saved', `${pet?.name || 'Pet'} saved successfully`);

      // navigate to pet list (useAppNavigate maps paths/names)
      if (Platform.OS === 'web') navigate('/pets');
      else navigate('PetList');
    } catch (err) {
      console.error('[AddPet] Create pet failed:', err);
      // Try to extract a useful message
      const message =
        (err && (err.message || (err.body && (err.body.message || err.body.error)))) ||
        'Could not save pet. See console/network tab for details.';
      showAlert('Error', message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.wrapper}
      >
        <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
          <View style={styles.card}>
            <Text style={styles.heading}>Add a Pet</Text>
            <Text style={styles.sub}>Create a profile for your pet so you can track details and notes.</Text>

            <View style={styles.field}>
              <Text style={styles.label}>Name *</Text>
              <TextInput
                value={name}
                onChangeText={setName}
                placeholder="e.g. Max"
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
                {saving ? <ActivityIndicator color="#fff" /> : <Text style={styles.primaryText}>Save Pet</Text>}
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => {
                  if (saving) return;
                  // Cancel -> back to list
                  if (Platform.OS === 'web') navigate('/pets');
                  else navigate('PetList');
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
    maxWidth: 640,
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
  textArea: { height: 100 },

  actions: { marginTop: 8, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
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
});