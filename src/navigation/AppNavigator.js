import React from "react";

import { NavigationContainer } from "@react-navigation/native";

import { createNativeStackNavigator } from "@react-navigation/native-stack";
import {
  TouchableOpacity,
  Text,
  View,
  ImageBackground,
} from "react-native";

import CategoriesScreen from "../screens/CategoriesScreen";
import MealsScreen from "../screens/MealsScreen";
import DetailsScreen from "../screens/DetailsScreen";
import SearchScreen from "../screens/SearchScreen";
import FavoritesScreen from "../screens/FavoritesScreen";

const Stack = createNativeStackNavigator();

export default function AppNavigator() {

  return (

    <NavigationContainer>

      <Stack.Navigator>

        <Stack.Screen
          name="Categories"
          component={CategoriesScreen}
        />

        <Stack.Screen
          name="Meals"
          component={MealsScreen}
        />

      <Stack.Screen
      name="Details"
      component={DetailsScreen}

      options={({ navigation }) => ({

        title: "Détails",

        headerLeft: () => (

          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={{
              flexDirection: "row",
              alignItems: "center",
            }}
          >
            <View style={{
                backgroundColor:"#eeeeee",
                padding: 8,
                borderRadius: 20,
                width: 120,
                alignItems: "center",
              }}
              >

            <Text
              style={{
                fontSize: 18,
                color: "#1b1a1a",
                fontWeight: "bold",
              }}
            >

              {"< Retour"}

            </Text>
            </View>
          </TouchableOpacity>
        ),

        headerTintColor: "#fff",

        headerTitleStyle: {
          fontWeight: "bold",
        },

      })}
    />

        <Stack.Screen
          name="Search"
          component={SearchScreen}
        />

        <Stack.Screen
          name="Favorites"
          component={FavoritesScreen}
        />

      </Stack.Navigator>

    </NavigationContainer>
  );
}