import { describe, expect, it } from 'vitest';
import { api, createRoom, expectProblem, validRoom } from './helpers';

describe("Chambres : cas d'erreur", () => {
  it('refuse des données invalides : 400 validation-error', async () => {
    const invalidRoom = { type: 'double', capacity: 0, basePrice: 'abc' };

    const res = await api.post('/v1/rooms').send(invalidRoom);

    expectProblem(res, 400, 'validation-error');
    expect(res.body.errors.map((error: { field: string }) => error.field)).toEqual([
      'number',
      'capacity',
      'basePrice',
    ]);
  });

  it('refuse un numéro déjà utilisé : 409 duplicate-resource', async () => {
    await createRoom();

    const res = await api.post('/v1/rooms').send(validRoom);

    expectProblem(res, 409, 'duplicate-resource');
  });

  it('refuse un identifiant mal formé : 400 validation-error', async () => {
    const res = await api.get('/v1/rooms/abc');

    expectProblem(res, 400, 'validation-error');
  });

  it('répond 404 resource-not-found pour un identifiant inexistant', async () => {
    const res = await api.get('/v1/rooms/00000000-0000-4000-8000-000000000000');

    expectProblem(res, 404, 'resource-not-found');
  });

  it('refuse trois personnes dans une single : 422 business-rule-violation', async () => {
    const room = { number: '102', type: 'single', capacity: 3, basePrice: 6000 };

    const res = await api.post('/v1/rooms').send(room);

    expectProblem(res, 422, 'business-rule-violation');
  });
});
