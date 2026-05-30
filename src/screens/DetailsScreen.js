import React, {
  useEffect,
  useState,
} from "react";

import {
  View,
  Text,
  Image,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Linking,
} from "react-native";


import api from "../services/api";

import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";

export default function DetailsScreen({
  route,
}) {

  const { mealId } = route.params;

  const [meal, setMeal] = useState(null);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");

  useEffect(() => {

    fetchMealDetails();

  }, []);

  const fetchMealDetails = async () => {

    try {

      setError("");

      const response = await api.get(

        `lookup.php?i=${mealId}`

      );

      setMeal(response.data.meals[0]);

    } catch (err) {

      setError("Erreur de chargement");

    } finally {

      setLoading(false);
    }
  };

  // récupération ingrédients
  const renderIngredients = () => {

    let ingredients = [];

    for (let i = 1; i <= 20; i++) {

      const ingredient =
        meal[`strIngredient${i}`];

      const measure =
        meal[`strMeasure${i}`];

      if (
        ingredient &&
        ingredient.trim() !== ""
      ) {

        ingredients.push(

        <View
          key={i}
          style={styles.IngredientItem}
        >

           <Text  style={styles.ingredient}> • {ingredient} </Text>
           <Text  style={styles.mesure}> {measure} </Text>

        </View>
      );
      }
    }

    return ingredients;
  };

  // ouvrir youtube
  const openYoutube = () => {

    if (meal.strYoutube) {

      Linking.openURL(
        meal.strYoutube
      );
    }
  };

  if (loading) return <Loader />;

  if (error)
    return <ErrorMessage message={error} />;

  return (

    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
    >

      {/* image */}

      <Image
          source={{
          uri: meal.strMealThumb,
          }}
        style={styles.image}
    />

      {/* contenu */}

      <View style={styles.content}>

        {/* nom */}

        <Text style={styles.title}>
          {meal.strMeal}
        </Text>


        {/* ingrédients */}

        <Text style={styles.sectionTitle}>
          Ingredients
        </Text>
        
        <View style={styles.IngredientsContainer}>
          
           {renderIngredients()}
          
        </View>

        {/* instructions */}

        <Text style={styles.sectionTitle}>
          Instructions
        </Text>

          <View style={styles.instructionsContainer}>

    {meal.strInstructions
      .split(". ")
      .filter(step => step.trim() !== "")
      .map((step, index) => (

        <View
          key={index}
          style={styles.stepContainer}
        >

          <Text style={styles.stepNumber}>

            {index + 1}

          </Text>

          <Text style={styles.stepText}>

            {step}.

          </Text>

        </View>
      ))
    }

  </View>

        {/* youtube */}

        <TouchableOpacity
          style={styles.youtubeButton}
          onPress={openYoutube}
        >

          <Text style={styles.youtubeText}>
            Regarder sur YouTube
          </Text>

        </TouchableOpacity>

      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: "#F5F5F5",
  },

  image: {
    width: "100%",
    height: 320,
  },

  content: {
    padding: 20,
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 10,
    color: "#222",
    textAlign:"center",
  },

  info: {
    fontSize: 18,
    marginBottom: 5,
    color: "#555",
  },

  sectionTitle: {
    fontSize: 24,
    fontWeight: "bold",
    marginTop: 20,
    marginBottom: 10,
    color: "#3e3e3e",
  },

  IngredientsContainer: {
    backgroundColor: "#e7e7e7",
    padding: 8,
  },

  IngredientItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 2,
  },

  ingredient:{
    fontSize: 16,
    color: "#6f6c6c",
    fontWeight: "600",
  },

  mesure:{
    fontSize: 16,
    color: "#afafaf",
    fontWeight: "bold",
    textAlign: "right",
  },

  instructions: {
    fontSize: 16,
    lineHeight: 28,
    color: "#444",
  },

  instructionsContainer: {
  marginTop: 10,
},

stepContainer: {
  flexDirection: "row",
  alignItems: "flex-start",
  marginBottom: 30,
},

stepNumber: {
  width: 30,
  height: 30,
  borderRadius: 15,
  backgroundColor: "#555353",
  color: "#fff",
  textAlign: "center",
  lineHeight: 30,
  fontWeight: "bold",
  marginRight: 10,
  overflow: "hidden",
},

stepText: {
  flex: 1,
  fontSize: 16,
  lineHeight: 26,
  color: "#444",
},

  youtubeButton: {
    backgroundColor: "#d53838",
    padding: 10,
    borderRadius: 5,
    marginTop: 25,
    alignItems: "center",
    marginBottom: 30,
  },

  youtubeText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },

});