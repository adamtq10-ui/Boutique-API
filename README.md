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

1	client	Adam	GET, POST, GET /:id, PATCH /:id, DELETE /:id
2	commande	Adam	GET (avec filtrage ?statut= / ?client_id=), POST, GET /:id, PATCH /:id, DELETE /:id
3	ligne_commande	Adam	GET (avec filtrage ?commande_id=), POST, GET /:id, PATCH /:id, DELETE /:id
4	produit	[سمية صاحبك]	GET, POST, GET /:id, PATCH /:id, DELETE /:id
5	categorie	[سمية صاحبك]	GET, POST, GET /:id, PATCH /:id, DELETE /:id
6	avis	[سمية صاحبك]	GET, POST, GET /:id, PATCH /:id, DELETE /:id
3. Liste des endpoints (Clients, Commandes, Lignes-Commande)
Clients (/clients)
GET /clients — Récupérer tous les clients (200)
GET /clients/:id — Récupérer un client par ID (200, 404)
POST /clients — Créer un nouveau client (201, 400)
PATCH /clients/:id — Modifier un client (200, 400, 404)
DELETE /clients/:id — Supprimer un client (200, 404)
Commandes (/commandes)
GET /commandes — Récupérer toutes les commandes (filtrage optionnel : ?statut=en attente&client_id=1) (200)
GET /commandes/:id — Récupérer une commande par ID (200, 404)
POST /commandes — Créer une commande (201, 400)
PATCH /commandes/:id — Modifier une commande (200, 400, 404)
DELETE /commandes/:id — Supprimer une commande (200, 404)
Lignes de commande (/lignes-commande)
GET /lignes-commande — Récupérer toutes les lignes de commande (filtrage optionnel : ?commande_id=1) (200)
GET /lignes-commande/:id — Récupérer une ligne par ID (200, 404)
POST /lignes-commande — Créer une ligne de commande (201, 400)
PATCH /lignes-commande/:id — Modifier une ligne de commande (200, 400, 404)
DELETE /lignes-commande/:id — Supprimer une ligne de commande (200, 404)
4. Tests

Les tests couvrant les codes 200, 201 (création valide), 400 (données invalides / validation Zod) et 404 (ID inconnu) sont disponibles dans le fichier tests.http à la racine du projet (utilisable avec l'extension REST Client sur VS Code ou Postman).

---

ملي دير **`Ctrl + S`** لـ `README.md`، بقى لك غير **آخر خطوة** (رفع الكود لـ GitHub):
```bash
git add .
git commit -m "feat: add clients, commandes, lignes-commande CRUD, tests.http and README"
git push