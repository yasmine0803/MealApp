import React, {
  useEffect,
  useState,
} from "react";

import {
  View,
  FlatList,
  StyleSheet,
  TextInput,
  Switch,
  Text,
} from "react-native";


import api from "../services/api";

import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";
import MealCard from "../components/MealCard";

export default function MealsScreen({
  route,
  navigation,
}) {

  const { category } = route.params;

  const [meals, setMeals] = useState([]);

  const [filteredMeals, setFilteredMeals] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");

  const [search, setSearch] =
    useState("");


  useEffect(() => {

    fetchMeals();

  }, []);

  const fetchMeals = async () => {

    try {

      setError("");

      const response = await api.get(

        `filter.php?c=${category}`

      );

      setMeals(response.data.meals);

      setFilteredMeals(response.data.meals);

    } catch (err) {

      setError("Erreur de chargement");

    } finally {

      setLoading(false);
    }
  };

  // recherche dynamique
  const handleSearch = (text) => {

    setSearch(text);

    const filtered = meals.filter(item =>
      item.strMeal
        .toLowerCase()
        .includes(text.toLowerCase())
    );

    setFilteredMeals(filtered);
  };

  if (loading) return <Loader />;

  if (error)
    return <ErrorMessage message={error} />;

  return (

    <View
      style={[
        styles.container,
        {
          backgroundColor:"#F5F5F5",
        }
      ]}
    >

      {/* recherche */}

      <TextInput
        placeholder="Rechercher..."
        placeholderTextColor="#888"
        value={search}
        onChangeText={handleSearch}
        style={styles.search}/>


      {/* liste repas */}

      <FlatList
        data={filteredMeals}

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
    padding: 10,
  },

  search: {
    padding: 15,
    borderRadius: 15,
    marginBottom: 10,
    fontSize: 16,
  },

});