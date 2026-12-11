import { describe, expect, it } from 'vitest';
import { api, createRoom, validRoom } from './helpers';

describe('Chambres : cas nominaux', () => {
  it('crée une chambre : 201, en-tête Location et chambre complète', async () => {
    const res = await api.post('/v1/rooms').send(validRoom);

    expect(res.status).toBe(201);
    expect(res.headers.location).toBe(`/v1/rooms/${res.body.data.id}`);
    expect(res.body.data).toMatchObject(validRoom);
  });

  it('liste les chambres, puis récupère une chambre par son identifiant', async () => {
    const room = await createRoom();

    const list = await api.get('/v1/rooms');
    const one = await api.get(`/v1/rooms/${room.id}`);

    expect(list.status).toBe(200);
    expect(list.body).toEqual({ data: [room], meta: { total: 1 } });
    expect(one.status).toBe(200);
    expect(one.body.data).toEqual(room);
  });
});