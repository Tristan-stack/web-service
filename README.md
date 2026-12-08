# API de réservation de chambres

Projet fil rouge du module Web services (DEVFLSTK MAST2) : une API REST pour un établissement unique (chambres, réservations, paiements simulés et serrure connectée simulée). La fiche de cadrage est dans [`docs/rendus/R1-fiche-cadrage.md`](docs/rendus/R1-fiche-cadrage.md) et la liste des endpoints dans [`ENDPOINTS.md`](ENDPOINTS.md).

Pile : Node.js 22 et TypeScript, Express 5, Zod 4, Prisma 7 et PostgreSQL 16, Docker Compose.

## Prérequis

- Docker Desktop (ou Docker Engine avec Compose).
- Node.js 22.12 ou plus récent, pour lancer l'API hors de Docker.
- Sous Windows, taper les commandes dans Git Bash.

## Tout lancer avec Docker

```bash
cp .env.example .env
docker compose up --build
```

La base démarre, puis l'API applique les migrations et répond sur http://localhost:4000 (préfixe `/v1`). `Ctrl+C` arrête tout ; `docker compose down -v` efface aussi les données.

## Lancer l'API en local pour développer

```bash
cp .env.example .env && cp .env.example api/.env
docker compose up -d db
cd api && npm install
npx prisma migrate dev
npm run dev
```

- `npm install` installe les dépendances et génère le client Prisma dans `api/src/generated/prisma` (ignoré par Git).
- `npx prisma migrate dev` crée les tables de la base à partir de `api/prisma/migrations`.
- `npm run dev` relance l'API à chaque modification ; `npm run typecheck` vérifie les types.
- Après une modification de `api/prisma/schema.prisma` : `npx prisma migrate dev --name <nom>`, puis `npx prisma generate` (Prisma 7 ne régénère plus le client pendant la migration).

## Organisation du code

```text
api/
├── prisma/schema.prisma      modèle de données
├── prisma/migrations/        migrations SQL, versionnées
├── prisma7.config.ts         configuration de Prisma (schéma, migrations, DATABASE_URL)
├── Dockerfile                image de l'API utilisée par docker-compose.yml
└── src/
    ├── server.ts             charge .env et démarre le serveur
    ├── app.ts                application Express : JSON, routes /v1, erreurs
    ├── shared/prisma.ts      client Prisma unique
    ├── shared/errors/        erreurs au format RFC 7807
    └── modules/              un dossier par ressource (rooms au R2)
```

## Format des réponses

- Succès : `{ "data": … }`, et `{ "data": [...], "meta": { "total": n } }` pour une liste.
- Erreur : format RFC 7807 avec `Content-Type: application/problem+json`, produit par un seul middleware (`api/src/shared/errors/error-handler.ts`).

```json
{
  "type": "https://api.example.com/errors/resource-not-found",
  "title": "Ressource introuvable",
  "status": 404,
  "detail": "Aucune route GET /v1/inconnue",
  "instance": "/v1/inconnue"
}
```

| Fin du `type` | Statut | Cas |
| --- | --- | --- |
| `validation-error` | 400 | JSON mal formé, champ manquant, inconnu ou au mauvais format (avec `errors: [{ field, message }]`) |
| `resource-not-found` | 404 | ressource ou route inconnue |
| `duplicate-resource` | 409 | doublon (valeur unique déjà utilisée) |
| `business-rule-violation` | 422 | requête valide refusée par une règle métier |
| `internal-error` | 500 | erreur imprévue, sans détail technique |
