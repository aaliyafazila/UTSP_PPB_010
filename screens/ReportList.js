import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  TextInput,
  Alert,
  StyleSheet,
  RefreshControl,
} from "react-native";
import { SUPABASE_URL, API_KEY } from "../config/supabase";
import ReportCard from "../components/ReportCard";
import PrimaryButton from "../components/PrimaryButton";

export default function ReportListScreen({ navigation }) {
  const [data, setData] = useState([]);
  const [search, setSearch] = useState("");
  const [refreshing, setRefreshing] = useState(false);
  const [loadingError, setLoadingError] = useState(false);

  const fetchData = async () => {
    try {
      setLoadingError(false);

      const res = await fetch(
        `${SUPABASE_URL}/rest/v1/laporan_barang?select=*`,
        {
          headers: {
            apikey: API_KEY,
            Authorization: `Bearer ${API_KEY}`,
          },
        },
      );

      if (!res.ok) {
        throw new Error("Server error");
      }

      const json = await res.json();

    
      if (!Array.isArray(json)) {
        throw new Error("Format data salah");
      }

      setData(json);
    } catch (error) {
      setLoadingError(true);

      Alert.alert(
        "Gagal Memuat Data",
        "Data barang tidak dapat diambil. Periksa koneksi internet atau server.",
      );
    } finally {
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const filtered = data.filter((item) =>
    item.nama_barang?.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.search}
        placeholder="Cari nama barang..."
        value={search}
        onChangeText={setSearch}
      />

      {loadingError ? (
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>Gagal mengambil data dari server</Text>

          <PrimaryButton title="Coba Lagi" onPress={fetchData} />
        </View>
      ) : (
        <FlatList
          data={filtered}
          keyExtractor={(item) => item.id.toString()}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={() => {
                setRefreshing(true);
                fetchData();
              }}
            />
          }
          renderItem={({ item }) => (
            <ReportCard
              item={item}
              onPress={() => navigation.navigate("Detail Barang", { item })}
            />
          )}
          ListEmptyComponent={
            <Text style={styles.empty}>Tidak ada data barang</Text>
          }
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
    backgroundColor: "#f8fafc",
  },
  search: {
    backgroundColor: "white",
    padding: 14,
    borderRadius: 12,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: "#e2e8f0",
  },
  empty: {
    textAlign: "center",
    marginTop: 30,
    color: "gray",
  },
  errorContainer: {
    marginTop: 50,
    alignItems: "center",
  },
  errorText: {
    fontSize: 16,
    color: "red",
    marginBottom: 20,
  },
});
