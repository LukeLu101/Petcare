import React from "react";
import { TouchableOpacity, View, Text, StyleSheet } from "react-native";

export default function PetCard({ pet, onPress }) {
  return (
    <TouchableOpacity onPress={onPress} style={styles.card}>
      <View>
        <Text style={styles.name}>{pet.name}</Text>
        <Text style={styles.meta}>{pet.type} • {pet.breed}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: { padding: 12, borderWidth: 1, borderColor: "#eee", marginBottom: 8, borderRadius: 8 },
  name: { fontSize: 18 },
  meta: { color: "#666" }
});