import React, { useState, useContext } from "react";
import { View, TextInput, Button, Text, Image } from "react-native";
import { AppContext } from "../context/AppContext";
import styles from "../styles/styles";

export default function PublishScreen({ navigation }) {
  const { addRide, currentUser } = useContext(AppContext);
  const [origin, setOrigin] = useState("");
  const [destination, setDestination] = useState("");
  const [time, setTime] = useState("");
  const [price, setPrice] = useState("");

  const handlePublish = () => {
    addRide({ id: Date.now().toString(), driver: currentUser.email, origin, destination, time, price });
    navigation.goBack();
  };

  return (
    <View style={styles.screenContainer}>
      <Image source={require('../assets/logo.png')} style={styles.logo} />
      <Text style={styles.title}>Publicar Carona</Text>

      <TextInput placeholder="Origem" style={styles.input} value={origin} onChangeText={setOrigin} />
      <TextInput placeholder="Destino" style={styles.input} value={destination} onChangeText={setDestination} />
      <TextInput placeholder="Horário" style={styles.input} value={time} onChangeText={setTime} />
      <TextInput placeholder="Preço" style={styles.input} value={price} onChangeText={setPrice} />
      <Button title="Publicar" onPress={handlePublish} />
    </View>
  );
}
