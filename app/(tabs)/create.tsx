import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
  ActivityIndicator,
} from "react-native";
import { useRouter } from "expo-router";
import { Save } from "lucide-react-native";
import client from "../../src/api/client";
import { Colors } from "../../src/theme/colors";
import { useAuth } from "../../src/hooks/useAuth";

export default function CreateMatchScreen() {
  const { user } = useAuth();
  const [form, setForm] = useState({
    name: "",
    description: "",
    address: "",
    totalCap: "10",
    occupiedCap: "0",
    latitude: "-34.6037", // Default to Buenos Aires
    longitude: "-58.3816",
  });
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleCreate = async () => {
    if (!form.name || !form.address || !form.totalCap) {
      Alert.alert("Error", "Por favor completa los campos obligatorios");
      return;
    }

    setLoading(true);
    try {
      await client.post("/matches", {
        ...form,
        totalCap: parseInt(form.totalCap),
        occupiedCap: parseInt(form.occupiedCap),
        latitude: parseFloat(form.latitude),
        longitude: parseFloat(form.longitude),
        organizerId: user.id,
      });
      Alert.alert("Éxito", "Partido creado correctamente");
      router.replace("/");
    } catch (error) {
      console.error(error);
      Alert.alert("Error", "No se pudo crear el partido");
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.label}>Nombre del Partido</Text>
      <TextInput
        style={styles.input}
        placeholder="Ej: Fútbol 5 Mixto"
        placeholderTextColor={Colors.textMuted}
        value={form.name}
        onChangeText={(text) => setForm({ ...form, name: text })}
      />

      <Text style={styles.label}>Dirección</Text>
      <TextInput
        style={styles.input}
        placeholder="Calle 123, Ciudad"
        placeholderTextColor={Colors.textMuted}
        value={form.address}
        onChangeText={(text) => setForm({ ...form, address: text })}
      />

      <View style={styles.row}>
        <View style={{ flex: 1 }}>
          <Text style={styles.label}>Capacidad Total</Text>
          <TextInput
            style={styles.input}
            keyboardType="numeric"
            value={form.totalCap}
            onChangeText={(text) => setForm({ ...form, totalCap: text })}
          />
        </View>
        <View style={{ width: 16 }} />
        <View style={{ flex: 1 }}>
          <Text style={styles.label}>Lugares Ocupados</Text>
          <TextInput
            style={styles.input}
            keyboardType="numeric"
            value={form.occupiedCap}
            onChangeText={(text) => setForm({ ...form, occupiedCap: text })}
          />
        </View>
      </View>

      <Text style={styles.label}>Descripción</Text>
      <TextInput
        style={[styles.input, styles.textArea]}
        multiline
        numberOfLines={4}
        placeholder="Detalles del partido..."
        placeholderTextColor={Colors.textMuted}
        value={form.description}
        onChangeText={(text) => setForm({ ...form, description: text })}
      />

      <TouchableOpacity
        style={styles.button}
        onPress={handleCreate}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color={Colors.background} />
        ) : (
          <>
            <Save color={Colors.background} size={20} />
            <Text style={styles.buttonText}>Crear Partido</Text>
          </>
        )}
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  label: {
    color: Colors.text,
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 8,
    marginTop: 16,
  },
  input: {
    backgroundColor: Colors.surface,
    borderRadius: 12,
    padding: 12,
    color: Colors.text,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.1)",
  },
  textArea: {
    height: 100,
    textAlignVertical: "top",
  },
  row: {
    flexDirection: "row",
  },
  button: {
    backgroundColor: Colors.primary,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    padding: 16,
    borderRadius: 12,
    gap: 8,
    marginTop: 32,
    marginBottom: 40,
  },
  buttonText: {
    color: Colors.background,
    fontSize: 18,
    fontWeight: "bold",
  },
});
