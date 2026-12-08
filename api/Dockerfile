FROM node:22-alpine

WORKDIR /app

COPY package.json package-lock.json prisma7.config.ts ./
COPY prisma ./prisma
RUN npm ci

COPY . .

EXPOSE 4000
CMD ["sh", "-c", "npx prisma migrate deploy && npm start"]
