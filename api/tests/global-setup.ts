import { execSync } from 'node:child_process';

export default function () {
  if (!process.env.TEST_DATABASE_URL) {
    throw new Error('TEST_DATABASE_URL manquante : recopier .env.example dans api/.env');
  }
  execSync('npx prisma migrate deploy', {
    env: { ...process.env, DATABASE_URL: process.env.TEST_DATABASE_URL },
    stdio: 'inherit',
  });
}
