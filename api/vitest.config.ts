import 'dotenv/config';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    env: { DATABASE_URL: process.env.TEST_DATABASE_URL },
    globalSetup: './tests/global-setup.ts',
    setupFiles: './tests/setup.ts',
    fileParallelism: false,
    reporters: ['tree'],
    coverage: {
      provider: 'v8',
      include: ['src/**/*.ts'],
      exclude: ['src/generated/**'],
      reporter: ['text', 'html'],
      thresholds: { lines: 70 },
    },
  },
});
