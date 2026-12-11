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

  it('modifie une chambre avec PATCH, puis la remplace avec PUT', async () => {
    const room = await createRoom();
    const replacement = { number: '101', type: 'family', capacity: 4, basePrice: 15000 };

    const patched = await api.patch(`/v1/rooms/${room.id}`).send({ basePrice: 16000 });
    const replaced = await api.put(`/v1/rooms/${room.id}`).send(replacement);

    expect(patched.status).toBe(200);
    expect(patched.body.data).toMatchObject({ ...validRoom, basePrice: 16000 });
    expect(replaced.status).toBe(200);
    expect(replaced.body.data).toMatchObject(replacement);
  });

  it('supprime une chambre : 204 sans corps, puis 404', async () => {
    const room = await createRoom();

    const deleted = await api.delete(`/v1/rooms/${room.id}`);
    const read = await api.get(`/v1/rooms/${room.id}`);

    expect(deleted.status).toBe(204);
    expect(deleted.text).toBe('');
    expect(read.status).toBe(404);
  });

  it('enchaîne création, lecture, modification et suppression (workflow complet)', async () => {
    const created = await api.post('/v1/rooms').send(validRoom);
    expect(created.status).toBe(201);
    const url = created.headers.location;

    const read = await api.get(url);
    expect(read.status).toBe(200);
    expect(read.body.data).toMatchObject(validRoom);

    const patched = await api.patch(url).send({ basePrice: 16000 });
    expect(patched.status).toBe(200);
    expect(patched.body.data).toMatchObject({ ...validRoom, basePrice: 16000 });

    const deleted = await api.delete(url);
    expect(deleted.status).toBe(204);

    const gone = await api.get(url);
    expect(gone.status).toBe(404);
  });
});
