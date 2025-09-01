import React from "react";
import { TouchableOpacity, Text } from "react-native";
import styles from "../styles/styles";

export default function AppButton({ title, onPress }) {
  return (
    <TouchableOpacity style={styles.button} onPress={onPress}>
      <Text style={styles.buttonText}>{title}</Text>
    </TouchableOpacity>
  );
}
