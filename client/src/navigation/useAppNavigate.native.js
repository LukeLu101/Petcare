import { useCallback } from 'react';
import { useNavigation } from '@react-navigation/native';

// On native, return a function with the same shape as web's navigate(to, params)
export default function useAppNavigate() {
  const navigation = useNavigation();
  return useCallback(
    (to, params) => {
      // If you pass path-like strings from web ("/home"), map them to native route names here.
      // For now we assume you pass matching route names on native.
      navigation.navigate(to, params);
    },
    [navigation]
  );
}