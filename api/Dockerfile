# Node.js 22 sur Alpine : image légère qui contient déjà OpenSSL 3,
# dont a besoin le moteur de migration de Prisma (binaire natif)
FROM node:22-alpine

WORKDIR /app

# Dépendances d'abord : le schéma est copié avant « npm ci » car le postinstall lance « prisma generate »
COPY package.json package-lock.json prisma7.config.ts ./
COPY prisma ./prisma
RUN npm ci

COPY . .

EXPOSE 4000
# Applique les migrations en attente, puis démarre l'API
CMD ["sh", "-c", "npx prisma migrate deploy && npm start"]
