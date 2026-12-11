import type { Request, Response } from 'express';
import { describe, expect, it, vi } from 'vitest';
import { roomSchema } from '../src/modules/rooms/rooms.schemas';
import { errorHandler } from '../src/shared/errors/error-handler';
import { validRoom } from './helpers';

describe('Tests unitaires', () => {
  it('nettoie le numéro de chambre : espaces retirés', async () => {
    expect(roomSchema.parse({ ...validRoom, number: ' 101 ' }).number).toBe('101');
  });

  it('masque une erreur inattendue : 500 générique, journalisée côté serveur', async ({ onTestFinished }) => {
    const log = vi.spyOn(console, 'error').mockImplementation(() => {});
    onTestFinished(() => {
      log.mockRestore();
    });
    const res = { status: vi.fn().mockReturnThis(), type: vi.fn().mockReturnThis(), json: vi.fn() };
    const error = new Error('mot de passe de la base : secret');

    errorHandler(error, { originalUrl: '/v1/rooms' } as Request, res as unknown as Response, vi.fn());

    expect(log).toHaveBeenCalledWith(error);
    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.json).toHaveBeenCalledWith(expect.objectContaining({ detail: 'Une erreur inattendue est survenue' }));
  });
});
