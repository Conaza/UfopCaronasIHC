import React, { useContext } from "react";
import { View, Text, Button, FlatList, Image } from "react-native";
import { AppContext } from "../context/AppContext";
import styles from "../styles/styles";

export default function AdminScreen() {
  const { users, deleteUser } = useContext(AppContext);

  const renderUser = ({ item }) => (
    <View style={styles.card}>
      <Text>{item.email} ({item.role})</Text>
      <Button title="Remover" color="red" onPress={() => deleteUser(item.email)} />
    </View>
  );

  return (
    <View style={styles.screenContainer}>
    <Image source={require('../assets/logo.png')} style={styles.logo} />
      <Text style={styles.title}>Painel Admin</Text>

      <FlatList
        data={users}
        keyExtractor={(item) => item.email}
        renderItem={renderUser}
        style={styles.flatListContainer}
      />
    </View>
  );
}
