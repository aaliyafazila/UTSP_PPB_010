import React, { useState, useRef, Component } from "react";
import {
  ScrollView,
  TextInput,
  Alert,
  TouchableOpacity,
  Text,
  StyleSheet,
  View,
  Image,
} from "react-native";


import { Camera, useCameraPermissions } from "expo-camera";
import { SUPABASE_URL, API_KEY } from "../config/supabase";

export default function AddReportScreen() {
  const [namaPelapor, setNamaPelapor] = useState("");
  const [namaBarang, setNamaBarang] = useState("");
  const [kategori, setKategori] = useState("");
  const [lokasi, setLokasi] = useState("");
  const [status, setStatus] = useState("");
  const [deskripsi, setDeskripsi] = useState("");

  const [photo, setPhoto] = useState(null);
  const [showCamera, setShowCamera] = useState(false);

  const cameraRef = useRef(null);

  const [permission, requestPermission] = useCameraPermissions();

  const isValid = namaBarang.length >= 3 && deskripsi.length >= 20;

  const openCamera = async () => {
    if (!permission?.granted) {
      const result = await requestPermission();

      if (!result.granted) {
        Alert.alert("Izin Ditolak", "Aplikasi membutuhkan akses kamera");
        return;
      }
    }

    setShowCamera(true);
  };

  const takePhoto = async () => {
    try {
      if (cameraRef.current) {
        const picture = await cameraRef.current.takePictureAsync({
          quality: 0.7,
        });

        setPhoto(picture.uri);
        setShowCamera(false);
      }
    } catch (error) {
      Alert.alert("Error", "Gagal mengambil foto");
    }
  };

  const handleSubmit = async () => {
    try {
      const res = await fetch(`${SUPABASE_URL}/rest/v1/laporan_barang`, {
        method: "POST",
        headers: {
          apikey: API_KEY,
          Authorization: `Bearer ${API_KEY}`,
          "Content-Type": "application/json",
          Prefer: "return=minimal",
        },
        body: JSON.stringify({
          nama_pelapor: namaPelapor,
          nama_barang: namaBarang,
          kategori,
          lokasi,
          status,
          deskripsi,
          foto_barang: photo,
        }),
      });

      if (!res.ok) throw new Error();

      Alert.alert("Berhasil", "Laporan tersimpan");

      setNamaPelapor("");
      setNamaBarang("");
      setKategori("");
      setLokasi("");
      setStatus("");
      setDeskripsi("");
      setPhoto(null);
    } catch {
      Alert.alert("Error", "Gagal menyimpan data");
    }
  };

  if (showCamera) {
    return (
      <View style={{ flex: 1 }}>
        <CameraView style={{ flex: 1 }} facing="back" ref={cameraRef} />

        <View style={styles.cameraFooter}>
          <TouchableOpacity style={styles.captureButton} onPress={takePhoto}>
            <Text style={styles.buttonText}>Ambil Foto</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.cancelButton}
            onPress={() => setShowCamera(false)}
          >
            <Text style={styles.buttonText}>Batal</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Nama Pelapor"
        value={namaPelapor}
        onChangeText={setNamaPelapor}
      />

      <TextInput
        style={styles.input}
        placeholder="Nama Barang"
        value={namaBarang}
        onChangeText={setNamaBarang}
      />

      <TextInput
        style={styles.input}
        placeholder="Kategori"
        value={kategori}
        onChangeText={setKategori}
      />

      <TextInput
        style={styles.input}
        placeholder="Lokasi"
        value={lokasi}
        onChangeText={setLokasi}
      />

      <TextInput
        style={styles.input}
        placeholder="Status"
        value={status}
        onChangeText={setStatus}
      />

      <TextInput
        style={[styles.input, { height: 120 }]}
        multiline
        placeholder="Deskripsi"
        value={deskripsi}
        onChangeText={setDeskripsi}
      />

      <Text style={styles.counter}>{deskripsi.length}/20 karakter</Text>

      <TouchableOpacity style={styles.cameraButton} onPress={openCamera}>
        <Text style={styles.buttonText}>
          {photo ? "Ambil Ulang Foto" : "Buka Kamera"}
        </Text>
      </TouchableOpacity>

      {photo && (
        <View>
          <Image source={{ uri: photo }} style={styles.preview} />
          <Text style={styles.previewLabel}>Preview Foto Barang</Text>
        </View>
      )}

      <TouchableOpacity
        style={[styles.button, !isValid && styles.disabled]}
        disabled={!isValid}
        onPress={handleSubmit}
      >
        <Text style={styles.buttonText}>Simpan Laporan</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#f8fafc",
  },
  input: {
    backgroundColor: "white",
    padding: 14,
    borderRadius: 12,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: "#e2e8f0",
  },
  counter: {
    marginBottom: 15,
    color: "#64748b",
  },
  cameraButton: {
    backgroundColor: "#0ea5e9",
    padding: 16,
    borderRadius: 12,
    marginBottom: 15,
  },
  button: {
    backgroundColor: "#2563eb",
    padding: 16,
    borderRadius: 12,
    marginTop: 10,
    marginBottom: 30,
  },
  disabled: {
    backgroundColor: "#94a3b8",
  },
  captureButton: {
    backgroundColor: "#2563eb",
    padding: 16,
    borderRadius: 12,
    flex: 1,
    marginRight: 8,
  },
  cancelButton: {
    backgroundColor: "#ef4444",
    padding: 16,
    borderRadius: 12,
    flex: 1,
    marginLeft: 8,
  },
  cameraFooter: {
    flexDirection: "row",
    padding: 20,
    backgroundColor: "#000",
  },
  buttonText: {
    color: "white",
    textAlign: "center",
    fontWeight: "bold",
  },
  preview: {
    width: "100%",
    height: 220,
    borderRadius: 12,
    marginBottom: 8,
  },
  previewLabel: {
    textAlign: "center",
    marginBottom: 15,
    color: "#475569",
  },
});
