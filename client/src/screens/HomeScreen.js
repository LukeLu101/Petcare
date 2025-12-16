import React from "react";
import {
  Platform,
  SafeAreaView,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";
import useAppNavigate from '../navigation/useAppNavigate';
import { removeItem, getItem } from "../utils/storage";
import { logout as apiLogout } from "../utils/api"; // optional: clear token via api wrapper too

export default function HomeScreen() {
  const navigate = useAppNavigate();

  async function handleLogout() {
    console.debug('[HomeScreen] logout pressed');

    // Web: use native confirm so the user sees immediate feedback and we can act immediately.
    if (Platform.OS === 'web') {
      const ok = window.confirm('Are you sure you want to log out?');
      if (!ok) {
        console.debug('[HomeScreen] logout canceled (web)');
        return;
      }

      try {
        // Debug: log current token before removing
        try {
          const current = await getItem("token");
          console.debug("[Logout] token before remove:", current);
        } catch (e) {
          console.debug("[Logout] could not read token before remove", e);
        }

        // Clear token from storage
        await removeItem("token");

        // Also clear api-level token if you have an api.logout helper
        try {
          if (typeof apiLogout === "function") await apiLogout();
        } catch (e) {
          console.debug("[Logout] api.logout failed", e);
        }

        // Debug: verify token removed
        try {
          const after = await getItem("token");
          console.debug("[Logout] token after remove:", after);
        } catch (e) {
          console.debug("[Logout] could not read token after remove", e);
        }
      } catch (e) {
        console.warn("Failed to remove token", e);
      } finally {
        // Replace location so SPA state resets to login
        window.location.replace('/login');
      }

      return;
    }

    // Native behavior: show Alert with confirm buttons
    Alert.alert(
      "Log out",
      "Are you sure you want to log out?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Log out",
          style: "destructive",
          onPress: async () => {
            try {
              // Debug: log current token before removing
              try {
                const current = await getItem("token");
                console.debug("[Logout] token before remove:", current);
              } catch (e) {
                console.debug("[Logout] could not read token before remove", e);
              }

              // Clear token from storage
              await removeItem("token");

              // Also clear api-level token if you have an api.logout helper
              try {
                if (typeof apiLogout === "function") await apiLogout();
              } catch (e) {
                console.debug("[Logout] api.logout failed", e);
              }

              // Debug: verify token removed
              try {
                const after = await getItem("token");
                console.debug("[Logout] token after remove:", after);
              } catch (e) {
                console.debug("[Logout] could not read token after remove", e);
              }
            } catch (e) {
              console.warn("Failed to remove token", e);
            } finally {
              // useAppNavigate handles web/native mapping
              navigate('Login');
            }
          },
        },
      ],
      { cancelable: true }
    );
  }

  const ActionButton = ({ title, subtitle, onPress, variant = "default" }) => (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.8}
      style={[
        styles.action,
        variant === "primary" && styles.actionPrimary,
        variant === "danger" && styles.actionDanger,
      ]}
      accessibilityRole="button"
    >
      <Text style={[styles.actionTitle, variant === "primary" && styles.actionTitlePrimary]}>
        {title}
      </Text>
      {subtitle ? <Text style={styles.actionSubtitle}>{subtitle}</Text> : null}
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <Text style={styles.greeting}>Welcome to</Text>
        <Text style={styles.appName}>PetCare</Text>
        <Text style={styles.tagline}>Find, care for and celebrate your furry friends</Text>

        <View style={styles.grid}>
          <ActionButton
            title="My Pets"
            subtitle="View and manage your pets"
            onPress={() => navigate('/pets')}
            variant="primary"
          />
          <ActionButton
            title="Add Pet"
            subtitle="Create a new pet profile"
            onPress={() => navigate('/pets/add')}
          />
          <ActionButton
            title="About"
            subtitle="Learn about the app"
            onPress={() => navigate('/about')}
          />
          <ActionButton
            title="Settings"
            subtitle="App preferences"
            onPress={() => navigate('/settings')}
          />
        </View>

        <View style={styles.bottomRow}>
          <TouchableOpacity
            onPress={handleLogout}
            activeOpacity={0.8}
            style={styles.logoutButton}
            accessibilityRole="button"
          >
            <Text style={styles.logoutText}>Log out</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#f6f8fb' },
  container: {
    flex: 1,
    padding: 20,
    alignItems: 'stretch',
  },

  greeting: {
    fontSize: 14,
    color: '#6b7280',
    marginTop: 6,
  },

  appName: {
    fontSize: 28,
    fontWeight: '800',
    color: '#0f172a',
    marginTop: 4,
  },

  tagline: {
    color: '#475569',
    marginTop: 6,
    marginBottom: 18,
    fontSize: 14,
  },

  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 12,
  },

  action: {
    width: '48%',
    backgroundColor: '#ffffff',
    borderRadius: 12,
    paddingVertical: 18,
    paddingHorizontal: 14,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.04,
    shadowRadius: 10,
    elevation: 3,
  },

  actionPrimary: {
    backgroundColor: '#2563eb',
  },

  actionDanger: {
    backgroundColor: '#fff5f5',
    borderColor: '#fee2e2',
    borderWidth: 1,
  },

  actionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0f172a',
  },

  actionTitlePrimary: {
    color: '#ffffff',
  },

  actionSubtitle: {
    marginTop: 6,
    fontSize: 12,
    color: '#6b7280',
  },

  bottomRow: {
    marginTop: 'auto',
    alignItems: 'center',
    paddingVertical: 20,
  },

  logoutButton: {
    paddingVertical: 12,
    paddingHorizontal: 28,
    borderRadius: 10,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#f3c1bf',
  },

  logoutText: {
    color: '#d9534f',
    fontWeight: '700',
  },
});