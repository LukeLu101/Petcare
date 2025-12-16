import AsyncStorage from '@react-native-async-storage/async-storage';

const isWeb = (typeof window !== 'undefined' && typeof window.localStorage !== 'undefined');

export async function setItem(key, value) {
  try {
    const toStore = typeof value === 'string' ? value : JSON.stringify(value);
    if (isWeb) window.localStorage.setItem(key, toStore);
    else await AsyncStorage.setItem(key, toStore);
  } catch (err) {
    console.error('storage setItem error', err);
    throw err;
  }
}

export async function getItem(key) {
  try {
    const raw = isWeb ? window.localStorage.getItem(key) : await AsyncStorage.getItem(key);
    if (raw == null) return null;
    try {
      return JSON.parse(raw); // if it was JSON
    } catch (e) {
      return raw; // plain string like JWT
    }
  } catch (err) {
    console.error('storage getItem error', err);
    return null;
  }
}

export async function removeItem(key) {
  try {
    if (isWeb) window.localStorage.removeItem(key);
    else await AsyncStorage.removeItem(key);
  } catch (err) {
    console.error('storage removeItem error', err);
    throw err;
  }
}