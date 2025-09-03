import { useRouter } from "expo-router";
import React from "react";
import { FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

const images = [
  {
    id: '1',
    title: 'Eczema',
    category: 'Inflamatoria',
    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/34/Eczema_hand.jpg/320px-Eczema_hand.jpg'
  },
  {
    id: '2',
    title: 'Psoriasis',
    category: 'Crónica',
    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/12/Psoriasis_on_back.jpg/320px-Psoriasis_on_back.jpg'
  },
  {
    id: '3',
    title: 'Acné',
    category: 'Infecciosa',
    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a3/Acne_on_cheek.jpg/320px-Acne_on_cheek.jpg'
  },
  {
    id: '4',
    title: 'Vitiligo',
    category: 'Despigmentación',
    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f3/Vitiligo_face.jpg/320px-Vitiligo_face.jpg'
  },
  {
    id: '5',
    title: 'Rosácea',
    category: 'Inflamatoria',
    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0b/Rosacea_face.jpg/320px-Rosacea_face.jpg'
  },
];

export default function Gallery() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Galería de enfermedades de la piel</Text>
      <FlatList
        data={images}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() =>
              router.push({
                pathname: './gallery-detail',
                params: {
                  title: item.title ?? '',
                  category: item.category ?? '',
                  url: item.url ?? '',
                },
              })
            }
          >
            {item.url ? (
              <Image
                source={{ uri: item.url }}
                style={styles.image}
              />
            ) : (
              <Text style={styles.noImage}>Imagen no disponible</Text>
            )}
            <Text style={styles.text}>{item.title} - {item.category}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 10 },
  title: { fontSize: 20, fontWeight: "bold", marginBottom: 10 },
  card: { marginBottom: 15, borderRadius: 8, overflow: 'hidden', alignItems: 'center' },
  image: { width: '100%', height: 200, borderRadius: 8 },
  noImage: { fontSize: 16, color: "red", marginBottom: 5 },
  text: { marginTop: 5, fontSize: 16, textAlign: 'center' },
});
