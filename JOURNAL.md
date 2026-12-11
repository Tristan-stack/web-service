## 19 novembre 2026
- Idée (réservation de chambres) : Karim et Seif l'ont proposé au groupe
- R1, 1re version : Karim et Seif
- R1, 2e version : Paul, Tristan et Jeremy
- R1 simplifié : Jeremy et Karim

## 8 décembre 2026
- CRUD rooms : schémas Zod, contrôleur, routes /v1/rooms (POST, GET, PUT, PATCH, DELETE) et branchement dans app.ts : Karim et Seifeldin
- Demi-page R2 (jetons JWT, RBAC + ownership + ABAC, RFC 7807 et règle 400/409/422) : Jeremy
- ENDPOINTS.md (422, état du R2), collection Postman du CRUD rooms (25 requêtes) et section du README : Jeremy
- Service des chambres (règles 404, 409 et 422, PUT et PATCH) et vérification des règles sur l'API : Paul
- Socle de l'API (Express, Prisma et PostgreSQL sous Docker Compose, erreurs RFC 7807) et fusion des branches du R2 : Tristan

## 11 décembre 2026
- Base des tests (Vitest, Supertest, base de test séparée, script test:cov sous Docker, seuil 70 %), outils communs et 2 premiers tests (base vide, 404 RFC 7807 sur une route inconnue) : Seifeldin
- Contrat OpenAPI de /v1/rooms (zod-to-openapi), Swagger UI sur /docs et fusion des branches du R3 : Tristan
- Tests nominaux du CRUD rooms (POST, GET, PUT, PATCH, DELETE) et workflow complet : Karim
- Tests d'erreur (400, 404, 409, 422, identifiant invalide) et tests unitaires (trim, 500 masqué) : Paul
- Tests du contrat OpenAPI, README (tests et /docs), ENDPOINTS.md (état du R3) et tag r3 : Jeremy
