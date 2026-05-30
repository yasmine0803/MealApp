import React, {
  useContext,
} from "react";

import {
  View,
  Text,
  FlatList,
  StyleSheet,
} from "react-native";


import { FavoritesContext }
from "../context/FavoritesContext";

import MealCard from
"../components/MealCard";

export default function FavoritesScreen({
  navigation,
}) {

  const { favorites } =
    useContext(FavoritesContext);

  // empty state
  if (favorites.length === 0) {

    return (

      <View style={styles.emptyContainer}>

        <Text style={styles.emptyText}>
          Aucun favori ajouté
        </Text>

      </View>
    );
  }

  return (

    <View style={styles.container}>

      <FlatList
        data={favorites}

        keyExtractor={(item) =>
          item.idMeal
        }

        numColumns={2}

        showsVerticalScrollIndicator={false}

        renderItem={({ item }) => (

  <View style={{ flex: 1 }}>

    <MealCard
      item={item}
      navigation={navigation}
    />

  </View>
)}
      />

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: "#F5F5F5",
    padding: 10,
  },

  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  emptyEmoji: {
    fontSize: 80,
  },

  emptyText: {
    fontSize: 24,
    fontWeight: "bold",
    marginTop: 20,
    color: "#777",
  },

});