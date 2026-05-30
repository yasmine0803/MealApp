import {
  View,
  TextInput,
  StyleSheet,
} from "react-native";

export default function SearchBar({
  value,
  onChangeText,
}) {

  return (

    <View style={styles.container}>

      <TextInput
        placeholder="Rechercher plats..."
        value={value}
        onChangeText={onChangeText}
        style={styles.input}
        placeholderTextColor="#888"
      />

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    marginBottom: 15,
  },

  input: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 15,
    fontSize: 16,
    elevation: 3,
  },

});