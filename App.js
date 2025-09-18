import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

export default function App() {
  // Store text color in state
  const [textColor, setTextColor] = useState("black");

  // Function to change the color randomly
  const changeTextColor = () => {
    const colors = ["red", "blue", "green", "purple", "orange"];
    const next = colors[Math.floor(Math.random() * colors.length)];
    setTextColor(next);
  };

  return (
    <View style={styles.container}>
      <Text style={[styles.text, { color: textColor }]}>
        Tap the button to change my color!
      </Text>

      <TouchableOpacity style={styles.button} onPress={changeTextColor}>
        <Text style={styles.buttonText}>Change Text Color</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
  },
  text: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
  },
  button: {
    backgroundColor: "#000",
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
  },
  buttonText: {
    color: "white",
    fontSize: 16,
  },
});
