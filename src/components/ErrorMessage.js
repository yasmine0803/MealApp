import { View, Text, StyleSheet } from "react-native";

export default function ErrorMessage({ message }) {

  return (

    <View style={styles.container}>

      <Text style={styles.text}>
        {message}
      </Text>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },

  text: {
    color: "red",
    fontSize: 18,
    fontWeight: "bold",
  },

});