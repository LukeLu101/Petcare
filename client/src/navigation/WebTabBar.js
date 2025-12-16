import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { useLocation } from 'react-router-dom';
import useAppNavigate from './useAppNavigate';

export default function WebTabBar() {
  const navigate = useAppNavigate(); // maps names or paths -> web/native
  const location = useLocation();
  const path = location.pathname || '/';

  const tabs = [
    { key: 'Home', label: 'Home', to: '/home' },
    { key: 'Pets', label: 'Pets', to: '/pets' },
  ];

  const handlePress = (to) => {
    console.log('[WebTabBar] navigate ->', to);
    // useAppNavigate accepts either a path or a screen name
    navigate(to);
  };

  return (
    <View style={styles.container} role="navigation" aria-label="Bottom tabs">
      {tabs.map((t) => {
        const active = path === t.to || path.startsWith(t.to + '/');
        return (
          <Pressable
            key={t.key}
            onPress={() => handlePress(t.to)}
            style={({ pressed }) => [
              styles.tab,
              active && styles.tabActive,
              pressed && styles.tabPressed,
            ]}
            accessibilityRole="button"
            aria-current={active ? 'page' : undefined}
          >
            <Text style={[styles.label, active && styles.labelActive]}>{t.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'fixed',
    bottom: 0,
    left: 0,
    right: 0,
    height: 64,
    backgroundColor: '#ffffff',
    borderTopWidth: 1,
    borderTopColor: '#eee',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingHorizontal: 8,
    zIndex: 9999,
  },
  tab: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
  },
  tabActive: {
    backgroundColor: '#eef6ff',
  },
  tabPressed: {
    opacity: 0.7,
  },
  label: {
    fontSize: 13,
    color: '#475569',
  },
  labelActive: {
    color: '#2563eb',
    fontWeight: '700',
  },
});