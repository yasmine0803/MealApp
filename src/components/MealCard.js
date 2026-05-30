import React, { useContext } from "react";

import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

import { FavoritesContext } from "../context/FavoritesContext";

export default function MealCard({
  item,
  navigation,
}) {

  const {
    favorites,
    addFavorite,
    removeFavorite,
  } = useContext(FavoritesContext);

  const isFavorite = favorites.some(
    fav => fav.idMeal === item.idMeal
  );

  const toggleFavorite = () => {

    if (isFavorite) {

      removeFavorite(item.idMeal);

    } else {

      addFavorite(item);
    }
  };

  return (

    <TouchableOpacity

      style={[
        styles.card,
        {
          backgroundColor:"#fff",
        }
      ]}

      onPress={() =>
        navigation.navigate("Details", {
          mealId: item.idMeal,
        })
      }
    >

      <Image
        source={{ uri: item.strMealThumb }}
        style={styles.image}
      />

      <View style={styles.content}>

        <Text
          style={[
            styles.title,
            {
              color:"#222",
            }
          ]}
        >

          {item.strMeal}

        </Text>

        <TouchableOpacity
          onPress={toggleFavorite}
        >

          <Text style={styles.favorite}>

            {isFavorite ? "❤️" : "🤍"}

          </Text>

        </TouchableOpacity>

      </View>

    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({

  card: {
    flex: 1,
    margin: 8,
    borderRadius: 20,
    overflow: "hidden",
    elevation: 5,
  },

  image: {
    width: "100%",
    height: 150,
  },

  content: {
    padding: 10,
  },

  title: {
    fontSize: 16,
    fontWeight: "bold",
  },

  favorite: {
    fontSize: 24,
    marginTop: 8,
  },

});