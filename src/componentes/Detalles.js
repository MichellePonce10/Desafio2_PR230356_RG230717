import React from "react";
import { View, Text, Image, ScrollView, StyleSheet } from "react-native";

export default function Detalles({ route }) {
  const { platillo } = route.params;
  return (
    <ScrollView style={styles.container}>
      <Image source={{ uri: platillo.img }} style={styles.image} />
      <Text style={styles.title}>{platillo.ComidaTipica}</Text>
      <Text style={styles.section}>Descripción</Text>
      <Text style={styles.text}>{platillo.descripción}</Text>
      <Text style={styles.section}>Ingredientes</Text>
      <Text style={styles.text}>{platillo.Ingredientes}</Text>
      <Text style={styles.section}>Región de Origen</Text>
      <Text style={styles.text}>{platillo.RegionOrigen}</Text>
      <Text style={styles.section}>Precio</Text>
      <Text style={styles.text}>{platillo.Precio}</Text>
      <Text style={styles.section}>Categoría</Text>
      <Text style={styles.text}>{platillo.categoria}</Text>
    </ScrollView>
    
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
  },
  image: {
    width: "100%",
    height: 200,
    borderRadius: 10,
    marginBottom: 15,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 10,
    color: "#12376b",
  },
  section: {
    fontSize: 20,
    fontWeight: "bold",
    marginTop: 15,
    color: "#095353",
  },
  text: { fontSize: 16, textAlign: "justify", marginTop: 5 },
});
