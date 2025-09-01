import React, { useState, useContext } from "react";
import { View, Text, FlatList, TextInput, KeyboardAvoidingView, Platform } from "react-native";
import { AppContext } from "../context/AppContext";
import AppButton from "../components/AppButton";
import styles from "../styles/styles";

export default function ChatScreen({ route }) {
  const { currentUser } = useContext(AppContext);
  const { ride } = route.params;
  const [messages, setMessages] = useState([
    { id: '1', sender: 'Motorista', text: 'Bem-vindo ao chat da carona!' }
  ]);
  const [newMessage, setNewMessage] = useState("");

  const sendMessage = () => {
    if (newMessage.trim() === "") return;

    setMessages([
      ...messages,
      { id: Date.now().toString(), sender: currentUser.email, text: newMessage }
    ]);
    setNewMessage("");
  };

  const renderMessage = ({ item }) => (
    <View
      style={[
        styles.chatMessage,
        item.sender === currentUser.email ? styles.chatMessageRight : styles.chatMessageLeft
      ]}
    >
      <Text style={styles.chatSender}>{item.sender}</Text>
      <Text>{item.text}</Text>
    </View>
  );

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, padding: 16, backgroundColor: "#f5f5f5" }}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <Text style={styles.title}>Chat da Carona: {ride.origin} → {ride.destination}</Text>

      <FlatList
        data={messages}
        keyExtractor={(item) => item.id}
        renderItem={renderMessage}
        style={{ flex: 1 }}
      />

      <TextInput
        placeholder="Digite sua mensagem..."
        style={styles.input}
        value={newMessage}
        onChangeText={setNewMessage}
      />
      <AppButton title="Enviar" onPress={sendMessage} />
    </KeyboardAvoidingView>
  );
}
