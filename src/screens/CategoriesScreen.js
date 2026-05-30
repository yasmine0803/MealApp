
import React, {
  useEffect,
  useState,
} from "react";

import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  RefreshControl,
  Image,
} from "react-native";

import api from "../services/api";

import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";
import MealCard from "../components/MealCard";

export default function CategoriesScreen({
  navigation,
}) {

  // catégories
  const [categories, setCategories] =
    useState([]);

  // catégorie sélectionnée
  const [selectedCategory,
    setSelectedCategory] =
    useState("");

  // meals
  const [meals, setMeals] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");

  const [refreshing, setRefreshing] =
    useState(false);

  useEffect(() => {

    fetchCategories();

    navigation.setOptions({

    headerRight: () => (

      <View
    style={{
      flexDirection: "row",
      gap: 15,
    }}
  >

    <Text

      onPress={() =>
        navigation.navigate(
          "Search"
        )
      }

      style={{
        fontSize: 18,
        color: "#024b6b",
        fontWeight: "bold",
      }}
    >

      🔍 <Text>Rechercher</Text>

    </Text>

    <Text

      onPress={() =>
        navigation.navigate(
          "Favorites"
        )
      }

      style={{
        fontSize: 18,
        color: "#ca2323",
        fontWeight: "bold",
      }}
    >

      ❤️ <Text>Favoris</Text>

    </Text>

  </View>
    ),
  });

  }, []);

  // récupérer catégories
  const fetchCategories = async () => {

    try {

      setError("");

      const response = await api.get(
        "categories.php"
      );

      setCategories(
        response.data.categories
      );

      // première catégorie auto
      const firstCategory =
        response.data.categories[0]
          .strCategory;

      setSelectedCategory(
        firstCategory
      );

      fetchMeals(firstCategory);

    } catch (err) {

      setError(
        "Erreur chargement catégories"
      );

    } finally {

      setLoading(false);
      setRefreshing(false);
    }
  };

  // récupérer plats
  const fetchMeals = async (
    category
  ) => {

    try {

      const response = await api.get(

        `filter.php?c=${category}`

      );

      setMeals(response.data.meals);

    } catch (err) {

      console.log(err);
    }
  };

  // changer catégorie
  const selectCategory = (
    category
  ) => {

    setSelectedCategory(category);

    fetchMeals(category);
  };

  // refresh
  const onRefresh = () => {

    setRefreshing(true);

    fetchCategories();
  };

  if (loading) return <Loader />;

  if (error)
    return <ErrorMessage message={error} />;

  return (

    <View style={styles.container}>

      {/* catégories */}

      <FlatList
        horizontal
        contentContainerStyle={{
        alignItems: "center",
        paddingHorizontal: 10,
  }}
        showsHorizontalScrollIndicator={
          false
        }

        data={categories}

        keyExtractor={(item) =>
          item.idCategory
        }

        style={styles.categoriesList}

        renderItem={({ item }) => (

  <TouchableOpacity

    style={styles.categoryCard}

    onPress={() =>
      selectCategory(
        item.strCategory
      )
    }
  >

    {/* image */}

    <View

      style={[

        styles.imageContainer,

        selectedCategory ===
        item.strCategory &&

        styles.activeImageContainer,

      ]}
    >

      <Image

        source={{
          uri: item.strCategoryThumb,
        }}

        style={styles.categoryImage}

      />

    </View>

    {/* texte */}

    <Text

      style={[

        styles.categoryName,

        selectedCategory ===
        item.strCategory &&

        styles.activeCategoryName,

      ]}
    >

      {item.strCategory}

    </Text>

  </TouchableOpacity>

)}
      />

      <Text style={styles.categoryTitle}>

        Plats de la catégorie :
        {" "}
        {selectedCategory}

      </Text>

        {/* plats */}

      <FlatList 

        data={meals}

        keyExtractor={(item) =>
          item.idMeal
        }

        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
          />
        }

        showsVerticalScrollIndicator={
          false
        }

        numColumns={2}

        renderItem={({ item }) => (

            <MealCard
              item={item}
              navigation={navigation}
            />

          
        )}
      />

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffffff",
    paddingTop: 10,
  },

  // Liste des catégories
  categoriesList: {
    height: 150,
},
  categoriesListContainer: {
    paddingHorizontal: 10, // Petit espace au début et à la fin de la liste
  },

  // Carte de catégorie (Conteneur principal de l'élément)
  categoryCard: {
    width: 110,
    alignItems: "center",
},

  // Conteneur de l'image
  imageContainer: {
    backgroundColor: "#f2f2f2",
    padding: 10,
    borderRadius: 20,
    elevation: 4,
},

  // Image 
  categoryImage: {
    width: 70,
    height: 70,
    resizeMode: "contain", // Évite que l'image soit déformée
  },

  // Texte sous l'image
  categoryName: {
    marginTop: 8,
    fontSize: 14,
    fontWeight: "bold",
    color: "#333",
    textAlign: "center",
},
  activeCategoryName: {
    color:"#8c0000", // Texte en rouge pour rester lisible lors de selection
  },

  categoryTitle: {
  fontSize: 22,
  fontWeight: "bold",
  marginLeft: 15,
  marginBottom: 15,
  marginTop:15,
  color: "#333",
},

activeImageContainer: {

  backgroundColor: "#d41919",
},

});