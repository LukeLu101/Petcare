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
} from 'react-native';
import useAppNavigate from '../navigation/useAppNavigate';
import { login } from '../utils/api';

export default function LoginScreen() {
  const navigate = useAppNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [err, setErr] = useState('');
  const [loading, setLoading] = useState(false);

  const validate = () => {
    if (!username.trim()) return 'Please enter your username';
    if (!password) return 'Please enter your password';
    return null;
  };

  const handleLogin = async () => {
    const validationError = validate();
    if (validationError) {
      setErr(validationError);
      return;
    }

    setErr('');
    setLoading(true);
    try {
      console.log('Attempting login for', username);
      const res = await login(username.trim(), password);
      console.log('login() returned:', res);

      // If login saved token, navigate to home
      if (res && res.token) {
        if (Platform.OS === 'web') navigate('/home');
        else navigate('Home');
      } else {
        // server may return { message } or similar
        setErr(res?.message || res?.error || 'Login failed');
      }
    } catch (e) {
      console.error('Login request failed:', e);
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
          <Text style={styles.title}>Welcome back</Text>
          <Text style={styles.subtitle}>Sign in to continue to PetCare</Text>

          <View style={styles.form}>
            <Text style={styles.label}>Username</Text>
            <TextInput
              value={username}
              onChangeText={setUsername}
              placeholder="e.g. jane_doe"
              placeholderTextColor="#9ca3af"
              autoCapitalize="none"
              autoCorrect={false}
              style={styles.input}
              returnKeyType="next"
              onSubmitEditing={() => { /* focus next input if you wire refs */ }}
            />

            <Text style={[styles.label, { marginTop: 12 }]}>Password</Text>
            <View style={styles.passwordRow}>
              <TextInput
                value={password}
                onChangeText={setPassword}
                placeholder="Your password"
                placeholderTextColor="#9ca3af"
                secureTextEntry={!showPassword}
                style={[styles.input, { flex: 1 }]}
                returnKeyType="done"
                onSubmitEditing={handleLogin}
              />
              <TouchableOpacity
                onPress={() => setShowPassword((s) => !s)}
                style={styles.showBtn}
                accessibilityRole="button"
              >
                <Text style={styles.showText}>{showPassword ? 'Hide' : 'Show'}</Text>
              </TouchableOpacity>
            </View>

            {!!err && <Text style={styles.error}>{err}</Text>}

            <TouchableOpacity
              onPress={handleLogin}
              style={[styles.primaryButton, loading && styles.buttonDisabled]}
              disabled={loading}
              accessibilityRole="button"
            >
              {loading ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <Text style={styles.primaryText}>Sign in</Text>
              )}
            </TouchableOpacity>

            <View style={styles.row}>
              <TouchableOpacity
                onPress={() => {
                  if (Platform.OS === 'web') navigate('/signup');
                  else navigate('Signup');
                }}
                accessibilityRole="button"
              >
                <Text style={styles.link}>Create an account</Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => {
                  // Replace with your forgot password route if present
                  if (Platform.OS === 'web') navigate('/login'); else navigate('Login');
                }}
                accessibilityRole="button"
              >
                <Text style={styles.link}>Forgot password?</Text>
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
    paddingVertical: 28,
    paddingHorizontal: 22,
    // shadow
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.06,
    shadowRadius: 14,
    elevation: 6,
    alignItems: 'stretch',
  },
  title: { fontSize: 22, fontWeight: '700', color: '#0f172a', textAlign: 'center' },
  subtitle: { fontSize: 14, color: '#6b7280', textAlign: 'center', marginTop: 6, marginBottom: 18 },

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

  passwordRow: { flexDirection: 'row', alignItems: 'center' },
  showBtn: { marginLeft: 10, paddingHorizontal: 8, paddingVertical: 6 },
  showText: { color: '#2563eb', fontWeight: '600' },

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
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  link: { color: '#2563eb', fontSize: 13 },

  footer: { marginTop: 18, color: '#94a3b8', fontSize: 12, textAlign: 'center' },
});
