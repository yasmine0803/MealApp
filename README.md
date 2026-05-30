# MealApp - React Native

## Description

MealApp est une application mobile développée avec React Native et Expo permettant de consulter des recettes de cuisine à partir de l'API TheMealDB.
L'application offre une interface moderne et intuitive permettant de parcourir les catégories de plats et les repas associés à chaque catégorie,
consulter les détails des recettes, rechercher des repas par nom et gérer une liste de favoris.

---

## Fonctionnalités

### Catégories de recettes
- Affichage des catégories sous forme de cartes horizontales
- Sélection dynamique d'une catégorie
- Chargement automatique des plats associés

### Liste des plats
- Affichage en grille (Grid Layout)
- Images et noms des plats
- Navigation vers les détails

### Détails d'une recette
- Image du plat
- Liste des ingrédients et quantités
- Instructions de préparation
- Vidéo YouTube de la recette
- Défilement vertical (ScrollView)

### Recherche
- Recherche d'une recette par nom
- Résultats dynamiques

### Favoris
- Ajout et suppression de favoris
- Sauvegarde locale avec AsyncStorage

### Expérience utilisateur
- Loader avec ActivityIndicator
- Gestion des erreurs réseau
- Pull To Refresh
- Navigation entre plusieurs écrans
- Interface responsive et moderne

---

## Technologies utilisées

- React Native
- Expo
- React Navigation
- Axios
- AsyncStorage
- TheMealDB API

---

## Structure du projet

```text
src
│
├── components
│   ├── Loader.js
│   ├── ErrorMessage.js
│   └── MealCard.js
│
├── navigation
│   └── AppNavigator.js
│
├── screens
│   ├── CategoriesScreen.js
│   ├── DetailsScreen.js
│   ├── FavoritesScreen.js
│   └── SearchScreen.js
│
├── services
│   └── api.js
│
└── context
```

---

## API utilisée

TheMealDB

https://www.themealdb.com

Endpoints utilisés :

- categories.php
- filter.php?c=
- search.php?s=
- lookup.php?i=

---

## Installation

### Cloner le projet

```bash
git clone URL_DU_REPOSITORY
```

### Installer les dépendances

```bash
npm install
```

### Lancer l'application

```bash
npx expo start
```


Démonstration

Une vidéo de démonstration est disponible dans le dépôt GitHub.

---

## Réalisé par : RIDOUANE YASMINE

Yasmine Rid

Projet React Native - Consommation d'API REST avec TheMealDB
