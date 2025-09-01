import React from "react";
import { View, Text } from "react-native";
import AppButton from "./AppButton";
import styles from "../styles/styles";

export default function RideCard({ ride, onChat }) {
  return (
    <View style={styles.card}>
      <Text style={{ fontWeight: "bold" }}>{ride.origin} → {ride.destination}</Text>
      <Text>Motorista: {ride.driver}</Text>
      <Text>Horario: {ride.time}</Text>
      <Text>Preco: R$ {ride.price}</Text>

      {onChat && <AppButton title="Abrir Chat" onPress={() => onChat(ride)} />}
    </View>
  );
}
