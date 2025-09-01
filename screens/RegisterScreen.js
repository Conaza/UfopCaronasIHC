import React, { useState, useContext } from "react";
import { View, Text, TextInput, Image } from "react-native";
import { Picker } from '@react-native-picker/picker';
import { AppContext } from "../context/AppContext";
import styles from "../styles/styles";
import AppButton from "../components/AppButton";

export default function RegisterScreen({ navigation }) {
  const { registerUser } = useContext(AppContext);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("passenger");

  const handleRegister = () => {
    if (!email || !password) {
      alert("Digite email e senha válidos");
      return;
    }
    registerUser({ id: Date.now().toString(), email, password, role });
    alert("Cadastro realizado com sucesso!");
    navigation.navigate("Login");
  };

  return (
    <View style={styles.screenContainer}>
     <Image source={require('../assets/logo.png')} style={styles.logo} />
      <Text style={styles.title}>Registro</Text>

      <TextInput
        placeholder="Email institucional"
        style={styles.input}
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
      />

      <TextInput
        placeholder="Senha"
        style={styles.input}
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />

      <Picker
        selectedValue={role}
        onValueChange={(itemValue) => setRole(itemValue)}
        style={{ width: "100%", marginBottom: 12 }}
      >
        <Picker.Item label="Passageiro" value="passenger" />
        <Picker.Item label="Motorista" value="driver" />
      </Picker>

      <AppButton title="Cadastrar-se" onPress={handleRegister} />
      <AppButton title="Já tem conta? Entrar" onPress={() => navigation.navigate("Login")} />
    </View>
  );
}
