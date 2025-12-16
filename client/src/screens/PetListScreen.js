import React, { useEffect, useState, useCallback } from 'react';
import {
  Platform,
  SafeAreaView,
  View,
  Text,
  FlatList,
  ActivityIndicator,
  TouchableOpacity,
  StyleSheet,
  RefreshControl,
  TextInput,
} from 'react-native';
import useAppNavigate from '../navigation/useAppNavigate';
import { getPets } from '../utils/api';

export default function PetListScreen() {
  const navigate = useAppNavigate();

  const [pets, setPets] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [q, setQ] = useState('');
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    setError('');
    setLoading(true);
    try {
      const data = await getPets();
      const list = Array.isArray(data) ? data : [];
      setPets(list);
      setFiltered(list);
    } catch (err) {
      console.error('Failed to load pets:', err);
      setError(err?.message || 'Failed to load pets');
      setPets([]);
      setFiltered([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    try {
      await load();
    } finally {
      setRefreshing(false);
    }
  }, [load]);

  // simple client-side search
  useEffect(() => {
    const term = q.trim().toLowerCase();
    if (!term) {
      setFiltered(pets);
      return;
    }
    setFiltered(
      pets.filter(
        (p) =>
          (p.name || '').toLowerCase().includes(term) ||
          (p.breed || '').toLowerCase().includes(term) ||
          (p.type || '').toLowerCase().includes(term)
      )
    );
  }, [q, pets]);

  const handlePress = (id) => {
    if (Platform.OS === 'web') navigate(`/pets/${id}`);
    else navigate('PetDetail', { id });
  };

  const handleAdd = () => {
    if (Platform.OS === 'web') navigate('/pets/add');
    else navigate('PetCreate');
  };

  const renderItem = ({ item }) => (
    <TouchableOpacity style={styles.card} onPress={() => handlePress(item.id)} activeOpacity={0.8}>
      <View style={styles.row}>
        <View style={styles.meta}>
          <Text style={styles.name}>{item.name || 'Unnamed'}</Text>
          <Text style={styles.sub}>{(item.breed || '—') + (item.type ? ` • ${item.type}` : '')}</Text>
        </View>
        <Text style={styles.chev}>›</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <Text style={styles.header}>My Pets</Text>

        <View style={styles.searchRow}>
          <TextInput
            value={q}
            onChangeText={setQ}
            placeholder="Search by name, breed or type"
            placeholderTextColor="#94a3b8"
            style={styles.search}
            returnKeyType="search"
            clearButtonMode="while-editing"
          />
          <TouchableOpacity onPress={handleAdd} style={styles.addBtn} accessibilityRole="button">
            <Text style={styles.addText}>+ Add</Text>
          </TouchableOpacity>
        </View>

        {loading ? (
          <View style={styles.center}>
            <ActivityIndicator size="large" color="#2563eb" />
          </View>
        ) : error ? (
          <View style={styles.center}>
            <Text style={styles.error}>{error}</Text>
            <TouchableOpacity onPress={load} style={styles.retryBtn}>
              <Text style={styles.retryText}>Retry</Text>
            </TouchableOpacity>
          </View>
        ) : filtered.length === 0 ? (
          <View style={styles.empty}>
            <Text style={styles.emptyTitle}>No pets yet</Text>
            <Text style={styles.emptyText}>Add your first pet to get started.</Text>
            <TouchableOpacity onPress={handleAdd} style={styles.primaryButton}>
              <Text style={styles.primaryText}>Add a pet</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <FlatList
            data={filtered}
            keyExtractor={(it) => `${it.id}`}
            renderItem={renderItem}
            contentContainerStyle={styles.list}
            refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
          />
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#f6f8fb' },
  container: { flex: 1, padding: 16 },

  header: { fontSize: 22, fontWeight: '800', color: '#0f172a', marginBottom: 12 },

  searchRow: { flexDirection: 'row', marginBottom: 12, alignItems: 'center' },
  search: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: '#e6edf6',
    marginRight: 8,
    color: '#0f172a',
  },
  addBtn: {
    backgroundColor: '#2563eb',
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 10,
  },
  addText: { color: '#fff', fontWeight: '700' },

  list: { paddingBottom: 32 },

  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 12,
    marginBottom: 10,
    // subtle shadow
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.04,
    shadowRadius: 10,
    elevation: 2,
  },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  meta: { flex: 1, marginRight: 8 },
  name: { fontSize: 16, fontWeight: '700', color: '#0f172a' },
  sub: { marginTop: 4, color: '#6b7280', fontSize: 13 },
  chev: { color: '#94a3b8', fontSize: 20 },

  center: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingTop: 40 },
  error: { color: '#b91c1c', marginBottom: 12 },

  retryBtn: {
    backgroundColor: '#eef6ff',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
  },
  retryText: { color: '#2563eb', fontWeight: '700' },

  empty: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingTop: 40 },
  emptyTitle: { fontSize: 18, fontWeight: '700', marginBottom: 6 },
  emptyText: { color: '#6b7280', marginBottom: 12 },
  primaryButton: {
    backgroundColor: '#2563eb',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 10,
  },
  primaryText: { color: '#fff', fontWeight: '700' },
});