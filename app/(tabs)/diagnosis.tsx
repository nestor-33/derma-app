import * as ImagePicker from "expo-image-picker";
import React, { useState } from "react";
import { ActivityIndicator, Button, FlatList, Image, ScrollView, StyleSheet, Text, View } from "react-native";

type DiagnosisEntry = {
  id: string;
  uri: string;
  diagnosis: string;
};

export default function Diagnosis() {
  const [imageUri, setImageUri] = useState<string | null>(null);
  const [diagnosis, setDiagnosis] = useState<string | null>(null);
  const [history, setHistory] = useState<DiagnosisEntry[]>([]);
  const [loading, setLoading] = useState(false);

  // Simula envío a API
  const sendToApi = async (uri: string) => {
  try {
    setLoading(true);

    // Convertimos la imagen a Base64
    const response = await fetch(uri);
    const blob = await response.blob();
    const reader = new FileReader();
    reader.readAsDataURL(blob);

    reader.onloadend = async () => {
      const base64data = reader.result;

      // Enviar a nuestro endpoint
      const res = await fetch('http://localhost:3000/diagnose', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ imageBase64: base64data })
      });

      const data = await res.json();
      const result = data.diagnosis;

      setDiagnosis(result);

      // Guardar en historial
      setHistory(prev => [
        { id: Date.now().toString(), uri, diagnosis: result },
        ...prev
      ]);

      setLoading(false);
    };
  } catch (error) {
    console.error('Error enviando imagen al servidor:', error);
    setLoading(false);
  }
  };

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 1,
    });

    if (!result.canceled) {
      const uri = result.assets[0].uri;
      setImageUri(uri);
      await sendToApi(uri);
    }
  };

  const takePhoto = async () => {
    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      quality: 1,
    });

    if (!result.canceled) {
      const uri = result.assets[0].uri;
      setImageUri(uri);
      await sendToApi(uri);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Diagnóstico de enfermedades de la piel</Text>

      <View style={styles.buttonContainer}>
        <Button title="Subir imagen" onPress={pickImage} />
        <View style={{ height: 10 }} />
        <Button title="Tomar foto" onPress={takePhoto} />
      </View>

      {imageUri && (
        <Image source={{ uri: imageUri }} style={styles.image} />
      )}

      {loading && <ActivityIndicator size="large" color="#0000ff" />}

      {diagnosis && !loading && (
        <View style={styles.resultContainer}>
          <Text style={styles.resultTitle}>Resultado de diagnóstico:</Text>
          <Text style={styles.resultText}>{diagnosis}</Text>
        </View>
      )}

      {history.length > 0 && (
        <View style={styles.historyContainer}>
          <Text style={styles.historyTitle}>Historial de diagnósticos:</Text>
          <FlatList
            data={history}
            keyExtractor={item => item.id}
            renderItem={({ item }) => (
              <View style={styles.historyItem}>
                <Image source={{ uri: item.uri }} style={styles.historyImage} />
                <Text style={styles.historyText}>{item.diagnosis}</Text>
              </View>
            )}
          />
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    alignItems: "center",
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
  },
  buttonContainer: {
    width: "80%",
    marginBottom: 20,
  },
  image: {
    width: 250,
    height: 250,
    borderRadius: 8,
    marginBottom: 20,
  },
  resultContainer: {
    padding: 15,
    borderRadius: 8,
    backgroundColor: "#f0f0f0",
    width: "100%",
    alignItems: "center",
    marginBottom: 20,
  },
  resultTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 5,
  },
  resultText: {
    fontSize: 16,
    textAlign: "center",
  },
  historyContainer: {
    width: "100%",
  },
  historyTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
  },
  historyItem: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
    backgroundColor: "#e0e0e0",
    padding: 5,
    borderRadius: 8,
  },
  historyImage: {
    width: 50,
    height: 50,
    borderRadius: 5,
    marginRight: 10,
  },
  historyText: {
    fontSize: 14,
  },
});
