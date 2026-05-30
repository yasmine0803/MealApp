import React, {
  useEffect,
  useState,
} from "react";

import {
  View,
  FlatList,
  Text,
  StyleSheet,
} from "react-native";


import api from "../services/api";

import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";
import SearchBar from "../components/SearchBar";
import MealCard from "../components/MealCard";

export default function SearchScreen({
  navigation,
}) {

  const [search, setSearch] =
    useState("");

  const [meals, setMeals] =
    useState([]);

  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState("");

  const [history, setHistory] =
    useState([]);

  // debounce
  useEffect(() => {

    const timer = setTimeout(() => {

      if (search.trim() !== "") {

        searchMeals(search);

      } else {

        setMeals([]);
      }

    }, 700);

    return () => clearTimeout(timer);

  }, [search]);

  // recherche API
  const searchMeals = async (text) => {

    try {

      setLoading(true);

      setError("");

      const response = await api.get(

        `search.php?s=${text}`

      );

      if (response.data.meals) {

        setMeals(response.data.meals);

        // historique
        if (!history.includes(text)) {

          setHistory([
            text,
            ...history,
          ]);
        }

      } else {

        setMeals([]);
      }

    } catch (err) {

      setError("Erreur recherche");

    } finally {

      setLoading(false);
    }
  };

  return (

    <View style={styles.container}>

      {/* barre recherche */}

      <SearchBar
        value={search}
        onChangeText={setSearch}
      />

      {/* historique */}

      {history.length > 0 && (

        <View style={styles.historyContainer}>

          <Text style={styles.historyTitle}>
            Recent Searches
          </Text>

          <FlatList
            horizontal
            data={history}

            keyExtractor={(item, index) =>
              index.toString()
            }

            renderItem={({ item }) => (

              <Text
                style={styles.historyItem}
              >

                {item}

              </Text>
            )}
          />

        </View>
      )}

      {/* loader */}

      {loading && <Loader />}

      {/* erreur */}

      {error !== "" && (

        <ErrorMessage
          message={error}
        />
      )}

      {/* résultats */}

      <FlatList
        data={meals}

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

        ListEmptyComponent={

          !loading &&
          search !== "" && (

            <Text style={styles.emptyText}>

              Aucun résultat trouvé

            </Text>
          )
        }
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

  historyContainer: {
    marginBottom: 15,
  },

  historyTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
  },

  historyItem: {
    backgroundColor: "#FF6B35",
    color: "#fff",
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 10,
    overflow: "hidden",
  },

  emptyText: {
    textAlign: "center",
    marginTop: 50,
    fontSize: 18,
    color: "#777",
  },

});