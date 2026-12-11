import { beforeEach } from 'vitest';
import { prisma } from '../src/shared/prisma';

beforeEach(async () => {
  await prisma.room.deleteMany();
});
