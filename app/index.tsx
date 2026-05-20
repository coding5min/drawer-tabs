import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { router } from "expo-router";

export default function Home() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>🏠 HOME PAGE</Text>
      <TouchableOpacity
        style={styles.btn}
        onPress={() => router.push("/about")}
      >
        <Text style={styles.text}>Go About</Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={styles.btn}
        onPress={() => router.push("/profile")}
      >
        <Text style={styles.text}>Go Profile</Text>
      </TouchableOpacity>
      
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0f172a",
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    color: "#22c55e",
    fontSize: 28,
    marginBottom: 30,
    fontWeight: "bold",
  },
  btn: {
    backgroundColor: "#22c55e",
    padding: 15,
    borderRadius: 12,
    marginVertical: 8,
    width: 220,
  },
  text: {
    color: "#000",
    textAlign: "center",
    fontWeight: "bold",
  },

});