import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

export default function CategoryCard({
  item,
  navigation,
}) {

  return (

    <TouchableOpacity

      style={styles.card}

      onPress={() =>
        navigation.navigate("Meals", {
          category: item.strCategory,
        })
      }
    >

      <Image
        source={{ uri: item.strCategoryThumb }}
        style={styles.image}
      />

      <View style={styles.content}>

        <Text style={styles.title}>
          {item.strCategory}
        </Text>

      </View>

    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({

  card: {
    backgroundColor: "#fff",
    borderRadius: 20,
    overflow: "hidden",
    marginBottom: 20,
    elevation: 5,
  },

  image: {
    width: "100%",
    height: 200,
  },

  content: {
    padding: 15,
  },

  title: {
    fontSize: 22,
    fontWeight: "bold",
  },

});