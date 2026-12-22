# Boutique-API
# Boutique API (REST)

API REST complète pour la gestion d'une boutique, développée avec **Node.js**, **Express**, **Prisma ORM**, **PostgreSQL** et **Zod**.

## 1. Installation et lancement

1. Installer les dépendances :
   ```bash
   npm install
Configurer le fichier .env à la racine du projet :

DATABASE_URL="postgresql://USER:PASSWORD@localhost:5432/boutique_db?schema=public"

PORT=3000
Lancer les migrations et générer le client Prisma :

npx prisma migrate dev
npx prisma generate

Démarrer le serveur en mode développement :

npm run dev
Le serveur démarre sur http://localhost:3000.

2. Répartition du groupe

#	Ressource	Propriétaire	Endpoints prévus

Tableau de répartition des rôles — Boutique API
Dev Backend • Projet de groupe (Binôme de 2 : Adam & Aboubker)
Composition du groupe
Membre A : Adam (ressources : client, commande, ligne_commande)
Membre B : Aboubker (ressources : categorie, produit, avis)
Tableau de répartition des ressources
#
Ressource
Propriétaire
Endpoints prévus
1
client
 Adam
GET /clients, POST /clients, GET /clients/:id, PATCH /clients/:id, DELETE /clients/:id
2
commande
 Adam
GET /commandes, POST /commandes, GET /commandes/:id, PATCH /commandes/:id, DELETE /commandes/:id (filtrage ex. ?statut=en attente)
3
ligne_commande
 Adam
GET /lignes-commande, POST /lignes-commande, GET /lignes-commande/:id, PATCH /lignes-commande/:id, DELETE /lignes-commande/:id
4
categorie
 Aboubker
GET /categories, POST /categories, GET /categories/:id, PATCH /categories/:id, DELETE /categories/:id
5
produit
 Aboubker
GET /produits, POST /produits, GET /produits/:id, PATCH /produits/:id, DELETE /produits/:id (filtrage/tri ex. ?categorieId=&tri=prix)
6
avis
 Aboubker
GET /avis, POST /avis, GET /avis/:id, PATCH /avis/:id, DELETE /avis/:id (filtrage ex. ?produitId=)

Travail commun fait à deux
Mise en place du projet (structure, package.json, .env, Git).

Schéma Prisma global et migrations (validation du modèle complet, y compris les relations entre les ressources des deux membres).

Intégration : brancher les routeurs dans server.js, gestionnaire 404 et middleware d'erreur centralisé ; relecture du code de l'autre.

Validation des entrées (Zod) et codes de statut HTTP (200, 201, 400, 404).

Livrables : dépôt Git (commits individuels), README.md, collection de tests (tests.http) et soutenance de ~10 min.


4. Tests

Les tests couvrant les codes 200, 201 (création valide), 400 (données invalides / validation Zod) et 404 (ID inconnu) sont disponibles dans le fichier tests.http à la racine du projet (utilisable avec l'extension REST Client sur VS Code ou Postman).

---

