import React, { useState, useContext } from "react";
import { View, Text, TextInput, Image } from "react-native";
import { AppContext } from "../context/AppContext";
import styles from "../styles/styles";
import AppButton from "../components/AppButton";

export default function LoginScreen({ navigation }) {
  const { users, setCurrentUser } = useContext(AppContext);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    const user = users.find(u => u.email === email && u.password === password);
    if (user) {
      setCurrentUser(user);
      navigation.navigate("Home");
    } else {
      alert("Email ou senha incorretos");
    }
  };

  return (
    <View style={styles.screenContainer}>
      <Image source={require('../assets/logo.png')} style={styles.logo} />
       <Text style={styles.title}>UFOP CARONAS</Text>
      <Text style={styles.title}>Login</Text>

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

      <AppButton title="Entrar" onPress={handleLogin} />
      <AppButton title="Não tem conta? Cadastrar-se" onPress={() => navigation.navigate("Register")} />
    </View>
  );
}
