import React, { useContext } from "react";
import { View, Text, Image } from "react-native";
import { AppContext } from "../context/AppContext";
import AppButton from "../components/AppButton";
import styles from "../styles/styles";

export default function HomeScreen({ navigation }) {
  const { currentUser } = useContext(AppContext);

  return (
    <View style={styles.screenContainer}>
      <Image source={{ uri: "https://i.imgur.com/yourLogo.png" }} style={{ width: 80, height: 80, marginBottom: 20 }} />
      <Text style={styles.title}>Bem-vindo, {currentUser?.email}</Text>

      {currentUser?.role === "driver" && <AppButton title="Publicar Carona" onPress={() => navigation.navigate("Publish")} />}
      <AppButton title="Ver Caronas Disponíveis" onPress={() => navigation.navigate("AvailableRides")} />
      {currentUser?.role === "admin" && <AppButton title="Painel Admin" onPress={() => navigation.navigate("Admin")} />}
    </View>
  );
}
