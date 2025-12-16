import React, { useState } from 'react';
import {
  Platform,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
  KeyboardAvoidingView,
  SafeAreaView,
  Alert,
} from 'react-native';
import useAppNavigate from '../navigation/useAppNavigate';
import { signup, login } from '../utils/api';

export default function SignupScreen() {
  const navigate = useAppNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [err, setErr] = useState('');
  const [loading, setLoading] = useState(false);

  const validate = () => {
    if (!username.trim()) return 'Please enter a username';
    if (username.trim().length < 3) return 'Username must be at least 3 characters';
    if (!password) return 'Please enter a password';
    if (password.length < 4) return 'Password must be at least 4 characters';
    return null;
  };

  const handleSignup = async () => {
    const validationError = validate();
    if (validationError) {
      setErr(validationError);
      return;
    }

    setErr('');
    setLoading(true);

    try {
      console.log('Attempting signup for', username);
      const res = await signup(username.trim(), password);
      console.log('signup() returned:', res);

      // If server already returned a token, signup() saved it and we can navigate
      if (res && res.token) {
        if (Platform.OS === 'web') navigate('/home'); else navigate('Home');
        return;
      }

      // Otherwise, attempt an automatic login to obtain a token
      try {
        const loginRes = await login(username.trim(), password);
        console.log('auto-login returned:', loginRes);
        if (loginRes && loginRes.token) {
          if (Platform.OS === 'web') navigate('/home'); else navigate('Home');
          return;
        }
        // login didn't return token — notify user
        setErr('Signup succeeded but automatic login failed. Please sign in.');
        Alert.alert('Signup succeeded', 'Please sign in with your new account.');
        if (Platform.OS === 'web') navigate('/login'); else navigate('Login');
      } catch (loginErr) {
        console.error('Auto-login failed after signup:', loginErr);
        setErr('Signup succeeded but automatic login failed. Please sign in.');
        Alert.alert('Signup succeeded', 'Please sign in with your new account.');
        if (Platform.OS === 'web') navigate('/login'); else navigate('Login');
      }
    } catch (e) {
      console.error('Signup request failed:', e);
      const serverMsg = (e && e.body && (e.body.message || e.body.error)) || e.message;
      setErr(serverMsg || 'Network or server error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.container}
      >
        <View style={styles.card}>
          <Text style={styles.title}>Create an account</Text>
          <Text style={styles.subtitle}>Join PetCare — manage and celebrate your pets</Text>

          <View style={styles.form}>
            <Text style={styles.label}>Username</Text>
            <TextInput
              value={username}
              onChangeText={setUsername}
              placeholder="Choose a username"
              placeholderTextColor="#9ca3af"
              autoCapitalize="none"
              autoCorrect={false}
              style={styles.input}
              returnKeyType="next"
            />

            <Text style={[styles.label, { marginTop: 12 }]}>Password</Text>
            <TextInput
              value={password}
              onChangeText={setPassword}
              placeholder="Create a password"
              placeholderTextColor="#9ca3af"
              secureTextEntry
              style={styles.input}
              returnKeyType="done"
              onSubmitEditing={handleSignup}
            />

            {!!err && <Text style={styles.error}>{err}</Text>}

            <TouchableOpacity
              onPress={handleSignup}
              style={[styles.primaryButton, loading && styles.buttonDisabled]}
              disabled={loading}
              accessibilityRole="button"
            >
              {loading ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <Text style={styles.primaryText}>Create account</Text>
              )}
            </TouchableOpacity>

            <View style={styles.row}>
              <Text style={styles.small}>Already have an account?</Text>
              <TouchableOpacity
                onPress={() => {
                  if (Platform.OS === 'web') navigate('/login');
                  else navigate('Login');
                }}
                accessibilityRole="button"
              >
                <Text style={styles.link}>Sign in</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        <Text style={styles.footer}>© {new Date().getFullYear()} PetCare — Built with ❤️</Text>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#f5f7fb' },
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 20 },
  card: {
    width: '100%',
    maxWidth: 480,
    backgroundColor: '#fff',
    borderRadius: 14,
    paddingVertical: 24,
    paddingHorizontal: 20,
    // shadow
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.06,
    shadowRadius: 14,
    elevation: 6,
    alignItems: 'stretch',
  },
  title: { fontSize: 20, fontWeight: '700', color: '#0f172a', textAlign: 'center' },
  subtitle: { fontSize: 13, color: '#6b7280', textAlign: 'center', marginTop: 6, marginBottom: 16 },

  form: { marginTop: 6 },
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

  error: { color: '#b91c1c', marginTop: 10, marginBottom: 6, fontSize: 13 },

  primaryButton: {
    marginTop: 14,
    backgroundColor: '#2563eb',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  primaryText: { color: '#fff', fontWeight: '700', fontSize: 16 },
  buttonDisabled: { opacity: 0.7 },

  row: {
    marginTop: 12,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  small: { color: '#6b7280', marginRight: 8 },
  link: { color: '#2563eb', fontSize: 13, fontWeight: '600' },

  footer: { marginTop: 18, color: '#94a3b8', fontSize: 12, textAlign: 'center' },
});