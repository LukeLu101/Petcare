import React from 'react';
import { View, StatusBar, Platform } from 'react-native';
import { BrowserRouter as WebRouter, Routes, Route } from 'react-router-dom';

import SplashScreen from './src/screens/SplashScreen';
import LoginScreen from './src/screens/LoginScreen';
import SignupScreen from './src/screens/SignupScreen';
import HomeScreen from './src/screens/HomeScreen';
import PetListScreen from './src/screens/PetListScreen';
import PetDetailScreen from './src/screens/PetDetailScreen';
import AddPetScreen from './src/screens/AddPetScreen';
import PetEditScreen from './src/screens/PetEditScreen';
import AboutScreen from './src/screens/AboutScreen';
import SettingsScreen from './src/screens/SettingsScreen';

import WebTabBar from './src/navigation/WebTabBar'; // <-- new

// Native navigation
import { NavigationContainer } from '@react-navigation/native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import TabNavigator from './src/navigation/TabNavigator';
import PetsStack from './src/navigation/PetsStack';

export default function App() {
  StatusBar.setBarStyle('dark-content');

  if (Platform.OS === 'web') {
    return (
      <WebRouter>
        <View style={{ flex: 1, paddingBottom: 56 /* reserve space for tab bar */ }}>
          <Routes>
            <Route path="/" element={<SplashScreen />} />
            <Route path="/login" element={<LoginScreen />} />
            <Route path="/signup" element={<SignupScreen />} />
            <Route path="/home" element={<HomeScreen />} />
            <Route path="/pets" element={<PetListScreen />} />
            <Route path="/pets/add" element={<AddPetScreen />} />
            <Route path="/pets/:id" element={<PetDetailScreen />} />
            <Route path="/pets/:id/edit" element={<PetEditScreen />} />
            <Route path="/about" element={<AboutScreen />} />
            <Route path="/settings" element={<SettingsScreen />} />
          </Routes>

          {/* Web bottom tab bar (always visible) */}
          <WebTabBar />
        </View>
      </WebRouter>
    );
  }

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <NavigationContainer>
        <TabNavigator />
      </NavigationContainer>
    </GestureHandlerRootView>
  );
}