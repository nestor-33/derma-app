import { useLocalSearchParams } from "expo-router";
import React from "react";
import { Image, ScrollView, StyleSheet, Text } from "react-native";

export default function GalleryDetail() {
  const params = useLocalSearchParams() as { title?: string; category?: string; url?: string };
  const { title = "Desconocido", category = "Desconocida", url } = params;

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.category}>{category}</Text>
      {url ? (
        <Image source={{ uri: String(url) }} style={styles.image} />
      ) : (
        <Text style={styles.noImage}>Imagen no disponible</Text>
      )}
      <Text style={styles.description}>
        Aquí puedes agregar información detallada sobre la enfermedad, síntomas,
        tratamientos y cuidados recomendados.
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 15,
    alignItems: "center",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 5,
    textAlign: "center",
  },
  category: {
    fontSize: 18,
    fontStyle: "italic",
    marginBottom: 10,
    textAlign: "center",
  },
  image: {
    width: 300,
    height: 300,
    borderRadius: 8,
    marginBottom: 15,
  },
  noImage: {
    fontSize: 16,
    color: "red",
    marginBottom: 15,
  },
  description: {
    fontSize: 16,
    textAlign: "center",
  },
});
