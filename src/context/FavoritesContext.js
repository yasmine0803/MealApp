import React, {
  createContext,
  useState,
  useEffect,
} from "react";

import AsyncStorage from
"@react-native-async-storage/async-storage";

export const FavoritesContext =
  createContext();

export default function FavoritesProvider({
  children,
}) {

  const [favorites, setFavorites] =
    useState([]);

  // chargement favoris
  useEffect(() => {

    loadFavorites();

  }, []);

  // récupérer favoris storage
  const loadFavorites = async () => {

    try {

      const data =
        await AsyncStorage.getItem(
          "favorites"
        );

      if (data !== null) {

        setFavorites(JSON.parse(data));
      }

    } catch (error) {

      console.log(error);
    }
  };

  // sauvegarder favoris
  const saveFavorites = async (
    updatedFavorites
  ) => {

    try {

      await AsyncStorage.setItem(
        "favorites",
        JSON.stringify(updatedFavorites)
      );

    } catch (error) {

      console.log(error);
    }
  };

  // ajouter favori
  const addFavorite = (meal) => {

    const exists = favorites.find(
      item => item.idMeal === meal.idMeal
    );

    if (!exists) {

      const updatedFavorites = [
        ...favorites,
        meal,
      ];

      setFavorites(updatedFavorites);

      saveFavorites(updatedFavorites);
    }
  };

  // supprimer favori
  const removeFavorite = (id) => {

    const updatedFavorites =
      favorites.filter(
        item => item.idMeal !== id
      );

    setFavorites(updatedFavorites);

    saveFavorites(updatedFavorites);
  };

  return (

    <FavoritesContext.Provider
      value={{
        favorites,
        addFavorite,
        removeFavorite,
      }}
    >

      {children}

    </FavoritesContext.Provider>
  );
}