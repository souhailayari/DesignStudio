Votre projet est une application web de type tableau de bord graphique, développée avec React et Vite. Elle permet aux utilisateurs de créer, organiser et gérer des projets graphiques (documents, présentations, contenus pour réseaux sociaux, impressions, web, vidéos, logos, etc.) à partir de formats vierges ou de modèles prédéfinis.

Principales fonctionnalités :

Gestion de projets : création, modification, suppression, organisation par dossiers, marquage des favoris, affichage des projets récents.
Modèles et templates : démarrage rapide de projets à partir de modèles existants, filtrage par catégorie.
Gestion des assets de marque : stockage et organisation des éléments graphiques liés à la marque.
Intégrations d’applications : gestion des intégrations et extensions pour enrichir l’expérience utilisateur.
Historique d’activité : suivi des actions récentes pour chaque utilisateur.
Préférences utilisateur : personnalisation de l’interface (thème, langue, options d’affichage, etc.).
Authentification : gestion des utilisateurs et connexion via Google Auth.
Base de données locale (IndexedDB) : stockage des données côté client pour une expérience rapide et hors-ligne, avec import/export possible.
Interface moderne et modulaire : nombreux composants UI réutilisables (boutons, cartes, formulaires, modales, notifications, etc.), sidebar, pages dédiées (accueil, profil, projets, templates…).
Architecture technique :

React pour la structure des composants et la gestion de l’état.
Vite pour le bundling et le développement rapide.
IndexedDB via une classe LocalDatabase pour le stockage local des données (projets, dossiers, modèles, assets, intégrations, activité, préférences).
Hooks et services personnalisés pour l’accès aux données et la logique métier.
Typescript pour la robustesse et la clarté du typage.
Organisation claire : séparation des composants, hooks, services, types, utils, styles.
Utilisation typique : L’utilisateur peut se connecter, créer un nouveau projet (vierge ou à partir d’un modèle), organiser ses projets dans des dossiers, personnaliser ses préférences, suivre son activité récente, et exporter/importer ses données. L’interface est pensée pour être intuitive, rapide et adaptée à la création graphique multi-supports.

Ce projet est idéal pour un studio de design, une équipe marketing, ou tout utilisateur souhaitant centraliser et gérer ses créations graphiques dans une interface moderne et flexible.
