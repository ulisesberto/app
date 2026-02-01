import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";
import { LogIn } from "lucide-react-native";
import { Colors } from "../src/theme/colors";
import { useAuth } from "../src/hooks/useAuth";

export default function LoginScreen() {
  const router = useRouter();
  const { mockLogin } = useAuth();

  const handleGoogleLogin = async () => {
    // Aquí iría la configuración de expo-auth-session / google
    // El usuario indicó que se encarga de las configs, dejo la estructura.
    console.log("Login with Google initiated");
    mockLogin();
    // Simulamos login exitoso
    router.replace("/");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.logo}>FULBO SERVER</Text>
      <Text style={styles.subtitle}>Encontrá tu próximo partido</Text>

      <View style={styles.spacer} />

      <TouchableOpacity style={styles.button} onPress={handleGoogleLogin}>
        <LogIn color={Colors.background} size={20} />
        <Text style={styles.buttonText}>Continuar con Google</Text>
      </TouchableOpacity>

      <Text style={styles.disclaimer}>
        Al continuar, aceptas nuestros términos y condiciones.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 32,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: Colors.background,
  },
  logo: {
    fontSize: 42,
    fontWeight: "900",
    color: Colors.primary,
    letterSpacing: 2,
  },
  subtitle: {
    fontSize: 18,
    color: Colors.textMuted,
    marginTop: 8,
  },
  spacer: {
    height: 100,
  },
  button: {
    backgroundColor: Colors.text,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    padding: 16,
    borderRadius: 99,
    gap: 12,
    width: "100%",
  },
  buttonText: {
    color: Colors.background,
    fontSize: 16,
    fontWeight: "bold",
  },
  disclaimer: {
    color: Colors.textMuted,
    fontSize: 12,
    textAlign: "center",
    marginTop: 24,
    position: "absolute",
    bottom: 40,
  },
});
