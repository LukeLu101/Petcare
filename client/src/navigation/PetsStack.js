import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import PetListScreen from '../screens/PetListScreen';
import PetDetailScreen from '../screens/PetDetailScreen';
import AddPetScreen from '../screens/AddPetScreen';

const Stack = createNativeStackNavigator();

export default function PetsStack() {
  return (
    <Stack.Navigator initialRouteName="PetList">
      <Stack.Screen name="PetList" component={PetListScreen} options={{ title: 'My Pets' }} />
      <Stack.Screen name="PetDetail" component={PetDetailScreen} options={{ title: 'Pet Details' }} />
      <Stack.Screen name="AddPet" component={AddPetScreen} options={{ title: 'Add / Edit Pet' }} />
    </Stack.Navigator>
  );
}