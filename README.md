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
