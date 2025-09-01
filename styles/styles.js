import { StyleSheet } from "react-native";

export default StyleSheet.create({

  screenContainer: {
    flex: 1,
    padding: 16,
    backgroundColor: "#f5f5f5",
    alignItems: "center",
  },


  logo: {
    width: 120,
    height: 120,
    marginBottom: 20,
    resizeMode: "contain",
  },


  card: {
    width: "100%",
    padding: 16,
    backgroundColor: "#fff",
    borderRadius: 10,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 3,
  },

  inputContainer: {
    width: "100%",
    marginBottom: 12,
  },

  input: {
    width: "100%",
    padding: 10,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    backgroundColor: "#fff",
  },

  button: {
    backgroundColor: "#007bff",
    padding: 12,
    borderRadius: 8,
    width: "100%",
    alignItems: "center",
    marginTop: 10,
  },

  buttonText: {
    color: "#fff",
    fontWeight: "bold",
  },

  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
  },

  flatListContainer: {
    width: "100%",
  },

  chatMessage: {
  padding: 10,
  marginVertical: 5,
  borderRadius: 10,
  maxWidth: '80%',
},
chatMessageLeft: {
  backgroundColor: "#e1f5fe",
  alignSelf: "flex-start",
},
chatMessageRight: {
  backgroundColor: "#c8e6c9",
  alignSelf: "flex-end",
},
chatSender: {
  fontWeight: "bold",
  marginBottom: 2,
},

});


