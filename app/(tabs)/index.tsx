import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";
import * as Location from "expo-location";
import { useRouter } from "expo-router";
import { MapPin, Users, ChevronRight } from "lucide-react-native";
import client from "../../src/api/client";
import { Colors } from "../../src/theme/colors";

export default function HomeScreen() {
  const [matches, setMatches] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [location, setLocation] = useState<any>(null);
  const router = useRouter();

  useEffect(() => {
    (async () => {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") {
        console.log("Permission to access location was denied");
        fetchMatches();
        return;
      }

      let loc = await Location.getCurrentPositionAsync({});
      setLocation(loc);
      fetchMatches(loc.coords.latitude, loc.coords.longitude);
    })();
  }, []);

  const fetchMatches = async (lat?: number, lon?: number) => {
    try {
      const url = lat && lon ? `/matches?lat=${lat}&lon=${lon}` : "/matches";
      const response = await client.get(url);
      setMatches(response.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const renderMatch = ({ item }: { item: any }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => router.push(`/game/${item.id}`)}
    >
      <View style={styles.cardHeader}>
        <Text style={styles.matchName}>{item.name}</Text>
        <View style={styles.capacityBadge}>
          <Users color={Colors.primary} size={14} />
          <Text style={styles.capacityText}>
            {item.occupiedCap}/{item.totalCap}
          </Text>
        </View>
      </View>

      <View style={styles.locationContainer}>
        <MapPin color={Colors.textMuted} size={16} />
        <Text style={styles.addressText} numberOfLines={1}>
          {item.address}
        </Text>
      </View>

      <View style={styles.cardFooter}>
        <Text style={styles.description} numberOfLines={2}>
          {item.description}
        </Text>
        <ChevronRight color={Colors.primary} size={20} />
      </View>
    </TouchableOpacity>
  );

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color={Colors.primary} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Partidos Cercanos</Text>
      <FlatList
        data={matches}
        keyExtractor={(item) => item.id}
        renderItem={renderMatch}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <Text style={styles.emptyText}>
            No hay partidos cerca de tu ubicación :(
          </Text>
        }
      />
    </View>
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
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: Colors.text,
    marginBottom: 20,
  },
  list: {
    gap: 16,
  },
  card: {
    backgroundColor: Colors.surface,
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.1)",
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  matchName: {
    fontSize: 18,
    fontWeight: "bold",
    color: Colors.text,
  },
  capacityBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(45, 212, 191, 0.1)",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    gap: 4,
  },
  capacityText: {
    color: Colors.primary,
    fontWeight: "600",
    fontSize: 12,
  },
  locationContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    marginBottom: 12,
  },
  addressText: {
    color: Colors.textMuted,
    fontSize: 14,
    flex: 1,
  },
  cardFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
  },
  description: {
    color: Colors.textMuted,
    fontSize: 14,
    flex: 1,
    marginRight: 8,
  },
  emptyText: {
    textAlign: "center",
    color: Colors.textMuted,
    marginTop: 40,
    fontSize: 16,
  },
});
