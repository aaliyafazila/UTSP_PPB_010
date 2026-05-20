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

export default function ReportListScreen({ navigation }) {
  const [data, setData] = useState([]);
  const [search, setSearch] = useState("");
  const [refreshing, setRefreshing] = useState(false);

  const fetchData = async () => {
    try {
      const res = await fetch(
        `${SUPABASE_URL}/rest/v1/laporan_barang?select=*`,
        {
          headers: { apikey: API_KEY, Authorization: `Bearer ${API_KEY}` },
        },
      );
      const json = await res.json();
      setData(json);
    } catch {
      Alert.alert("Error", "Gagal mengambil data");
    } finally {
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const filtered = data.filter((item) =>
    item.nama_barang.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.search}
        placeholder="Cari nama barang..."
        value={search}
        onChangeText={setSearch}
      />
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
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 15, backgroundColor: "#f8fafc" },
  search: {
    backgroundColor: "white",
    padding: 14,
    borderRadius: 12,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: "#e2e8f0",
  },
  empty: { textAlign: "center", marginTop: 30, color: "gray" },
});
