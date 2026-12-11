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
});
