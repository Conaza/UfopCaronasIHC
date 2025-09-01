import React, { useContext } from "react";
import { View, FlatList, Image, Text } from "react-native";
import { AppContext } from "../context/AppContext";
import RideCard from "../components/RideCard";
import styles from "../styles/styles";

export default function AvailableRidesScreen({ navigation }) {
  const { rides } = useContext(AppContext);

  const openChat = (ride) => {
    navigation.navigate("Chat", { ride });
  };

  return (
    <View style={styles.screenContainer}>
      <Image source={require('../assets/logo.png')} style={styles.logo} />
      <Text style={styles.title}>Caronas Disponíveis</Text>

      <FlatList
        data={rides}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <RideCard ride={item} onChat={openChat} />}
        style={styles.flatListContainer}
      />
    </View>
  );
}
