import React, { useContext } from "react";
import { View, Text, Button, Image } from "react-native";
import { AppContext } from "../context/AppContext";
import styles from "../styles/styles";

export default function RideDetailScreen({ route, navigation }) {
  const { ride } = route.params;
  const { addBooking } = useContext(AppContext);

  return (
    <View style={styles.screenContainer}>
     <Image source={require('../assets/logo.png')} style={styles.logo} />
      <Text style={styles.title}>Detalhes da Carona</Text>

      <View style={styles.card}>
        <Text>Motorista: {ride.driver}</Text>
        <Text>Origem: {ride.origin}</Text>
        <Text>Destino: {ride.destination}</Text>
        <Text>Horário: {ride.time}</Text>
        <Text>Preço: R$ {ride.price}</Text>
        <Button
          title="Reservar"
          onPress={() => {
            addBooking(ride.id);
            navigation.goBack();
          }}
        />
      </View>
    </View>
  );
}
