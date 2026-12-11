import SwaggerParser from '@apidevtools/swagger-parser';
import { describe, expect, it } from 'vitest';
import { api, createRoom } from './helpers';

describe('Contrat OpenAPI', () => {
  it('est un OpenAPI 3 valide qui décrit les six opérations des chambres', async () => {
    const res = await api.get('/v1/openapi.json');

    expect(res.status).toBe(200);
    await SwaggerParser.validate(res.body);
    expect(Object.keys(res.body.paths['/v1/rooms'])).toEqual(['get', 'post']);
    expect(Object.keys(res.body.paths['/v1/rooms/{id}'])).toEqual(['get', 'put', 'patch', 'delete']);
  });

  it('est affiché par Swagger UI sur /docs', async () => {
    const res = await api.get('/docs/');

    expect(res.status).toBe(200);
    expect(res.text).toContain('swagger-ui');
  });

  it('renvoie une chambre conforme au schéma Room du contrat', async () => {
    const room = await createRoom();

    const contract = await api.get('/v1/openapi.json');

    expect(Object.keys(room).sort()).toEqual(Object.keys(contract.body.components.schemas.Room.properties).sort());
  });
});
