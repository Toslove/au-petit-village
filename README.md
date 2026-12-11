
# Au petit village

## Présentation du projet

Au petit village est un site web développé avec Angular dans le cadre de ma formation en développement web.

Il présente une entreprise spécialisée dans la confection de figurines artisanales inspirées des aventures d'Astérix et Obélix.

## Fonctionnalités

- Présentation de l'entreprise.
- Catalogue de figurines.
- Recherche des produits par nom.
- Tri par prix croissant et décroissant.
- Consultation des fiches produits.
- Page À propos et section Contact.
- Navigation entre les pages.
- Interface responsive adaptée aux ordinateurs, tablettes et mobiles.

## Technologies utilisées

- Angular 20
- TypeScript
- HTML5
- SCSS
- Bootstrap Icons
- Git et GitHub

## Architecture du projet

Le projet repose sur cinq composants principaux :

- HeaderComponent
- FooterComponent
- HomeComponent
- AboutComponent
- ProductComponent

Le service ProductsService centralise l'accès aux données.

Deux pipes personnalisés permettent de gérer le catalogue :

- SortByPricePipe : tri des produits par prix.
- FilterByNamePipe : recherche des produits par nom.

Le routing Angular assure la navigation entre les trois routes de l'application. ActivatedRoute permet de récupérer l'identifiant du produit sélectionné.

## Installation

Prérequis : Node.js et npm.

Installer les dépendances :

    npm ci

Lancer le serveur de développement :

    npm start

Accéder à l'application :

    http://localhost:4200

## Compilation

    npx ng build

## Charte graphique

- Beige : #F9D0A3
- Jaune : #FDD90B
- Noir : #151217
- Rouge : #DA001E

Polices : Bubbleboddy Neue et Comfortaa.

## Sécurité et qualité

- Utilisation du système de templates Angular.
- Typage des données avec TypeScript.
- Séparation des composants, des données et des services.
- Gestion des produits inexistants.
- Protection des liens externes avec noopener et noreferrer.
- Navigation accessible au clavier.

## Limites

Ce projet est réalisé dans un cadre pédagogique.
Les produits, les prix et les coordonnées sont des données de démonstration.
Les liens vers les réseaux sociaux sont provisoires.
Aucun système de paiement n'est intégré.

## Auteur

Eugène TOSSA
