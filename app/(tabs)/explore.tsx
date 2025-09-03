import React from "react";
import { ScrollView, StyleSheet, Text } from "react-native";

export default function Explore() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Explorar</Text>
      <Text style={styles.text}>
        Esta aplicación permite identificar enfermedades de la piel subiendo una foto.
        También muestra una galería educativa y mantiene un historial de seguimiento.
      </Text>
      <Text style={styles.text}>
        Las imágenes de ejemplo son solo ilustrativas y la información es educativa.
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, padding: 15 },
  title: { fontSize: 20, fontWeight: "bold", marginBottom: 10 },
  text: { fontSize: 16, marginBottom: 10 },
});
