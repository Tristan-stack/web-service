import { describe, expect, it } from 'vitest';
import { api, expectProblem } from './helpers';

describe('Base des tests', () => {
  it('démarre sur une base de test vide', async () => {
    const res = await api.get('/v1/rooms');
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ data: [], meta: { total: 0 } });
  });

  it('répond 404 au format RFC 7807 sur une route inconnue', async () => {
    const res = await api.get('/route-inconnue');
    expectProblem(res, 404, 'resource-not-found');
  });
});
