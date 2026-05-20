import React from "react";
import { TouchableOpacity, Text, StyleSheet, View, Image } from "react-native";

export default function ReportCard({ item, onPress }) {
  const getStatusColor = (status) => {
    if (!status) return "gray";
    if (status.toLowerCase() === "hilang") return "#ef4444";
    if (status.toLowerCase() === "ditemukan") return "#22c55e";
    return "gray";
  };

  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      {item.foto_barang ? (
        <Image source={{ uri: item.foto_barang }} style={styles.image} />
      ) : null}
      <View>
        <Text style={styles.title}>{item.nama_barang}</Text>
        <Text style={styles.category}>Kategori: {item.kategori}</Text>
        <Text style={[styles.status, { color: getStatusColor(item.status) }]}>
          {item.status}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "white",
    padding: 16,
    borderRadius: 14,
    marginBottom: 12,
    elevation: 3,
  },
  image: { width: "100%", height: 160, borderRadius: 10, marginBottom: 10 },
  title: { fontSize: 18, fontWeight: "bold", color: "#1e293b" },
  category: { marginTop: 5, color: "#64748b" },
  status: { marginTop: 8, fontWeight: "bold", fontSize: 15 },
});
