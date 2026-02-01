import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
  ActivityIndicator,
} from "react-native";
import { useLocalSearchParams } from "expo-router";
import { Users, MapPin, Info, Send } from "lucide-react-native";
import client from "../../src/api/client";
import { Colors } from "../../src/theme/colors";
import { useAuth } from "../../src/hooks/useAuth";

export default function GameDetailScreen() {
  const { user } = useAuth();
  const { id } = useLocalSearchParams();
  const [match, setMatch] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [aclaraciones, setAclaraciones] = useState("");
  const [assisting, setAssisting] = useState(false);

  useEffect(() => {
    fetchMatch();
  }, [id]);

  const fetchMatch = async () => {
    try {
      const response = await client.get(`/matches/${id}`);
      setMatch(response.data);
    } catch (error) {
      console.error(error);
      Alert.alert("Error", "No se pudo cargar el partido");
    } finally {
      setLoading(false);
    }
  };

  const handleAttend = async () => {
    setAssisting(true);
    try {
      await client.post(`/matches/${id}/attend`, {
        userId: user.id,
        userName: user.name,
        aclaraciones,
      });
      Alert.alert("¡Listo!", "Te has anotado al partido");
      fetchMatch();
      setAclaraciones("");
    } catch (error: any) {
      Alert.alert(
        "Error",
        error.response?.data?.error || "No se pudo registrar asistencia",
      );
    } finally {
      setAssisting(false);
    }
  };

  if (loading || !match) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color={Colors.primary} />
      </View>
    );
  }

  const placesLeft = match.totalCap - match.occupiedCap;

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>{match.name}</Text>
        <View
          style={[
            styles.badge,
            placesLeft <= 0 ? styles.badgeFull : styles.badgeFree,
          ]}
        >
          <Text style={styles.badgeText}>
            {placesLeft <= 0 ? "Lleno" : `${placesLeft} lugares libres`}
          </Text>
        </View>
      </View>

      <View style={styles.section}>
        <View style={styles.infoRow}>
          <MapPin color={Colors.primary} size={20} />
          <Text style={styles.infoText}>{match.address}</Text>
        </View>
        <View style={styles.infoRow}>
          <Users color={Colors.primary} size={20} />
          <Text style={styles.infoText}>
            {match.occupiedCap} / {match.totalCap} jugadores
          </Text>
        </View>
      </View>

      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Info color={Colors.primary} size={20} />
          <Text style={styles.sectionTitle}>Descripción</Text>
        </View>
        <Text style={styles.descriptionText}>{match.description}</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Participantes</Text>
        {match.attendees.map((at: any, index: number) => (
          <View key={index} style={styles.attendeeCard}>
            <Text style={styles.attendeeName}>{at.userName}</Text>
            {at.aclaraciones && (
              <Text style={styles.attendeeAclaracion}>{at.aclaraciones}</Text>
            )}
          </View>
        ))}
      </View>

      <View style={styles.attendForm}>
        <Text style={styles.sectionTitle}>¿Querés ir?</Text>
        <TextInput
          style={styles.input}
          placeholder="Aclaraciones (ej: llevo 2 amigos, llevo pelota...)"
          placeholderTextColor={Colors.textMuted}
          value={aclaraciones}
          onChangeText={setAclaraciones}
          multiline
        />
        <TouchableOpacity
          style={[styles.button, placesLeft <= 0 && styles.buttonDisabled]}
          onPress={handleAttend}
          disabled={assisting || placesLeft <= 0}
        >
          {assisting ? (
            <ActivityIndicator color={Colors.background} />
          ) : (
            <>
              <Send color={Colors.background} size={20} />
              <Text style={styles.buttonText}>
                {placesLeft <= 0 ? "Partido Lleno" : "Asistir"}
              </Text>
            </>
          )}
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  centered: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: Colors.background,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: Colors.text,
    flex: 1,
  },
  badge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    marginLeft: 8,
  },
  badgeFree: {
    backgroundColor: "rgba(34, 197, 94, 0.2)",
  },
  badgeFull: {
    backgroundColor: "rgba(239, 68, 68, 0.2)",
  },
  badgeText: {
    fontSize: 12,
    fontWeight: "bold",
    color: Colors.text,
  },
  section: {
    backgroundColor: Colors.surface,
    padding: 16,
    borderRadius: 16,
    marginBottom: 16,
  },
  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 12,
  },
  infoText: {
    color: Colors.text,
    fontSize: 16,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 12,
  },
  sectionTitle: {
    color: Colors.text,
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 12,
  },
  descriptionText: {
    color: Colors.textMuted,
    fontSize: 15,
    lineHeight: 22,
  },
  attendeeCard: {
    borderBottomWidth: 1,
    borderBottomColor: "rgba(255,255,255,0.05)",
    paddingVertical: 12,
  },
  attendeeName: {
    color: Colors.text,
    fontSize: 16,
    fontWeight: "600",
  },
  attendeeAclaracion: {
    color: Colors.textMuted,
    fontSize: 14,
    marginTop: 4,
  },
  attendForm: {
    marginTop: 8,
    marginBottom: 40,
  },
  input: {
    backgroundColor: Colors.surface,
    borderRadius: 12,
    padding: 12,
    color: Colors.text,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.1)",
    marginBottom: 16,
    minHeight: 80,
    textAlignVertical: "top",
  },
  button: {
    backgroundColor: Colors.primary,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    padding: 16,
    borderRadius: 12,
    gap: 8,
  },
  buttonDisabled: {
    backgroundColor: Colors.textMuted,
    opacity: 0.5,
  },
  buttonText: {
    color: Colors.background,
    fontSize: 18,
    fontWeight: "bold",
  },
});
