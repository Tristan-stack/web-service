import request from 'supertest';
import { expect } from 'vitest';
import { app } from '../src/app';

export const api = request(app);

export const validRoom = { number: '101', type: 'double', capacity: 2, basePrice: 9000 };

export async function createRoom() {
  const res = await api.post('/v1/rooms').send(validRoom);
  return res.body.data;
}

export function expectProblem(res: request.Response, status: number, type: string) {
  expect(res.status).toBe(status);
  expect(res.type).toBe('application/problem+json');
  expect(res.body.type).toBe(`https://api.example.com/errors/${type}`);
}
