# API de réservation de chambres

API REST du projet fil rouge Web services. Fiche de cadrage : [`docs/rendus/R1-fiche-cadrage.md`](docs/rendus/R1-fiche-cadrage.md). Endpoints : [`ENDPOINTS.md`](ENDPOINTS.md).

## Tester avec Postman

Prérequis : Docker et Postman.

1. Lancer l'API, puis attendre la ligne « API prête sur http://localhost:4000 » (quelques minutes la première fois) :

   ```bash
   git clone https://github.com/Tristan-stack/web-service.git
   cd web-service
   cp .env.example .env
   docker compose up --build
   ```

2. Dans Postman, **Import** des deux fichiers de `docs/postman/` : `rooms.postman_collection.json` et `local.postman_environment.json`.
3. Choisir l'environnement **local** (en haut à droite).
4. Sur la collection « Réservation de chambres – R2 rooms », **Run collection** : 25 requêtes et 64 tests, tous verts.

Sans Postman, avec Node.js : `npx newman run docs/postman/rooms.postman_collection.json -e docs/postman/local.postman_environment.json`

Pour arrêter : `Ctrl+C`, puis `docker compose down -v`. Si Docker signale un port déjà utilisé (4000 ou 5432), arrêter ce qui l'occupe.

## Lancer les tests automatisés

Prérequis : Docker. Depuis la racine du dépôt, une seule commande :

```bash
docker compose run --rm --build api npm run test:cov
```

Elle construit l'image de l'API, démarre PostgreSQL, prépare une base de test séparée (`reservation_test` : la base de l'API n'est pas touchée), lance les 17 tests (unitaires, d'intégration et un workflow complet : cas nominaux, cas d'erreur, contrat OpenAPI), puis affiche la couverture du code. Elle échoue si un test échoue ou si moins de 70 % des lignes sont couvertes. Pour arrêter PostgreSQL ensuite : `docker compose down`.

Avec Node.js (voir « Développer en local ») : `npm test` dans `api/`, ou `npm run test:cov` pour la couverture (rapport HTML dans `api/coverage/index.html`).

## Documentation de l'API (OpenAPI)

Le contrat OpenAPI 3 de `/v1/rooms` est généré depuis les schémas Zod qui valident les requêtes. Une fois l'API lancée (`docker compose up --build`) :

- Swagger UI : http://localhost:4000/docs/ (« Try it out » envoie de vraies requêtes à l'API) ;
- le contrat en JSON : http://localhost:4000/v1/openapi.json.

## Développer en local

Prérequis : Node.js 22.12 ou plus (sous Windows, utiliser Git Bash).

```bash
cp .env.example .env && cp .env.example api/.env
docker compose up -d db
cd api && npm install
npx prisma migrate dev
npm run dev
```

`npm run typecheck` vérifie les types. Après une modification de `api/prisma/schema.prisma` : `npx prisma migrate dev --name <nom>`, puis `npx prisma generate`.
