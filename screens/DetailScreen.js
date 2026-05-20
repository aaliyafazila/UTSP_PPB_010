import React from "react";
import { View, Text, StyleSheet, Image, ScrollView } from "react-native";
import PrimaryButton from "../components/PrimaryButton";

export default function DetailScreen({ route, navigation }) {
  const { item } = route.params;

  return (
    <ScrollView style={styles.container}>
      {item.foto_barang ? (
        <Image source={{ uri: item.foto_barang }} style={styles.image} />
      ) : null}
      <Text style={styles.title}>{item.nama_barang}</Text>
      <Text>Pelapor: {item.nama_pelapor}</Text>
      <Text>Kategori: {item.kategori}</Text>
      <Text>Lokasi: {item.lokasi}</Text>
      <Text>Status: {item.status}</Text>
      <Text>Deskripsi: {item.deskripsi}</Text>
      <PrimaryButton title="Kembali" onPress={() => navigation.goBack()} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#f8fafc" },
  image: { width: "100%", height: 220, borderRadius: 12, marginBottom: 15 },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 20 },
});
