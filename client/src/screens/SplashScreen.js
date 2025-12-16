import React, { useEffect, useRef, useState } from 'react';
import {
  Platform,
  SafeAreaView,
  View,
  Text,
  ActivityIndicator,
  Image,
  StyleSheet,
  Animated,
  Easing,
  TouchableOpacity,
} from 'react-native';
import useAppNavigate from '../navigation/useAppNavigate';
import { getItem } from '../utils/storage';

export default function SplashScreen() {
  const navigate = useAppNavigate();
  const [logoSrc, setLogoSrc] = useState(null);

  // Animations
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.985)).current;

  useEffect(() => {
    // Try to resolve a logo in a safe way so missing asset won't crash the bundle
    if (Platform.OS === 'web') {
      // prefer public/ logo for web (no bundling required)
      setLogoSrc('/logo.png');
    } else {
      try {
        // eslint-disable-next-line global-require
        const img = require('../../assets/logo.png');
        setLogoSrc(img);
      } catch (err) {
        // fallback to null and render text title instead
        console.warn('Splash: logo not found, falling back to text title', err);
        setLogoSrc(null);
      }
    }
  }, []);

  useEffect(() => {
    // entry animation for the card
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 700,
        easing: Easing.out(Easing.quad),
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 850,
        easing: Easing.out(Easing.quad),
        useNativeDriver: true,
      }),
    ]).start();
  }, [fadeAnim, scaleAnim]);

  useEffect(() => {
    let mounted = true;
    async function init() {
      try {
        // small visible delay so the splash is perceptible
        await new Promise((r) => setTimeout(r, 900));

        // check token (getItem should work on web and native)
        const token = await getItem('token');

        if (!mounted) return;

        if (token) {
          // navigate via useAppNavigate (handles web/native)
          navigate('/home');
        } else {
          navigate('/login');
        }
      } catch (err) {
        console.error('Splash init error', err);
        // fallback to login on error
        if (Platform.OS === 'web') navigate('/login'); else navigate('Login');
      }
    }
    init();
    return () => { mounted = false; };
  }, [navigate]);

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <Animated.View style={[styles.card, { opacity: fadeAnim, transform: [{ scale: scaleAnim }] }]}>
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => {
              // small easter-press: navigate to home for faster dev testing
              // remove or adjust in production
              // navigate('/home');
            }}
            accessibilityRole="imagebutton"
            accessibilityLabel="App logo"
          >
            {logoSrc ? (
              <Image source={logoSrc} style={styles.logo} resizeMode="contain" />
            ) : (
              <View style={styles.logoFallback}>
                <Text style={styles.logoInitial}>P</Text>
              </View>
            )}
          </TouchableOpacity>

          <Text style={styles.appName}>PetCare</Text>
          <Text style={styles.slogan}>Find, care for, and celebrate your furry friends</Text>

          <View style={styles.loaderRow}>
            <ActivityIndicator size="small" color="#2563eb" />
            <Text style={styles.loadingText}>Preparing your experience…</Text>
          </View>

          <Text style={styles.version}>v1.0.0</Text>
        </Animated.View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>Made with ♥ — © {new Date().getFullYear()}</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#f5f7fb' },
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 20 },

  card: {
    width: '100%',
    maxWidth: 540,
    alignItems: 'center',
    paddingVertical: 28,
    paddingHorizontal: 26,
    borderRadius: 14,
    backgroundColor: '#fff',
    // shadow (iOS)
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.06,
    shadowRadius: 16,
    // elevation (Android)
    elevation: 4,
  },

  logo: {
    width: 160,
    height: 84,
    marginBottom: 12,
  },

  logoFallback: {
    width: 84,
    height: 84,
    borderRadius: 20,
    backgroundColor: '#eef2ff',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },

  logoInitial: {
    fontSize: 36,
    fontWeight: '800',
    color: '#2563eb',
  },

  appName: {
    fontSize: 22,
    fontWeight: '700',
    color: '#0f172a',
    marginBottom: 6,
  },

  slogan: {
    fontSize: 14,
    color: '#475569',
    textAlign: 'center',
    marginBottom: 14,
    paddingHorizontal: 8,
    fontStyle: 'italic',
  },

  loaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
  },

  loadingText: {
    marginLeft: 10,
    color: '#2563eb',
    fontSize: 14,
  },

  version: {
    marginTop: 12,
    fontSize: 12,
    color: '#9ca3af',
  },

  footer: {
    position: 'absolute',
    bottom: 18,
    alignItems: 'center',
  },

  footerText: {
    color: '#94a3b8',
    fontSize: 12,
  },
});