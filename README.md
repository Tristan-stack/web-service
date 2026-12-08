# API de réservation de chambres

API REST du projet fil rouge Web services. Fiche de cadrage : [`docs/rendus/R1-fiche-cadrage.md`](docs/rendus/R1-fiche-cadrage.md). Endpoints : [`ENDPOINTS.md`](ENDPOINTS.md).

Prérequis : Docker et Node.js 22.12 ou plus (sous Windows, utiliser Git Bash).

## Lancer avec Docker

```bash
cp .env.example .env
docker compose up --build
```

L'API répond sur http://localhost:4000.

## Lancer en local

```bash
cp .env.example .env && cp .env.example api/.env
docker compose up -d db
cd api && npm install
npx prisma migrate dev
npm run dev
```

`npm run typecheck` vérifie les types. Après une modification de `api/prisma/schema.prisma` : `npx prisma migrate dev --name <nom>`, puis `npx prisma generate`.

## Tester le CRUD des chambres avec Postman (R2)

1. Lancer l'API (voir plus haut) : elle répond sur http://localhost:4000.
2. Dans Postman, importer `docs/postman/rooms.postman_collection.json` et `docs/postman/local.postman_environment.json`, puis choisir l'environnement « local ».
3. Lancer toute la collection (Run collection) : 25 requêtes, toutes vertes.

En ligne de commande : `npx newman run docs/postman/rooms.postman_collection.json -e docs/postman/local.postman_environment.json`
