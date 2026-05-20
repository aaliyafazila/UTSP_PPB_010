import React from "react";
import { View, Text, StyleSheet } from "react-native";
import PrimaryButton from "../components/PrimaryButton";

export default function DashboardScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.logo}>Find-It</Text>
      <Text style={styles.subtitle}>Aplikasi Barang Hilang & Ditemukan</Text>
      <PrimaryButton
        title="Tambah Laporan"
        onPress={() => navigation.navigate("Tambah Laporan")}
      />
      <PrimaryButton
        title="Daftar Barang"
        onPress={() => navigation.navigate("Daftar Barang")}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8fafc",
    justifyContent: "center",
    padding: 20,
  },
  logo: {
    fontSize: 38,
    fontWeight: "bold",
    color: "#2563eb",
    textAlign: "center",
  },
  subtitle: { textAlign: "center", color: "#64748b", marginBottom: 30 },
});
